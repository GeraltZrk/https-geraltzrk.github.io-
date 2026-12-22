// Application shell: screen routing, game lifecycle, saving.
import { h, clear, toast } from './ui/dom.js';
import { DB, mergeScenarioData } from './data/index.js';
import { SCENARIOS } from './data/scenarios/index.js';
import * as State from './core/state.js';
import { Engine } from './core/engine.js';
import { setBackdrop } from './ui/art.js';
import { renderTitle } from './ui/title.js';
import { renderNewGame } from './ui/newgame.js';
import { renderPlay } from './ui/play.js';
import { loadWithRetry } from './ui/loading.js';
import { register } from './offline/client.js';
import { storageOk } from './offline/transfer.js';
import { renderStale } from './ui/stale.js';

export class App {
  constructor(root) {
    this.root = root;
    this.db = DB;
    this.scenarios = SCENARIOS;
    this.settings = State.loadSettings();
    this.meta = State.loadMeta();
    this.engine = null;
    this.scenario = null;
    this.screen = 'title';
    this.params = {};
    this.loaded = {};
    this.storageOk = storageOk();
    this.applySettings();
    window.addEventListener('keydown', (e) => this.onKey(e));
  }

  applySettings() {
    const el = document.documentElement;
    el.dataset.text = this.settings.textSize;
    el.dataset.motion = this.settings.reducedMotion ? 'off' : 'on';
    State.saveSettings(this.settings);
  }

  show(screen, params = {}) {
    this.screen = screen;
    this.params = params;
    this.render();
    window.scrollTo(0, 0);
  }

  render() {
    clear(this.root);
    let node;
    if (this.screen === 'title') node = renderTitle(this);
    else if (this.screen === 'new') node = renderNewGame(this);
    else if (this.screen === 'play') node = renderPlay(this);
    else if (this.screen === 'stale') node = renderStale(this);
    else node = h('div', null, '未知界面');
    this.root.appendChild(node);
  }

  /** Re-render keeping the scroll position (used after small state changes). */
  refresh() {
    const y = window.scrollY;
    this.render();
    window.scrollTo(0, y);
  }

  async loadScenario(id) {
    if (this.loaded[id]) return this.loaded[id];
    const entry = this.scenarios.find((s) => s.id === id);
    if (!entry) throw new Error('未知剧本 ' + id);
    const mod = await loadWithRetry(entry.title, entry.load);
    const scenario = mod.default || mod.scenario;
    mergeScenarioData(this.db, scenario);
    this.loaded[id] = scenario;
    return scenario;
  }

  async startGame({ scenarioId, originId, factionId, character, difficulty, cheats }) {
    const scenario = await this.loadScenario(scenarioId);
    const state = State.newGame(this.db, scenario, { originId, factionId, character, difficulty, cheats });
    if (state.cheats.ascended) State.setAscended(state, this.db, true);
    this.attach(scenario, state);
    this.engine.start();
    this.autosave();
    this.show('play');
    if (!this.storageOk) toast('这个浏览器不保存进度，离开前记得在“系统”里带走存档', 'bad', 6000);
  }

  attach(scenario, state) {
    this.scenario = scenario;
    this.engine = new Engine(this.db, scenario, state);
    this.engine.manualCompanions = !this.settings.autoCompanions;
    this.lastTime = null;
    this.engine.on((type, data) => {
      this.lastTime = null;
      if (type === 'enter' || data.fight || data.stay) this.autosave();   // also the page after a battle and an answer inside a scene, so closing the tab there does not undo them
      if (type === 'enter' && this.engine.state.phase === 'ending') this.recordEnding();
    });
  }

  /** Continue a save. Returns true, false (could not be read) or 'stale' (the campaign has changed; a notice is on screen). */
  async resume(state) {
    if (!state) { toast('无法读取。存档可能已损坏或被删除。', 'bad'); return false; }
    const before = { engine: this.engine, scenario: this.scenario, screen: this.screen, params: this.params };
    try {
      const scenario = await this.loadScenario(state.scenario);
      if (State.saveProblem(state, scenario)) {
        this.engine = null;
        this.scenario = null;
        this.show('stale', { state, scenario });
        return 'stale';
      }
      this.attach(scenario, state);
      this.engine.start();
      this.lastTime = this.engine.recap().flatMap((g) => g.lines).slice(-3);   // '上回说到', until the player moves on
      this.show('play');
      return true;
    } catch (e) {
      if (e.quiet) return false;
      console.error(e);
      // A damaged save can fail while it is being drawn: go back to where the player was, not to an empty page.
      if (this.engine !== before.engine) { this.engine = before.engine; this.scenario = before.scenario; this.show(before.screen, before.params); }
      toast('读取失败。这个存档的内容已经损坏。', 'bad');
      return false;
    }
  }

  get state() { return this.engine ? this.engine.state : null; }

  autosave() {
    if (!this.engine) return;
    if (this.engine.state.cheats.used) { this.meta.cheatsEverUsed = true; }
    State.saveSlot('auto', this.engine.state, { auto: true, title: this.scenario.title });
    for (const id of Object.keys(this.engine.state.codex)) this.meta.codex[this.scenario.id + ':' + id] = true;
    State.saveMeta(this.meta);
  }

  save(slot) {
    if (!this.engine) return false;
    const ok = State.saveSlot(slot, this.engine.state, { title: this.scenario.title });
    toast(ok ? '已存档' : '无法保存。浏览器已禁用本地存储。', ok ? 'info' : 'bad');
    return ok;
  }

  recordEnding() {
    const st = this.engine.state;
    const key = this.scenario.id + ':' + st.ending;
    if (!this.meta.endings[key]) { this.meta.endings[key] = { when: Date.now(), cheats: !!st.cheats.used }; State.saveMeta(this.meta); }
  }

  toTitle() {
    this.engine = null;
    this.scenario = null;
    setBackdrop('title');
    this.show('title');
  }

  onKey(e) {
    if (this.screen !== 'play' || !this.engine) return;
    if (document.querySelector('.modal-wrap')) return;
    const tag = (e.target && e.target.tagName) || '';
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    if (/^[1-9]$/.test(e.key)) {
      const btn = this.root.querySelectorAll('.options .opt')[parseInt(e.key, 10) - 1];
      if (btn && !btn.disabled) { e.preventDefault(); btn.click(); }
    } else if (e.key === 'Enter' || e.key === ' ') {
      const btn = this.root.querySelector('.continue-row .btn');
      if (btn) { e.preventDefault(); btn.click(); }
    }
  }
}

export function boot() {
  const root = document.getElementById('app');
  const app = new App(root);
  window.__app = app;
  setBackdrop('title');
  app.show('title');
  // Offline cache: https, or this computer itself while testing. Copies that cannot have one say so in the panel.
  register();
  return app;
}
