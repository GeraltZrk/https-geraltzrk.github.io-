// Shown instead of the game when a save belongs to an earlier version of a campaign that has since been rewritten.
import { h, button } from './dom.js';
import { paintPortrait, setBackdrop } from './art.js';
import { heroOf } from '../core/state.js';
import { factionsFor, heroFits } from './newgame.js';

export function renderStale(app) {
  const { state, scenario } = app.params;
  const entry = app.scenarios.find((s) => s.id === scenario.id);
  if (entry) setBackdrop(entry.art);
  const pc = state.pc;
  const race = app.db.races[pc.race];
  const cls = app.db.classes[pc.cls];
  const again = (params) => app.show('new', { scenarioId: scenario.id, ...params });

  // go straight to the last step when the old origin and faction are still there; otherwise the player picks again
  const sameHero = () => {
    const origin = (scenario.origins || []).find((o) => o.id === state.origin);
    const factions = origin ? factionsFor(scenario, origin.id) : [];
    const faction = factions.find((f) => f.id === state.faction);
    const step = !origin ? 1 : factions.length && !faction ? 2 : 4;
    again({ step, originId: origin ? origin.id : null, factionId: faction ? faction.id : null, charMode: 'same', hero: heroOf(state), difficulty: state.difficulty });
  };

  return h('div', { class: 'page stale' }, h('section', { class: 'frame event' },
    h('div', { class: 'frame-title' }, '旧存档无法继续'),
    h('div', { class: 'parch event-body' },
      h('p', null, `《${scenario.title}》的剧情已经重写。这个存档是旧版留下的，里面的场景和选择对不上新的故事，不能接着玩。`),
      h('div', { class: 'stale-hero' }, paintPortrait(h('div', { class: 'portrait' }), pc.portrait),
        h('div', null, h('b', null, pc.name), h('div', null, `${race ? race.name : ''} · ${cls ? cls.name : ''} ${pc.level} 级`), h('div', null, state.location || ''))),
      h('p', { class: 'aside' }, '旧存档没有被删除。重新开始要从 1 级打起，任务、物品和同伴不会带过来。')),
    h('div', { class: 'options' },
      heroFits(app.db, scenario, heroOf(state)) ? button(`带着${pc.name}重新开始`, sameHero, { class: 'primary block' }) : null,
      button('换个角色重新开始', () => again({ step: 1 }), { class: 'block' }),
      button('返回主菜单', () => app.toTitle(), { class: 'block ghost' }))));
}
