// Style rules of STYLE_GUIDE v3 as code.
export const HARD = [
  ['后头', /后头/g], ['前头', /前头/g], ['里头', /里头/g], ['外头', /外头/g], ['上头', /上头/g], ['底下', /底下/g], ['边上', /边上/g],
  ['这儿', /这儿/g], ['那儿', /那儿/g], ['哪儿', /哪儿/g],
  ['头一X', /头一[个次回拨趟天批句步条张道份眼件桩位排夜场年月遭封颗样课任堂笔届]/g],
  ['X回', /(?:这|那|每|上|哪|下)一?回(?![答去来头到家复信话应声合归升暖收忆想顾报请击敬绝事])/g],
  ['老半天', /老半天|好半天/g], ['大伙', /大伙儿?/g], ['一个子儿', /一个子儿/g], ['当口', /当口/g], ['这会儿/那会儿', /[那这]会儿/g], ['照旧', /照旧/g],
  ['分号', /；/g],
  ['AI腔', /不禁|不由得|某种程度上|空气中弥漫|眼中闪过|嘴角勾起|仿佛在诉说|宛如|深深地叹/g],
  ['旧名:丁香战争', /(?<!紫)丁香战争/g], ['旧名:银团', /银团/g], ['旧名:黑弹', /黑弹/g], ['旧名:盾条印条灯条', /盾条|印条|灯条/g],
];
export const SOFT = [
  ['叫(让/被)', /叫[人他她它你我]/g], ['土话', /打那|打从|压根|兴许|敢情|合着|横竖|末了|工夫|回回|寻思|吱声|拾掇|玩意儿|营生|瞅|逮住|愣是|一准|今儿|明儿|昨儿|咱|啥|甭|搁/g],
  ['沉默套路', /没吭声|没说话|没接话|不吭声|没出声|什么也没说|一句话也没说/g],
  ['晶体', /(?<![结水])晶体/g],
];
export const TEMPL = [['记了一笔', /记了?一笔/g], ['写了一行', /写了一行|添了一行|多了一行/g], ['数了两遍', /数了两遍/g], ['恕我直言', /恕我直言/g], ['规矩第X条', /规矩第.{1,3}条/g], ['理论上', /理论上/g], ['上回…还是', /上回[^。]{0,14}还是/g]];
export const hits = (list, s) => { const out = []; for (const [n, re] of list) { const m = s.match(re); if (m) out.push([n, m.length]); } return out; };
export const tokens = (s) => { const t = []; for (const m of s.matchAll(/\{([^{}]*)\}/g)) { const x = m[1]; if (x.startsWith('?')) t.push('?' + x.slice(1).split(':')[0].trim()); else if (/^m:.*\|f:/.test(x)) t.push('m|f'); else t.push(x); } return t.join(' '); };
export const strip = (s) => s.replace(/\{\?[^:{}]+:([^|{}]*)(?:\|[^{}]*)?\}/g, '$1').replace(/\{m:([^|{}]*)\|f:[^{}]*\}/g, '$1').replace(/\{[^{}]*\}/g, '某某');
export const choppy = (s) => { const parts = strip(s).split(/[。！？]/).map((x) => x.trim()).filter(Boolean); if (parts.length < 4) return false; let run = 0, best = 0; for (const p of parts) { if (p.length <= 9) { run++; best = Math.max(best, run); } else run = 0; } return best >= 3; };
export const runon = (s) => strip(s).split(/[。！？]/).some((p) => p.length > 95 && (p.match(/，/g) || []).length >= 6);
