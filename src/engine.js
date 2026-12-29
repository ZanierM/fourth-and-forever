/* ============================================================
   ENGINE: all the rules, no screens.
   G is the whole save. Every random number comes from G.r, so
   a saved career reloads to exactly the same future.
   ============================================================ */

let G = null;

/* ---------- small helpers ---------- */
const clamp = (x, a, b) => x < a ? a : x > b ? b : x;
function rnd() {
  let t = (G.r = (G.r + 0x6D2B79F5) | 0);
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}
const chance = p => rnd() < p;
const ri = (a, b) => a + Math.floor(rnd() * (b - a + 1));
const pickOf = a => a[Math.floor(rnd() * a.length)];
function gauss(m = 0, s = 1) { let u = 0; while (!u) u = rnd(); return m + s * Math.sqrt(-2 * Math.log(u)) * Math.cos(6.283185307 * rnd()); }
function pois(l) { const L = Math.exp(-l); let k = 0, p = 1; do { k++; p *= rnd(); } while (p > L); return k - 1; }
function shuffle(a) { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
const logi = x => 1 / (1 + Math.exp(-x));
function interp(tbl, x) {
  if (x <= tbl[0][0]) return tbl[0][1];
  for (let i = 1; i < tbl.length; i++) if (x <= tbl[i][0]) {
    const [a, b] = tbl[i - 1], [c, d] = tbl[i];
    return b + (d - b) * (x - a) / (c - a);
  }
  return tbl[tbl.length - 1][1];
}
const P = () => POS[G.p.pos];
const solo = () => G.p.pos === 'QB' || G.p.pos === 'K';
const isK = () => G.p.pos === 'K';
const ovrOf = at => P().at.reduce((s, a) => s + at[a[0]] * a[3], 0);
const ovr = () => ovrOf(G.p.at);
const pro = () => G.lvl === 'P';
const started = () => G.role === 'Starter';
const lastSeason = () => G.hist[G.hist.length - 1];

/* ---------- a new career ---------- */
function newGame(o) {
  G = {
    v: 2, r: (o.seed == null ? Math.floor(Math.random() * 2147483647) : o.seed) | 0,
    step: 'offer', yr: 2027, lvl: 'C',
    p: { name: o.name, num: o.num, pos: o.pos, age: 18, at: {}, cap: {}, stars: 3 },
    coach: 50, room: 50, fam: 62, mil: 3, fame: 900, bank: .004, fund: 0,
    form: 0, inj: 1, miss: 0, plan: 0, stock: 0,
    col: null, team: null, role: null, con: null, pick: null, proY: 0, colY: 0,
    hist: [], aw: {}, leg: 0, fl: {}, used: [], due: [], news: [], cards: [], earn: 0, peak: 0, tot: {}, rings: 0, L: null, S: null, nm: {},
  };
  const nm = G.nm, N = NAMES;
  nm.partner = pickOf(N.partner); nm.job = pickOf(N.job); nm.kids = shuffle([...N.kid]).slice(0, 3); nm.dog = pickOf(N.dog);
  nm.mate = pickOf(N.last); nm.heir = pickOf(N.last); nm.coach = pickOf(N.first) + ' ' + pickOf(N.last);
  const p = G.p;
  const top = clamp(gauss(o.pos === 'K' ? 81 : 84, 6.6), 67, 98);
  p.stars = clamp(Math.round((top + gauss(0, 4) - 68) / 5.8), 1, 5);
  const now = 54 + (top - 85) * .35 + gauss(0, 2);
  for (const [k, , t] of P().at) {
    if (t === 'X') { p.at[k] = ri(6, 13); p.cap[k] = 30; continue; }
    p.cap[k] = clamp(top + gauss(0, 4), 62, 99);
    p.at[k] = clamp(now + gauss(0, 5), 34, 74);
    if (t === 'T') { p.at[k] = clamp(gauss(66, 7), 48, 84); p.cap[k] = clamp(p.at[k] + 12, 60, 96); }
  }
  G.peak = ovr();
  G.cards = [collegeCard()];
  G.step = 'offer';
  return G;
}

/* ---------- growing, ageing, wearing out ---------- */
const effAge = () => G.p.age + G.mil / 26;
function addAt(k, v) { const p = G.p; p.at[k] = clamp(p.at[k] + v, 5, 99); if (v > 0) p.cap[k] = Math.max(p.cap[k], p.at[k]); }
function addType(t, v) {            // a bump to one attribute of a kind, favouring the ones that matter
  const list = P().at.filter(a => a[2] === t && a[3] >= .05);
  if (!list.length) return;
  let r = rnd() * list.reduce((s, a) => s + a[3], 0);
  for (const a of list) if ((r -= a[3]) <= 0) return addAt(a[0], v);
  addAt(list[0][0], v);
}
function grow(q, share) {
  const p = G.p, D = P(), e = effAge(), before = { ...p.at }, o0 = ovr();
  const late = solo() ? .84 : .94;
  let f = e < 22 ? .2 : e < 23 ? .19 : e < 24 ? .175 : e < 25 ? .155 : e < 26 ? .135 : e < 27 ? .115 : e < D.pk1 ? .1 : e <= D.pk2 ? .055 : .015;
  f *= late;
  let m = .4 + .6 * share + clamp((q - o0) * .035, -.18, .2) + (G.plan > 0 ? .2 : G.plan < 0 ? -.22 : 0) + (G.fl.dev || 0);
  m = Math.max(.15, m);
  const over = Math.max(0, e - D.pk2);
  for (const [k, , t] of D.at) {
    if (t === 'X') { p.at[k] = clamp(p.at[k] + ri(-1, 1), 5, 40); continue; }
    const gap = Math.max(0, p.cap[k] - p.at[k]);
    let d = gap * f * m * (t === 'T' ? .5 : 1) + gauss(0, .7);
    if (over > 0) {
      if (t === 'P') d -= (1.5 + .9 * over) * (.75 + rnd() * .5);
      if (t === 'S') d -= .4 + .55 * over;
      if (t === 'T') d -= .6;
      if (t === 'M') d -= Math.max(-.1, .3 * (over - 2));
    }
    p.at[k] = clamp(p.at[k] + d, 5, 99);
  }
  G.peak = Math.max(G.peak, ovr());
  const ch = {};
  for (const [k] of D.at) ch[k] = Math.round(p.at[k]) - Math.round(before[k]);
  return { o0: Math.round(o0), o1: Math.round(ovr()), ch };
}
const formMod = () => clamp((G.room - 50) * .045 + (G.fam - 50) * .045 + G.form, -7, 7);

/* ---------- roles ---------- */
const SHARE = { Starter: 1, Rotation: .55, Backup: .12, 'Practice squad': 0 };
function roleFor(diff) {
  if (solo()) return diff >= 0 ? 'Starter' : 'Backup';
  return diff >= 0 ? 'Starter' : diff >= -7 ? 'Rotation' : 'Backup';
}
function capital() {
  if (G.proY >= 3 || !pro()) return 0;
  const k = G.pick, b = !k ? -1 : k <= 10 ? 8 : k <= 32 ? 6 : k <= 100 ? 3 : .5;
  return b * [1, .7, .35][G.proY];
}
const proDiff = (t, aav) => ovr() + (t === G.team ? (G.coach - 50) * .06 : 0) + capital() + Math.min(4, (aav || 0) * (G.p.pos === 'QB' ? .07 : .16)) - G.L.d[t];
function proRole(t, con) {
  const d = proDiff(t, con.aav);
  if (con.type === 'ps') return d > -5 ? roleFor(d) : 'Practice squad';
  const r = roleFor(d), fringe = con.type === 'udfa' || con.type === 'min' || (con.type === 'rookie' && G.pick > 138);
  return r === 'Backup' && (isK() || (fringe && d < -12.5)) ? 'Practice squad' : r;
}

/* ---------- stats ---------- */
function statLine(q, games, share, qbq = 76) {
  const x = q - 70, g = games * share, n = (m, s = .1) => Math.max(0, m * (1 + gauss(0, s)));
  switch (G.p.pos) {
    case 'QB': {
      const att = Math.round(n(g * 33, .05)), cmp = Math.round(att * clamp((59.5 + x * .42 + gauss(0, 1.6)) / 100, .4, .78));
      return { att, cmp, yds: Math.round(att * clamp(6.35 + x * .062 + gauss(0, .28), 4, 10)), td: Math.round(n(att * clamp(.036 + x * .00125, .01, .085), .12)),
        int: Math.round(n(att * clamp(.03 - x * .00062, .008, .05), .2)), ry: Math.round(n(g * clamp((G.p.at.mob - 45) * .7, 3, 38), .2)), rt: pois(g * clamp((G.p.at.mob - 50) * .008, .02, .34)) };
    }
    case 'RB': {
      const car = Math.round(n(g * (15.5 + x * .12), .08)), rec = Math.round(n(g * (1.6 + (G.p.at.hnd - 60) * .045), .15));
      return { car, yds: Math.round(car * clamp(3.85 + x * .046 + gauss(0, .22), 2.6, 6.6)), td: Math.round(n(car * clamp(.022 + x * .00085, .006, .055), .22)), rec, ry: Math.round(rec * (7.4 + gauss(0, .6))) };
    }
    case 'WR': {
      const h = 1 + (qbq - 76) * .008, tgt = Math.round(n(g * (6.9 + x * .125) * (1 + (h - 1) * .4), .08)), rec = Math.round(tgt * clamp((58.5 + x * .36 + (qbq - 76) * .25) / 100, .42, .78));
      return { tgt, rec, yds: Math.round(rec * clamp((11.9 + x * .085 + gauss(0, .6)) * h, 7, 19)), td: Math.round(n(rec * clamp(.052 + x * .0016, .015, .13) * h, .2)) };
    }
    case 'EDGE': {
      const sk = Math.round(n(g * clamp(.24 + x * .0245, .05, 1.15), .15) * 2) / 2;
      return { sk, tk: Math.round(n(g * (2.5 + x * .03), .12)), ff: Math.round(n(sk * .24, .3)), prs: Math.round(n(g * clamp(1.9 + x * .085, .8, 5), .1)) };
    }
    case 'CB': {
      const it = pois(g * clamp(.075 + x * .0088, .02, .4));
      return { int: it, pd: Math.round(n(g * clamp(.48 + x * .026, .2, 1.3), .15)), tk: Math.round(n(g * 3.5, .12)), td: it ? (chance(it * .1) ? 1 : 0) : 0 };
    }
    default: {
      const fga = Math.round(n(g * 1.85, .1)), pc = clamp((74 + x * .74 + gauss(0, 3)) / 100, .5, .98);
      let fgm = 0; for (let i = 0; i < fga; i++) if (chance(pc)) fgm++;
      const xpa = Math.round(n(g * 2.4, .12)); let xpm = 0; for (let i = 0; i < xpa; i++) if (chance(clamp(.9 + x * .004, .8, .995))) xpm++;
      return { fga, fgm, lng: fgm ? Math.round(clamp(44 + (G.p.at.leg - 60) * .42 + gauss(0, 3), 30, 68)) : 0, xpa, xpm, pts: fgm * 3 + xpm, gw: pois(g * .1) };
    }
  }
}
function addStats(a, b) { const o = { ...a }; for (const k in b) o[k] = k === 'lng' ? Math.max(o[k] || 0, b[k]) : (o[k] || 0) + b[k]; return o; }
function passer(s) {
  if (!s.att) return 0;
  const c = v => clamp(v, 0, 2.375);
  return (c((s.cmp / s.att - .3) * 5) + c((s.yds / s.att - 3) * .25) + c(s.td / s.att * 20) + c(2.375 - s.int / s.att * 25)) / 6 * 100;
}
const num = x => Math.round(x).toLocaleString('en-GB');
function headline(s, pos = G.p.pos) {
  s = s || {}; const z = k => s[k] || 0;
  switch (pos) {
    case 'QB': return [[num(z('yds')), 'Passing yards'], [z('td'), 'Touchdowns'], [z('int'), 'Interceptions'], [passer(s).toFixed(1), 'Passer rating']];
    case 'RB': return [[num(z('yds')), 'Rushing yards'], [z('car') ? (z('yds') / z('car')).toFixed(1) : '0.0', 'Yards a carry'], [z('td'), 'Touchdowns'], [num(z('rec')), 'Catches']];
    case 'WR': return [[num(z('rec')), 'Catches'], [num(z('yds')), 'Receiving yards'], [z('td'), 'Touchdowns'], [z('rec') ? (z('yds') / z('rec')).toFixed(1) : '0.0', 'Yards a catch']];
    case 'EDGE': return [[z('sk'), 'Sacks'], [num(z('prs')), 'Pressures'], [z('ff'), 'Forced fumbles'], [num(z('tk')), 'Tackles']];
    case 'CB': return [[z('int'), 'Interceptions'], [z('pd'), 'Passes broken up'], [num(z('tk')), 'Tackles'], [z('td'), 'Touchdowns']];
    default: return [[z('fgm') + '/' + z('fga'), 'Field goals'], [z('fga') ? Math.round(z('fgm') / z('fga') * 100) + '%' : '\u2013', 'Success rate'], [z('lng'), 'Longest, yards'], [num(z('pts')), 'Points']];
  }
}
/* one line for the history table */
function shortStat(s, pos = G.p.pos) {
  s = s || {}; const z = k => s[k] || 0;
  return { QB: `${num(z('yds'))} yds, ${z('td')} TD`, RB: `${num(z('yds'))} yds, ${z('td')} TD`, WR: `${num(z('yds'))} yds, ${z('td')} TD`,
    EDGE: `${z('sk')} sacks`, CB: `${z('int')} int, ${z('pd')} PBU`, K: `${z('fgm')}/${z('fga')} FG` }[pos];
}
const GRADES = [[92.5, 'A+'], [88.5, 'A'], [85, 'A\u2212'], [81.5, 'B+'], [78, 'B'], [74.5, 'B\u2212'], [71, 'C+'], [67, 'C'], [63, 'C\u2212'], [57, 'D'], [0, 'F']];
const gradeOf = q => GRADES.find(g => q >= g[0])[1];

/* ============================================================
   COLLEGE
   ============================================================ */
const colBase = t => [57, 64, 71][t];
function makeCollege(tier, avoid = []) {
  const c = pickOf(COLLEGES.filter(c => c.tier === tier && !avoid.includes(c.id)));
  return { id: c.id, tier, dep: gauss([51, 60.5, 71][tier], 3), s: clamp(gauss([48, 53, 65][tier], 6), 34, 82), nil: 0 };
}
function nilFor(tier) {
  const o = ovr(), star = G.colY ? clamp((o - 52) / 7, 0, 5) : G.p.stars;
  const k = { QB: 2.2, RB: 1, WR: 1.2, EDGE: 1.15, CB: .9, K: .15 }[G.p.pos];
  return Math.max(.0008, [.0015, .012, .06][tier] * Math.pow(star, 1.35) * k * (.8 + rnd() * .4));
}
const roleWords = r => ({ Starter: 'you\u2019d start', Rotation: 'you\u2019d share the job', Backup: 'you\u2019d wait your turn', 'Practice squad': 'practice squad' })[r];
function collegeOpt(c, verb) {
  const C = COLLEGES[c.id], r = roleFor(ovr() - c.dep);
  return { t: `${verb} ${C.name}`, sub: `${TIER[c.tier]}, ${roleWords(r)}, ${money(c.nil)} a year`, a: 'col', c, badge: ['col', c.id] };
}
function collegeCard() {
  const tiers = G.p.stars >= 5 ? [2, 2, 1] : [2, 1, 0], got = [];
  const opts = tiers.map(t => { const c = makeCollege(t, got); got.push(c.id); c.nil = nilFor(t); return collegeOpt(c, 'Sign for'); });
  return { k: 'move', cat: 'Signing day', title: 'Three colleges want you', text: starLine(), opts, pick: null };
}
function starLine() {
  return ['One recruiting site lists you. It has spelled your name two ways.', 'Two stars. The scouting report says \u201Cturns up\u201D.', 'Three stars. The scouting report says \u201Cgood feet, quiet, own car\u201D.',
    'Four stars. Coaches keep telling your mum she looks like your sister.', 'Five stars. There\u2019s a man in a rental car outside your house and he\u2019s here to recruit you.'][G.p.stars - 1];
}
/* where the scouts would take you today */
function draftScore() {
  const h = lastSeason(), t = G.col ? G.col.tier : 1;
  return ovr() + (h && h.lvl === 'C' && h.gp ? clamp((h.q - 76) * .16, -2.5, 3) : -1) + [-2, 0, 1.5][t] + P().val + G.stock - Math.max(0, G.p.age - 21) * .7;
}
const SCORE2PICK = [[61.5, 310], [64.5, 262], [67, 215], [69.5, 158], [72, 106], [74.5, 68], [77, 40], [79.5, 22], [82, 10], [84.5, 4], [87.5, 1]];
const pickFrom = s => Math.round(interp(SCORE2PICK, s));
const roundOf = k => k <= 32 ? 1 : k <= 64 ? 2 : k <= 100 ? 3 : k <= 138 ? 4 : k <= 178 ? 5 : k <= 217 ? 6 : 7;
const ORD = ['', 'first', 'second', 'third', 'fourth', 'fifth', 'sixth', 'seventh'];
function projection() {
  const k = pickFrom(draftScore());
  if (k > 257) return 'Scouts have you going undrafted.';
  if (k <= 5) return 'Scouts have you in the first five picks.';
  if (k <= 12) return 'Scouts have you in the top twelve.';
  return `Scouts have you in the ${ORD[roundOf(k)]} round, around pick ${k}.`;
}
function nextCollegeCard() {
  const c = G.col, h = lastSeason(), opts = [];
  c.dep = started() ? gauss(colBase(c.tier) - 4, 3) : c.dep + gauss(-1.5, 2.5);
  c.nil = nilFor(c.tier); c.s = clamp(c.s * .7 + [48, 53, 65][c.tier] * .3 + gauss(0, 4), 34, 84);
  if (G.colY < 5) {
    const r = roleFor(ovr() + (G.coach - 50) * .06 - c.dep);
    opts.push({ t: `Stay at ${COLLEGES[c.id].name}`, sub: `${roleWords(r)[0].toUpperCase() + roleWords(r).slice(1)}, ${money(c.nil)} a year`, a: 'stay', badge: ['col', c.id] });
    const up = [];
    if (c.tier < 2 && h.q >= 76) up.push(c.tier + 1);
    if (!started() && c.tier > 0) up.push(c.tier - 1);
    if (!up.length) up.push(c.tier);
    if (up.length < 2 && c.tier < 2 && h.q >= 84) up.push(2);
    const got = [c.id];
    for (const t of up) { const n = makeCollege(t, got); got.push(n.id); n.nil = nilFor(t); opts.push(collegeOpt(n, 'Transfer to')); }
  }
  if (G.colY >= 3) opts.push({ t: 'Declare for the draft', sub: projection(), a: 'declare' });
  const title = G.colY >= 5 ? 'You\u2019ve run out of college' : G.colY >= 3 ? 'Stay or go?' : 'The transfer window is open';
  const text = G.colY >= 5 ? 'Five years is the limit. You\u2019ve outlasted two dining halls and a dean.' : G.colY >= 3 ? projection() + ' You can declare now or come back for another year.' :
    'Everyone\u2019s phone is face down on the table. Everyone\u2019s phone is ringing.';
  return { k: 'move', cat: 'Your future', title, text, opts, pick: null };
}
function collegeSummer() {
  G.step = 'college';
  G.cards = [];
  if (G.colY > 0) G.cards.push(nextCollegeCard());
  if (G.colY < 5) G.cards.push(...draw('col', G.colY === 0 ? 2 : 1));
}
function collegeSeason() {
  const c = G.col, o = ovr();
  G.role = roleFor(o + (G.coach - 50) * .06 - c.dep);
  let share = SHARE[G.role], gp = 12 - Math.min(G.miss, 6), hurt = null, note = [];
  if (chance(P().hurt * 1.25 * G.inj * (share + .25))) {
    hurt = rollInjury(); const out = hurt.sev === 2 ? ri(6, 10) : hurt.g; gp = Math.max(0, gp - out);
    note.push(`Missed ${out} game${out > 1 ? 's' : ''} with ${hurt.n}.`); G.mil += [1, 3, 8][hurt.sev];
  }
  if (share < .5 && chance(.24)) { share = .6; note.push('The starter went down in October and you took his place.'); G.role = 'Rotation'; }
  const q = o + formMod() + gauss(0, 3), rel = q - colBase(c.tier) + 76;
  const st = gp && share ? statLine(rel, gp, share, 76) : {};
  const s = c.s + (rel - 76) * P().boost * share;
  let w = 0; const lg = [];
  for (let i = 0; i < 12; i++) { const m = (s - 54) * .55 + gauss(0, 13); const win = m > 0; if (win) w++; lg.push(win ? 1 : 0); }
  const aw = [];
  let end = '';
  if (c.tier === 2 && w >= 10 && chance(.5)) {
    let r = 0; const need = 3; while (r < need && chance(logi((s - 66) / 8))) r++;
    if (r === need) { end = 'Won the national championship.'; aw.push('National champion'); G.fame *= 1.6; }
    else end = ['Lost in the first round of the college playoff.', 'Lost in the college playoff semi-final.', 'Lost the national championship game.'][r];
  } else if (w >= 6) { const b = pickOf(BOWLS), win = chance(.5 + (s - 54) * .01); end = `${win ? 'Won' : 'Lost'} the ${b}.`; }
  else end = 'No bowl game. Home for Christmas.';
  if (share > .9 && gp >= 8) {
    if (rel >= 84 && chance(.7)) aw.push('All-conference');
    if (rel >= 90 && c.tier > 0 && chance(.45)) aw.push('All-American');
    if (rel >= 92 && c.tier === 2 && w >= 9 && !isK() && chance({ QB: .3, WR: .14, RB: .16, EDGE: .08, CB: .05 }[G.p.pos])) aw.push('College player of the year');
  }
  aw.forEach(a => G.aw[a] = (G.aw[a] || 0) + 1);
  const pay = c.nil, net = pay * .72; G.bank += net - .004; G.earn += pay;
  G.fame = Math.round(G.fame * (1.25 + share * .5 + clamp((rel - 74) * .03, -.2, .9)) + c.tier * 1200 * share * P().fame);
  const yd = Math.min(8 - Math.min(8, G.leg), share * .8 + (aw.includes('All-American') ? 1.5 : 0) + (aw.includes('College player of the year') ? 2 : 0) + (aw.includes('National champion') ? 1.5 : 0) + (aw.includes('All-conference') ? .7 : 0));
  G.leg += yd;
  G.fl.dev = [-.05, 0, .12][c.tier];
  const gr = grow(q, Math.max(share * (gp / 12), G.role === 'Backup' ? .2 : 0));
  G.fl.dev = 0;
  G.mil = clamp(G.mil + P().wear * .45 * share + (G.plan > 0 ? 2 : G.plan < 0 ? -3 : 0) - 1.2, 0, 100);
  G.hist.push({ yr: G.yr, age: G.p.age, lvl: 'C', t: c.id, role: G.role, gp, st, q: rel, gr: gp > 2 && share > .3 ? gradeOf(rel) : null, ...gr, w, l: 12 - w, lg, end, aw, note, yd, pay, net });
  if (hurt && hurt.sev === 2) G.fl.rehab = hurt.n;
  settle();
}
function settle() { G.form = 0; G.inj = 1; G.miss = 0; G.plan = 0; G.coach = Math.round(G.coach); }

/* ============================================================
   DRAFT
   ============================================================ */
function runDraft() {
  initLeague();
  const s = draftScore() + gauss(0, 1.6);
  let k = pickFrom(s);
  if (k <= 5) k = clamp(k + ri(-1, 3), 1, 9); else k = Math.round(k * (1 + gauss(0, .07)));
  G.lvl = 'P'; G.col = null; G.fl.proj = pickFrom(draftScore());
  if (k > 257) { G.pick = null; G.fl.undrafted = 1; }
  else {
    G.pick = clamp(k, 1, 257);
    const order = TEAMS.map(t => t.id).sort((a, b) => G.L.s[a] - G.L.s[b]);
    G.team = order[(G.pick - 1) % 32];
    const tot = interp(SLOTS, G.pick), r = roundOf(G.pick);
    G.con = { type: 'rookie', yrs: 4, left: 4, aav: tot / 4, gtd: tot * (r === 1 ? 1 : r <= 3 ? .55 : .2), paid: 0 };
    G.leg += r === 1 ? 2 : 1;
    G.fame = Math.round(G.fame * 1.2 + (r === 1 ? 60000 : r <= 3 ? 14000 : 3000) * P().fame);
    // a high pick goes where there's a job to be won
    if (r <= 2) G.L.d[G.team] = Math.min(G.L.d[G.team], gauss(77, 3));
  }
  G.step = 'draft';
}
function udfaCard() {
  const ids = shuffle(TEAMS.map(t => t.id)).sort((a, b) => G.L.d[a] - G.L.d[b]);
  const three = [ids[0], ids[ri(1, 6)], ids[ri(8, 20)]].sort((a, b) => G.L.s[b] - G.L.s[a]);
  const opts = three.map(t => {
    const con = { type: 'udfa', yrs: 3, left: 3, aav: 1, gtd: .02, paid: 0 };
    const d = ovr() - G.L.d[t], thin = d > -6 ? 'thin at your position' : d > -12 ? 'a couple of people ahead of you' : 'stacked at your position';
    return { t: `Join the ${full(t)}`, sub: `Three years, nothing guaranteed, ${thin}`, a: 'join', team: t, con, badge: ['team', t] };
  });
  return { k: 'move', cat: 'After the draft', title: 'Nobody called. Then three people did', text: 'Two hundred and fifty-seven names, none of them yours. But rosters need bodies, and the phone\u2019s been going since the stage came down.', opts, pick: null };
}

/* ============================================================
   THE LEAGUE
   ============================================================ */
function initLeague() {
  const n = TEAMS.length, L = { s: [], qb: [], d: [], co: [] };
  for (let i = 0; i < n; i++) { L.s.push(clamp(gauss(50, 7), 32, 68)); L.qb.push(clamp(gauss(76, 7), 58, 95)); L.d.push(clamp(gauss(79, 4.2), 67, 92)); L.co.push(pickOf(NAMES.first) + ' ' + pickOf(NAMES.last)); }
  G.L = L;
}
function ageLeague() {
  const L = G.L;
  for (let i = 0; i < L.s.length; i++) {
    L.s[i] = clamp(50 + (L.s[i] - 50) * .66 + gauss(0, 5), 31, 69);
    L.qb[i] = clamp(76 + (L.qb[i] - 76) * .75 + gauss(0, 4.6), 56, 96);
    if (i !== G.team) L.d[i] = clamp(79 + (L.d[i] - 79) * .55 + gauss(0, 3.7), 67, 93);
  }
  // your own team shops for someone better, or doesn't
  L.d[G.team] = started() ? (chance(.17) ? gauss(81, 3) : gauss(75, 3.5)) : clamp(L.d[G.team] * .6 + 79 * .4 + gauss(-.8, 3), 67, 92);
}
function makeSched() {
  const wk = [], rr = [[[0, 1], [2, 3]], [[0, 2], [3, 1]], [[0, 3], [1, 2]]];
  for (let leg = 0; leg < 2; leg++) for (const r of rr) {
    const g = []; for (let d = 0; d < 8; d++) for (const [a, b] of r) { const x = d * 4 + a, y = d * 4 + b; g.push(leg ? [y, x] : [x, y]); } wk.push(g);
  }
  const perm = shuffle([0, 1, 2, 3, 4, 5, 6, 7]), slots = [];
  for (let r = 0; r < 7; r++) for (let s = 0; s < 4; s++) slots.push([r, s]);
  for (const [r, s] of shuffle(slots).slice(0, 11)) {
    const g = [];
    for (let i = 0; i < 4; i++) {
      const a = perm[(r + i) % 7], b = perm[i ? (r - i + 7) % 7 : 7];
      for (let k = 0; k < 4; k++) { const x = a * 4 + k, y = b * 4 + (k + s) % 4; g.push(chance(.5) ? [x, y] : [y, x]); }
    }
    wk.push(g);
  }
  return shuffle(wk);
}
const strength = t => G.L.s[t] + (t === G.team ? G.S.me : 0);
function playGame(a, b, hf) {
  const d = strength(a) - strength(b) + hf;
  const pts = k => Math.min(7, pois(clamp(2.35 + k * .05, .4, 6))) * 7 + Math.min(5, pois(clamp(1.55 + k * .012, .3, 3))) * 3;
  let x = pts(d), y = pts(-d);
  if (x === y) chance(clamp(.5 + d * .015, .1, .9)) ? x += 3 : y += 3;
  return [x, y];
}
function playWeeks(a, b) {
  const S = G.S;
  for (let k = a; k < b; k++) for (const [h, v] of S.sched[k]) {
    const [x, y] = playGame(h, v, 2), hw = x > y;
    S.w[h] += hw; S.l[h] += !hw; S.w[v] += !hw; S.l[v] += hw; S.pd[h] += x - y; S.pd[v] += y - x;
    S.res[h].push([v, x, y, 1]); S.res[v].push([h, y, x, 0]);
  }
}
function seedsOf(conf) {
  const S = G.S, by = (a, b) => S.w[b] - S.w[a] || S.pd[b] - S.pd[a], all = TEAMS.filter(t => t.conf === conf).map(t => t.id);
  const win = [0, 1, 2, 3].map(d => all.filter(t => TEAMS[t].div === d).sort(by)[0]).sort(by);
  return [...win, ...all.filter(t => !win.includes(t)).sort(by).slice(0, 3)];
}
const divTable = (t = G.team) => TEAMS.filter(x => x.dv === TEAMS[t].dv).map(x => x.id).sort((a, b) => G.S.w[b] - G.S.w[a] || G.S.pd[b] - G.S.pd[a]);
const ROUNDS = ['Wild-card round', 'Divisional round', 'Conference final'];
function runPlayoffs() {
  const S = G.S; S.po = []; const last = [];
  for (const conf of [0, 1]) {
    const sd = seedsOf(conf), rank = t => sd.indexOf(t);
    if (sd.includes(G.team)) S.seed = rank(G.team) + 1;
    let alive = sd;
    for (let r = 0; r < 3; r++) {
      alive = [...alive].sort((a, b) => rank(a) - rank(b));
      const pairs = r === 0 ? [[1, 6], [2, 5], [3, 4]] : r === 1 ? [[0, 3], [1, 2]] : [[0, 1]], next = r === 0 ? [alive[0]] : [];
      for (const [i, j] of pairs) {
        const a = alive[i], b = alive[j], [x, y] = playGame(a, b, 2), w = x > y ? a : b; next.push(w);
        if (a === G.team || b === G.team) S.po.push({ r: ROUNDS[r], o: a === G.team ? b : a, us: a === G.team ? x : y, them: a === G.team ? y : x, won: w === G.team });
      }
      alive = next;
    }
    last.push(alive[0]);
  }
  S.fin = last;
}

/* ---------- injuries ---------- */
const HURTS = [
  [['bruised ribs', 2], ['a sprained thumb', 1], ['a tight hamstring', 2], ['a rolled ankle', 2], ['a stiff neck', 1]],
  [['a high ankle sprain', 5], ['a broken hand', 4], ['a torn calf', 5], ['a cracked rib', 4], ['a dislocated elbow', 6]],
  [['a torn knee ligament', 17], ['a ruptured Achilles', 17], ['a torn chest muscle', 17], ['a broken leg', 17]]];
function rollInjury() { const r = rnd(), sev = r < .5 ? 0 : r < .81 ? 1 : 2, h = pickOf(HURTS[sev]); return { n: h[0], g: h[1], sev }; }

/* ============================================================
   A PRO SEASON, IN PARTS
   ============================================================ */
function startSeason() {
  const n = TEAMS.length;
  G.S = { sched: makeSched(), w: Array(n).fill(0), l: Array(n).fill(0), pd: Array(n).fill(0), res: Array.from({ length: n }, () => []), me: 0, gp: 0, st: {}, qs: 0, qw: 0, note: [], po: [], seed: 0, form2: 0, out: false, sit: 0, chg: null };
  const S = G.S;
  G.role = proRole(G.team, G.con);
  if (G.con.type === 'ps' && G.role !== 'Practice squad') { G.con = { type: 'min', yrs: 1, left: 1, aav: minPay(), gtd: 0, paid: 0 }; S.note.push('You made the roster out of training camp.'); }
  else if (G.con.type !== 'ps' && G.role === 'Practice squad') { G.bank += Math.max(0, G.con.gtd - G.con.paid) * .6; G.con = { type: 'ps', yrs: 1, left: 1, aav: PSPAY, gtd: 0, paid: 0 }; S.note.push('They cut you at the end of camp and kept you on the practice squad.'); }
  S.role0 = G.role; S.team0 = G.team;
  const share = SHARE[G.role], miss = Math.min(9, G.miss);
  let gp = 9 - miss;
  if (gp > 0 && chance(P().hurt * G.inj * (.7 + G.mil / 90) * (share + .2))) {
    S.hurt = rollInjury(); gp = Math.max(1, gp - ri(0, 2)); G.mil += [1, 3, 9][S.hurt.sev];
    if (S.hurt.sev === 2) S.out = true;
  }
  half(gp, share, 9, formMod());
  playWeeks(0, 9);
  G.cards = midCards();
  G.step = 'mid';
}
/* one half of a season: how well you played, what it did for the team */
function half(gp, share, of, form) {
  const S = G.S, q = ovr() + form + gauss(0, 2.8);
  S.me = (q - 74) * P().boost * share * (gp / of);
  if (gp > 0 && share > 0) {
    S.st = addStats(S.st, statLine(q, gp, share, G.L.qb[G.team])); S.gp += gp;
    S.qs += q * gp * share; S.qw += gp * share; if (share > .9) S.starts = (S.starts || 0) + gp;
  }
  S.lastq = q; S.share = Math.max(S.share || 0, share * gp / of);
  S.load = (S.load || 0) + share * gp / 17;
}
function midCards() {
  const S = G.S, out = [];
  if (S.hurt && S.hurt.sev === 2) return [{ k: 'ir', cat: 'Injury', title: 'Your season\u2019s over', text: `It\u2019s ${S.hurt.n}. The trainer said it quietly, which is how you knew.`, pick: null, opts: [
    { t: 'Stay with the team on the sideline', fx: { room: 7, fam: -2 }, r: 'You held a clipboard and shouted at the right moments. They gave you a headset that wasn\u2019t plugged in.' },
    { t: 'Go home and heal', fx: { fam: 9, mil: -3 }, r: 'Your mum put you on the sofa and fed you for ten weeks. You\u2019ve seen every quiz show ever made.' },
    { t: 'Do the games on television', fx: { fame: 1.3, coach: -3 }, r: 'You were good at it. You used the word \u201Cphysicality\u201D once and have promised not to again.' }] }];
  if (S.hurt && !isK() && chance(.22)) { S.head = 1; return [{ k: 'ev', id: 'head', pick: null }]; }
  if (S.hurt) {
    const h = S.hurt; return [{ k: 'hurt', cat: 'Injury', title: `You\u2019ve got ${h.n}`, text: line(h.sev ? 'hurt1' : 'hurt0'), pick: null, opts: [
      { t: 'Play through it', a: 'thru', sub: `Miss nothing. You won\u2019t be at your best`, chips: [['bad', 'More wear'], ['bad', 'Form'], ['good', 'Coach']] },
      { t: 'Sit until it\u2019s nearly right', a: 'sit', sub: `Miss about ${Math.max(1, Math.ceil(h.g / 2))} game${h.g > 2 ? 's' : ''}`, chips: [['bad', 'A little wear']] },
      { t: 'Wait until it\u2019s completely healed', a: 'full', sub: `Miss about ${h.g + (h.sev ? 1 : 0)} games`, chips: [['good', 'No extra wear'], ['bad', 'Coach']] }] }];
  }
  const t = G.team, share = SHARE[G.role];
  if (share < .5 && G.role !== 'Practice squad' && chance(.36)) return [nextUp()];
  if (G.role === 'Practice squad' && chance(proDiff(t, 0) > -9 ? .45 : proDiff(t, 0) > -15 ? .16 : .04)) return [nextUp()];
  if (started() && !isTopPick() && S.lastq < G.L.d[t] - 2.5 && chance(.6)) return [benched()];
  if (isK() && started() && S.lastq < 71 && chance(.5)) return [benched()];
  if (!G.fl.traded && G.proY >= 1 && S.w[t] <= 3 && share > .5 && ovr() > 77 && chance(.55)) { const c = deadline(); if (c) return [c]; }
  return draw('mid', 1);
}
const isTopPick = () => G.pick && G.pick <= 10 && G.proY === 0;
function nextUp() {
  return { k: 'next', cat: 'Depth chart', title: 'The man ahead of you is hurt', text: line(isK() ? 'nextK' : 'next'), pick: null, opts: [
    { t: 'Already have your helmet on', fx: { coach: 5 }, f2: 1.5, r: 'You were on the field before he\u2019d finished the sentence. The job\u2019s yours for now.' },
    { t: 'Ask him what he needs', fx: { coach: 3, mind: 2 }, f2: .5, r: '\u201CNothing clever,\u201D he said. You gave him nothing clever for eight weeks, and it was very good.' },
    { t: 'Go and check on the man who\u2019s hurt first', fx: { room: 9, coach: -1 }, f2: 0, r: 'He told you what the other side were doing wrong. Then he told you to get out there.' }] };
}
function benched() {
  const n = pickOf(NAMES.last);
  return { k: 'bench', cat: 'Depth chart', title: 'You\u2019ve been benched', text: line('bench', n), pick: null, opts: [
    { t: 'Take it well and train harder', p: .5, fx: { room: 5, coach: 4 }, back: 1, yr: `${n} lasted two weeks. You\u2019re back, and nobody has mentioned directions since.`, nr: `You trained like a rookie. ${n} played like you used to.` },
    { t: 'Ask what you need to do', p: .4, fx: { mind: 2, coach: 2 }, back: 1, yr: 'He gave you a list. You did the list. You were back in by December.', nr: 'He gave you a list. It was the same list he gives everyone.' },
    { t: 'Tell a reporter how you feel', p: .2, fx: { coach: -11, room: -4, fame: 1.15 }, back: 1, yr: 'It worked, which is the worst thing that could\u2019ve happened to you.', nr: 'It was a long article. The coach has had it framed for the wrong reasons.' }] };
}
function deadline() {
  const S = G.S, good = TEAMS.map(t => t.id).filter(t => t !== G.team && S.w[t] >= 6).sort((a, b) => S.w[b] - S.w[a]).slice(0, 6);
  if (!good.length) return null;
  const t = pickOf(good);
  return { k: 'deadline', cat: 'Trade deadline', title: 'It\u2019s 3.40 and the deadline\u2019s at four', text: `Your agent says the ${full(t)} have rung. They\u2019re ${S.w[t]}\u2013${S.l[t]}. You\u2019re ${S.w[G.team]}\u2013${S.l[G.team]}. ${line('deadline')}`, team: t, pick: null, opts: [
    { t: `Go to the ${TEAMS[t].name}`, sub: 'New team, new coach, same season', a: 'go', badge: ['team', t] },
    { t: 'Ask to stay', a: 'stay', fx: { coach: 7, room: 6, fame: 1.05 }, r: 'You stayed on a bad team on purpose. The equipment manager has given you the good towels.' },
    { t: 'Leave it to them', a: 'toss', sub: 'They decide, you find out', p: .5, r: 'Four o\u2019clock came and went. Nobody told you. You found out from the bus driver.' }] };
}
function secondHalf() {
  const S = G.S;
  let share = SHARE[G.role], gp = 8 - Math.min(8, S.sit);
  if (S.out) gp = 0;
  let form = formMod() + S.form2;
  if (gp > 1 && chance(P().hurt * G.inj * (.7 + G.mil / 90) * (share + .2) * (S.hurt ? 1.25 : 1))) {
    const h = rollInjury(), out = Math.min(gp, h.sev === 2 ? ri(3, gp) : h.g); gp -= out; G.mil += [1, 3, 9][h.sev];
    S.note.push(out >= gp && h.sev === 2 ? `Your season ended early with ${h.n}.` : `Missed ${out} game${out > 1 ? 's' : ''} late on with ${h.n}.`);
    if (h.sev === 2) { S.out = true; S.hurt = h; }
  }
  half(gp, share, 8, form);
  playWeeks(9, 17);
  if (S.out) S.me = 0;
  runPlayoffs();
  if (S.fin.includes(G.team)) {
    S.opp = S.fin[0] === G.team ? S.fin[1] : S.fin[0];
    if (!S.out && share >= .5) { G.cards = [finalCard()]; G.step = 'final'; return; }
    const [x, y] = playGame(G.team, S.opp, 0);
    S.po.push({ r: TITLE, o: S.opp, us: x, them: y, won: x > y }); S.champ = x > y ? G.team : S.opp;
  } else { const [x, y] = playGame(S.fin[0], S.fin[1], 0); S.champ = x > y ? S.fin[0] : S.fin[1]; }
  endSeason();
}

/* ---------- the last play of the title game ---------- */
function finalCard() {
  const list = FINALS[G.p.pos], seen = G.fl.finals || [], left = list.map((_, i) => i).filter(i => !seen.includes(i));
  const i = pickOf(left.length ? left : list.map((_, i) => i));
  G.fl.finals = left.length ? [...seen, i] : [i];
  const them = pickOf([20, 24, 27, 23]);
  return { k: 'final', i, s: [them + list[i].lead, them], pick: null };
}
const finalOdds = k => clamp(.16 + (G.p.at[k] - 50) * .0094 + formMod() * .008, .2, .74);
function settleFinal(card) {
  const S = G.S, sc = FINALS[G.p.pos][card.i], o = sc.o[card.pick], win = chance(finalOdds(o.k));
  const us = card.s[0] + (win ? sc.win[0] : sc.lose[0]), them = card.s[1] + (win ? sc.win[1] : sc.lose[1]);
  S.po.push({ r: TITLE, o: S.opp, us, them, won: win }); S.champ = win ? G.team : S.opp;
  S.moment = { t: sc.t, pick: o.t, win, r: win ? o.y : o.n };
  if (win && (G.p.pos === 'QB' ? chance(.7) : chance(.45))) S.mvp = 1;
}

/* ---------- awards, money, growth, history ---------- */
function endSeason() {
  const S = G.S, p = G.p, t = G.team, won = S.champ === t, share = S.qw / 17, reg = S.qw > 4.5;
  const q = S.qw > .5 ? S.qs / S.qw : ovr(), aw = [], w = S.w[t], l = S.l[t], pos = p.pos;
  const jq = q + gauss(0, 1.1);
  if (share > .62) {
    if (chance(logi((jq - 84) / 1.3))) aw.push('All-Star');
    if (chance(logi((jq - 89.6) / 1.1))) aw.push('All-Pro');
    if (pos === 'QB' && chance(logi((jq - 91.5) / 1.1) * (w >= 11 ? .6 : w >= 9 ? .2 : .03))) aw.push('League MVP');
    else if (pos !== 'K' && pos !== 'QB' && jq > 95 && chance({ RB: .16, WR: .08, EDGE: .06, CB: .02 }[pos])) aw.push('League MVP');
    if (/QB|RB|WR/.test(pos) && chance(logi((jq - 93) / 1) * .4)) aw.push('Offensive player of the year');
    if (/EDGE|CB/.test(pos) && chance(logi((jq - 92) / 1) * .5)) aw.push('Defensive player of the year');
    if (G.proY === 0 && chance(logi((jq - 79.5) / 1.3) * (isK() ? .05 : .55))) aw.push('Rookie of the year');
    const h = lastSeason(); if (h && h.lvl === 'P' && h.gp <= 8 && G.proY > 1 && jq > 80 && chance(.45)) aw.push('Comeback player of the year');
    const lead = { QB: S.st.yds > 4850 && 'Led the league in passing', RB: S.st.yds > 1540 && 'Led the league in rushing', WR: S.st.yds > 1580 && 'Led the league in receiving', EDGE: S.st.sk >= 17 && 'Led the league in sacks', CB: S.st.int >= 8 && 'Led the league in interceptions', K: S.st.pts >= 146 && 'Led the league in scoring' }[pos];
    if (lead) aw.push(lead);
  }
  if (aw.includes('League MVP') && !aw.includes('All-Pro')) aw.push('All-Pro');
  if (aw.includes('All-Pro') && !aw.includes('All-Star')) aw.unshift('All-Star');
  if (won) { aw.push(TITLE + ' champion'); G.rings++; }
  if (won && S.mvp) aw.push(TITLE + ' MVP');
  aw.forEach(a => G.aw[a] = (G.aw[a] || 0) + 1);

  // yards towards the Hall
  let yd = started() || share > .6 ? 1.8 : reg ? 1 : .3;
  if (reg) yd += q >= 92.5 ? 4 : q >= 88.5 ? 2.8 : q >= 85 ? 1.9 : q >= 81.5 ? 1.1 : q >= 78 ? .4 : 0;
  const PT = { 'All-Star': 1.6, 'All-Pro': 5, 'League MVP': 9, 'Offensive player of the year': 5, 'Defensive player of the year': 6, 'Rookie of the year': 2.5, 'Comeback player of the year': 1.5 };
  aw.forEach(a => yd += PT[a] || (a.startsWith('Led') ? 2.2 : 0));
  if (won) yd += S.share >= .5 ? (pos === 'QB' ? 7 : 4.5) : 1.5;
  if (won && S.mvp) yd += 4;
  yd *= { K: .56, RB: 1.18, QB: .88 }[pos] || 1;

  // money
  const con = G.con, sal = con.aav, bonus = (won ? .18 : S.po.length ? .05 * S.po.length : 0) + (aw.includes('All-Pro') ? .25 : 0);
  const T = TEAMS[t];
  G.fame = Math.round(G.fame + Math.pow(Math.max(0, q - 60), 2) * T.mkt * share * P().fame * 95 + (won ? 220000 * P().fame * Math.max(.2, share) : 0) + (aw.includes('League MVP') ? 900000 : aw.includes('All-Pro') ? 160000 * P().fame : 0) + 1500);
  const ends = Math.pow(G.fame / 1e6, .85) * .95 * (.8 + T.mkt * .07);
  const gross = sal + bonus + ends, rate = (gross > 1 ? .345 : .27) + T.tax * (gross > .6 ? .95 : .6);
  const taxd = gross * rate, agent = (sal + bonus) * .03 + ends * .12, live = .045 + gross * .1 + (G.fl.kids || 0) * .04 + (G.fl.house ? .22 : 0);
  if (G.fund > 0) G.fund *= 1 + clamp(gauss(.072, .11), -.3, .32);
  const net = gross - taxd - agent - live; G.bank += net; G.earn += gross; con.paid += sal;
  const fin = [['Salary', sal], ['Bonuses', bonus], ['Endorsements', ends], ['Tax', -taxd], ['Agent', -agent], ['Living costs', -live], ['Saved', net]];

  const sharedDev = G.role === 'Practice squad' ? .3 : Math.max(.22, Math.min(1, S.load));
  const gr = grow(q, sharedDev);
  G.mil = clamp(G.mil + P().wear * S.load + (G.plan > 0 ? 3 : G.plan < 0 ? -6 : 0) - 1.6, 0, 100);
  G.leg += yd; G.tot = addStats(G.tot, S.st);
  const place = divTable(t).indexOf(t) + 1, lost = S.po.find(x => !x.won);
  let end = won ? `Won the ${TITLE}.` : !S.seed ? 'Missed the playoffs.' : lost && lost.r === TITLE ? `Lost the ${TITLE}.` : lost ? `Lost in the ${lost.r.toLowerCase()}.` : '';
  G.hist.push({ yr: G.yr, age: p.age, lvl: 'P', t, role: S.gp === 0 && G.role !== 'Practice squad' ? 'Injured' : G.role, gp: S.gp, starts: S.starts || 0, st: S.st, q, gr: S.gp >= 3 && share > .15 ? gradeOf(q) : null, ...gr, w, l,
    lg: S.res[t].map(r => r[1] > r[2] ? 1 : 0), place, seed: S.seed, po: S.po, end, aw, note: S.note, yd, pay: gross, net, fin, moment: S.moment || null, champ: S.champ, moved: S.team0 !== t ? S.team0 : null });
  if (S.out && S.hurt && S.hurt.sev === 2) { G.fl.rehab = S.hurt.n; for (const a of P().at) if (a[2] === 'P') { p.cap[a[0]] -= ri(1, 4); p.at[a[0]] = Math.min(p.at[a[0]], p.cap[a[0]]); } }
  if (won) { G.room = clamp(G.room + 5, 0, 100); G.coach = clamp(G.coach + 5, 0, 100); }
  G.coach = clamp(G.coach + (q > 84 ? 4 : q > 76 ? 1 : -2) * (share > .3 ? 1 : .3), 0, 100);
  settle();
  G.step = 'report';
}

/* ============================================================
   LINES THAT TURN UP MORE THAN ONCE, so they get a few versions
   ============================================================ */
const LINES = {
  hurt0: ['It only hurts when you run, stop, or are awake.', 'The physio pressed it and asked if that hurt. He pressed it again, to be sure.', 'You’ve been told it’s nothing. You’ve been told by someone who isn’t you.', 'It’s gone the colour of a Tuesday in Cleveland.'],
  hurt1: ['The scan’s clear, by which they mean it clearly shows an injury.', 'There’s a boot. It’s a big boot. Children have started waving at the boot.', 'The doctor drew you a picture of it. The picture has a lot of arrows.', 'You heard it before you felt it. So did Row F.'],
  thru: ['You strapped it up and got on with it. It’s made a noise ever since.', 'You played. You told everyone it was fine, in a voice you’d never used before.', 'There’s now more tape on you than there’s you.'],
  thru1: ['You played every week. You also had to be helped out of the car every week.', 'You got through it on stubbornness and soup. The physio won’t look at you.', 'You were brave, everyone says so. You can’t lift a kettle.'],
  sit: ['You came back a bit early and it held, mostly.', 'You did your exercises in front of the television. You did most of your exercises.', 'You were back in a fortnight, walking very carefully past the physio.'],
  full: ['It healed properly. The physio was so surprised that he took a photo.', 'You waited until it was right. The man who had your place sent you a card. It said “no rush”.', 'You did everything you were told. There’s a certificate.'],
  next: ['It went quiet, and then it went very quiet. The coach is looking along the bench, past you, and then back.', 'He came down on it wrong. Everybody’s looking at him, and then, one at a time, everybody’s looking at you.', 'They’ve brought the cart out. The coach has asked you if you know the plays. You’ve said yes to that before.'],
  nextK: ['The kicker’s pulled something kicking. The coach is trying to remember your name, and he’s close.', 'The kicker slipped in the car park. It’s you now. The coach has asked which foot.'],
  deadline: ['They want you on a plane tonight.', 'They need an answer before he’s finished this sentence.', 'He’s ringing from a cupboard. He says it’s the only quiet place in the building.'],
  bench: ['The coach says the team’s going in a different direction. The direction is a man called {x}.', 'The coach has asked you to “take a breath”. {x} will be playing while you take it.', 'Your name’s moved on the board. It’s below {x}’s now, and they’ve used a thinner pen.'],
  up: ['You’re a free agent. It sounds better than it is.', 'Your agent’s bought a second charger.', 'Everybody says it isn’t about the money. Everybody has brought the money up first.', 'You’ve been told to keep your phone on and your face still.'],
  upBig: ['Your phone’s been on charge since noon and it’s still not keeping up.', 'Somebody’s sent a jet. Somebody else has sent a cake shaped like the jet.', 'Your agent’s stopped saying hello. He just says numbers.'],
  cutBig: ['The equipment manager’s put your things in a bin bag. He’s very nice about it.', 'They thanked you for everything. Your pass had stopped working by the time you got to the door.', 'You found out from the radio, in the drive-through, with the window down.'],
  cutSmall: ['It was a two-minute meeting. One of the minutes was him looking for your file.', 'He asked you to bring your playbook. Nobody ever wants to borrow the playbook.', 'Somebody knocked at six in the morning. It’s never good news at six in the morning.'],
  extend: ['want it done now, before anyone else gets a look at you.', 'have asked to see you upstairs. There are biscuits. There’ve never been biscuits before.', 'say they see you as part of the furniture. They mean it kindly, and there’s a number attached.'],
  quiet: ['Your agent says it’s early. It’s August. He’s stopped using your first name.', 'Your agent’s number goes to a florist now. You’ve checked it twice.', 'You’ve rung your own phone to see if it works. It works.'],
};
const line = (k, x) => pickOf(LINES[k]).replace(/\{x\}/g, x || '');

/* ============================================================
   CONTRACTS
   ============================================================ */
const minPay = () => MINPAY[Math.min(7, G.proY)];
function market(o = ovr()) {
  const D = P(), v = interp([60, 65, 70, 75, 80, 85, 90, 95, 99].map((x, i) => [x, PAY[G.p.pos][i]]), o), old = Math.max(0, G.p.age - D.pk2 + (isK() ? 0 : 0));
  return Math.max(minPay(), v * Math.max(.3, 1 - .12 * old));
}
function term() { const a = G.p.age - (solo() ? 6 : 0); return a < 26 ? ri(4, 5) : a < 29 ? ri(3, 4) : a < 32 ? ri(2, 3) : ri(1, 2); }
function deal(t, mult, gp, yrs = term()) { const v = Math.max(minPay(), market() * mult); return { type: v <= minPay() * 1.05 ? 'min' : 'vet', yrs, left: yrs, aav: v, gtd: v * yrs * gp, paid: 0 }; }
function money(m) {
  const a = Math.abs(m), s = m < 0 ? '\u2212' : '';
  if (a >= 100) return s + '$' + Math.round(a) + 'm';
  if (a >= 1) return s + '$' + (a >= 10 ? a.toFixed(a % 1 < .05 || a % 1 > .95 ? 0 : 1) : a.toFixed(2).replace(/0$/, '')).replace(/\.0$/, '') + 'm';
  if (a >= .01) return s + '$' + Math.round(a * 1000) + 'k';
  return s + '$' + num(Math.round(a * 1e6 / 50) * 50);
}
const conText = c => c.type === 'ps' ? `Practice squad, ${money(c.aav)} a year` : c.yrs === 1 ? `1 year, ${money(c.aav)}${c.gtd > .05 ? ', ' + (c.gtd / c.aav > .97 ? 'all of it' : money(c.gtd)) + ' guaranteed' : ', nothing guaranteed'}`
  : `${c.yrs} years, ${money(c.aav * c.yrs)}, ${c.gtd > .05 ? money(c.gtd) + ' guaranteed' : 'nothing guaranteed'}`;
function offerOpt(t, con, verb) {
  const r = proRole(t, con), L = G.L, rec = G.fl.rec ? G.fl.rec[t] : null, tags = [];
  if (rec) tags.push(`${rec} last season`);
  tags.push(roleWords(r)); if (TEAMS[t].tax === 0) tags.push('no state tax');
  return { t: `${verb} the ${full(t)}`, sub: conText(con), sub2: tags.join(', ').replace(/^./, c => c.toUpperCase()), a: 'sign', team: t, con, badge: ['team', t] };
}
function freeAgency(title, text, stay) {
  const o = ovr(), age = G.p.age, D = P(), L = G.L, opts = [];
  const cur = G.team;
  let n = o < 70 ? 0 : o < 73 ? (chance(.5) ? 1 : 0) : o < 76 ? (chance(.5) ? 2 : 1) : 3;
  const old = age - D.pk2;
  if (old > 1 && o < 80) n--;
  if (old > 3 && o < 82) n--;
  n = Math.max(0, n);
  if (stay && G.coach >= 28 && o >= 69 && (o >= L.d[cur] - (old > 1 ? 2.5 : 6.5) || chance(old > 1 ? .08 : .2))) opts.push(offerOpt(cur, deal(cur, clamp(.93 + (G.coach - 50) * .003, .85, 1.05), .5), 'Stay with'));
  const others = TEAMS.map(t => t.id).filter(t => t !== cur), need = t => o - L.d[t], used = [];
  const take = (list, mult, gp) => { const t = list.find(t => !used.includes(t)); if (t == null) return; used.push(t); opts.push(offerOpt(t, deal(t, mult, gp), 'Join')); };
  if (n >= 1) take(shuffle(others.filter(t => L.s[t] < 50)).sort((a, b) => need(b) - need(a)).slice(0, 5), 1.13, .56);
  if (n >= 2) take(shuffle(others.filter(t => L.s[t] > 54 && need(t) > -7)).slice(0, 4), .86, .5);
  if (n >= 3) take(shuffle(others.filter(t => need(t) > 0)).slice(0, 6), .98, .52);
  if (o < 71 && G.proY < 4 && age < 27 && o >= 50) {
    const ps = { type: 'ps', yrs: 1, left: 1, aav: PSPAY, gtd: 0, paid: 0 }, line = t => ({ t: (t === cur ? 'Another year with the ' : 'Join the ') + full(t), sub: conText(ps), sub2: 'Practise all week, watch on Sunday', a: 'sign', team: t, con: { ...ps }, badge: ['team', t] });
    if (stay && !opts.some(x => x.team === cur)) opts.push(line(cur));
    if (opts.length < 3) { const t = shuffle(others.filter(t => !used.includes(t))).sort((a, b) => L.d[a] - L.d[b])[0]; opts.push(line(t)); }
  }
  if (opts.length && o < 69) opts.forEach(x => { if (x.con.type === 'min') { x.con.yrs = x.con.left = 1; x.con.gtd = 0; x.sub = conText(x.con); } });
  if (!opts.length) return { k: 'quiet', cat: 'Your agent', title: 'Nobody\u2019s ringing', text: line('quiet'), pick: null, opts: [
    { t: 'Retire', a: 'retire', sub: 'On your own terms, more or less' },
    { t: 'Keep training and wait by the phone', a: 'wait', sub: 'Somebody always gets hurt', p: [.42, .2, .06][Math.min(2, G.fl.waits || 0)] }] };
  if (canRetire()) opts.push({ t: 'Retire', sub: 'Walk away now', a: 'retire' });
  return { k: 'sign', cat: 'Your contract', title, text, opts, pick: null };
}
const canRetire = () => pro() && (G.proY >= 4 || G.p.age >= 30);
function contractCard() {
  const C = G.con, o = ovr(), v = market(), h = lastSeason(), city = TEAMS[G.team].city;
  if (G.proY === 0) return null;
  if (C.left <= 0) {
    const good = h.q >= 83 && o >= 81 && h.gp >= 9;
    if (good && !isK() && (G.fl.tags || 0) < 2 && chance(.4)) {
      const aav = interp([60, 65, 70, 75, 80, 85, 90, 95, 99].map((x, i) => [x, PAY[G.p.pos][i]]), 91);
      return { k: 'tag', cat: 'Your contract', title: 'They\u2019ve put the franchise tag on you', text: `It means you can\u2019t leave. It\u2019s one year for ${money(aav)}, fully guaranteed, and you don\u2019t get a vote. Your agent calls it a compliment.`, aav, pick: null, opts: [
        { t: 'Sign it and play', a: 'sign', sub: `1 year, ${money(aav)}, all of it guaranteed`, chips: [['good', 'Coach']] },
        { t: 'Hold out for a proper deal', a: 'hold', p: .48, sub: 'Get years, or miss games', chips: [['flat', 'Could go either way'], ['bad', 'Coach']] },
        { t: 'Ask to be traded', a: 'trade', p: .5, sub: 'Someone else might pay you', chips: [['flat', 'Could go either way'], ['bad', 'Team']] }] };
    }
    return freeAgency('Your contract\u2019s up', line(o >= 80 ? 'upBig' : 'up'), true);
  }
  // on the books but too dear
  if (C.type === 'vet' && G.proY > 1 && C.aav > v * 1.45 && chance(clamp((C.aav / v - 1.3) * .62, 0, .92))) {
    const keep = Math.max(0, C.gtd - C.paid);
    if (chance(.5)) return { k: 'cut', cat: 'Your contract', keep, title: 'You\u2019ve been cut', text: `${line('cutBig')}${keep > .05 ? ` You keep the ${money(keep)} they guaranteed you.` : ' None of what was left was guaranteed.'}`, ...faOnly(), pick: null };
    const less = Math.max(minPay(), v * 1.08);
    return { k: 'paycut', cat: 'Your contract', keep, less, title: 'They\u2019d like you to cost less', text: `You\u2019re down for ${money(C.aav)} this year. ${city} have done some sums and have a different number in mind.`, pick: null, opts: [
      { t: 'Take the pay cut', a: 'take', sub: `Down to ${money(less)} a year`, chips: [['good', 'Coach'], ['good', 'Team']] },
      { t: 'Refuse', a: 'refuse', p: .42, sub: keep > .05 ? `If they cut you, you keep ${money(keep)}` : 'If they cut you, you keep nothing', chips: [['flat', 'Could go either way']] }] };
  }
  if (C.type !== 'ps' && C.type !== 'tag' && !started() && !(G.pick && G.pick <= 64 && G.proY < 3) && o < G.L.d[G.team] - 5 && chance(C.type === 'vet' ? .6 : G.proY < 2 ? .3 : .5))
    return { k: 'cut', cat: 'Your contract', keep: Math.max(0, C.gtd - C.paid), title: 'You\u2019ve been cut', text: line('cutSmall'), ...faOnly(), pick: null };
  // good news: an early extension
  const early = (C.type === 'rookie' && G.proY === 3) || (C.type === 'udfa' && G.proY >= 2) || (C.type === 'vet' && C.left === 1);
  if (early && h.q >= 78 && o >= 77 && G.coach >= 35 && chance(.72)) {
    const con = deal(G.team, .88, .56);
    return { k: 'extend', cat: 'Your contract', con, title: 'An early extension', text: `${city} ${line('extend')} You\u2019ve ${C.left} year${C.left > 1 ? 's' : ''} left at ${money(C.aav)}.`, pick: null, opts: [
      { t: 'Sign it', a: 'sign', sub: conText(con), chips: [['good', 'Family'], ['good', 'Coach']] },
      { t: 'Play out your deal and bet on yourself', a: 'bet', sub: 'More next year, if your knees agree', chips: [['good', 'Form']] },
      { t: 'Hold out for more', a: 'hold', p: .45, sub: `They might go to ${money(con.aav * 1.2)} a year`, chips: [['flat', 'Could go either way'], ['bad', 'Coach']] }] };
  }
  return null;
}
const faOnly = () => { const c = freeAgency('', '', false); return { opts: c.opts, quiet: c.k === 'quiet' ? c : null }; };

/* ---------- each summer ---------- */
function proSummer() {
  const S = G.S, f = G.fl; G.step = 'summer'; G.cards = [];
  if (G.proY > 0 && G.L) {
    f.rec = S.w.map((w, i) => `${w}\u2013${S.l[i]}`);
    // the coach pays for a bad year
    const w = S.w[G.team];
    if (chance(w <= 4 ? .5 : w <= 6 ? .24 : w >= 11 ? .015 : .06)) {
      const old = G.L.co[G.team]; G.L.co[G.team] = pickOf(NAMES.first) + ' ' + pickOf(NAMES.last);
      G.news.push(`${old} has been sacked. ${G.L.co[G.team]} is the new head coach.`); G.coach = clamp(50 + (G.coach - 50) * .2 + gauss(0, 4), 35, 65); f.newCoach = G.yr;
    }
    ageLeague();
    G.con.left--;
    if (G.con.type === 'rookie' && G.proY === 3 && G.pick <= 32 && lastSeason().q > 74) { G.con.left++; G.con.yrs++; G.con.aav = Math.max(G.con.aav, market() * .72); G.con.gtd += G.con.aav; G.news.push(`The team has used its option to keep you for a fifth year, at ${money(G.con.aav)}. Nobody asked you.`); }
  }
  const c = contractCard(); if (c) G.cards.push(c.quiet || c);
  if (c && c.quiet) { G.news.push('You\u2019ve been cut.'); G.bank += c.keep * .6; }
  if (f.rehab) { G.cards.push(rehabCard(f.rehab)); }
  else if (canRetire() && !G.cards.some(c => c.opts && c.opts.some(o => o.a === 'retire')) && f.asked !== G.yr - 1 && (G.p.age >= P().pk2 + 3 || G.mil > 72)) { f.asked = G.yr; G.cards.push({ k: 'ev', id: 'onemore', pick: null }); }
  G.cards.push(...draw('pro', G.cards.length > 1 ? 1 : 2));
  delete S?.sched;
}
function rehabCard(n) {
  const c = clamp(G.con ? G.con.aav * .02 : .05, .04, .4);
  return { k: 'rehab', cat: 'Injury', cost: c, title: `Coming back from ${n}`, text: 'The physio has drawn a graph. It goes up, very slowly, and then off the edge of the paper.', pick: null, opts: [
    { t: 'The team\u2019s surgeon', a: 'team', sub: 'Miss about four games' },
    { t: 'Your own specialist', a: 'own', sub: 'Miss a game or two', chips: [['bad', `${money(c)}`]] },
    { t: 'Be ready for week one', a: 'rush', sub: 'Miss nothing, lose a step', chips: [['bad', 'Athleticism'], ['bad', 'More wear'], ['bad', 'Injury risk']] }] };
}
/* from the agent button */
function askTrade() {
  if (G.fl.askYr === G.yr) return; G.fl.askYr = G.yr;
  if (!chance(clamp(.3 + (ovr() - 72) * .03, .15, .8))) { G.coach = clamp(G.coach - 8, 0, 100); G.room = clamp(G.room - 4, 0, 100); return 'They said no. They said it in the newspaper, too.'; }
  const o = ovr(), used = [G.team], opts = [{ t: `Stay with the ${full(G.team)}`, sub: 'Forget you asked', a: 'stay', badge: ['team', G.team] }];
  for (const t of shuffle(TEAMS.map(t => t.id).filter(t => t !== G.team && o - G.L.d[t] > -5)).sort((a, b) => G.L.s[b] - G.L.s[a]).filter((_, i) => i % 4 === 0).slice(0, 3)) {
    const con = { ...G.con }; opts.push({ ...offerOpt(t, con, 'Go to'), sub: `Same contract, ${con.left} year${con.left > 1 ? 's' : ''} left at ${money(con.aav)}` });
  }
  if (opts.length < 2) return 'Your agent rang round. It was a short list and a shorter afternoon.';
  G.cards = G.cards.filter(c => c.k === 'ev' || c.k === 'rehab'); G.cards.unshift({ k: 'trade', cat: 'Your agent', title: 'Some teams are interested', text: 'Your agent has a list. He\u2019s read it out twice because he\u2019s proud of it.', opts, pick: null });
  return null;
}

/* ============================================================
   APPLYING CHOICES
   ============================================================ */
function fx(e) {
  if (!e) return;
  for (const k in e) {
    const v = e[k];
    switch (k) {
      case 'coach': case 'room': case 'fam': G[k] = clamp(G[k] + v, 0, 100); break;
      case 'fame': G.fame = Math.round(G.fame * (1 + (v - 1) * (G.fame > 2e6 ? .35 : G.fame > 3e5 ? .65 : 1))); break;
      case 'c': G.bank -= v; if (v < 0) G.earn -= v; break;
      case 'mil': G.mil = clamp(G.mil + v, 0, 100); break;
      case 'form': if (G.step === 'mid' || G.step === 'final') G.S.form2 += v; else G.form += v; break;
      case 'phys': addType('P', v); break;
      case 'skill': addType('S', v); break;
      case 'mind': addType('M', v); break;
      case 'at': for (const a in v) addAt(a, v[a]); break;
      case 'inj': G.inj *= v; break;
      case 'miss': if (G.step === 'mid') G.S.sit += v; else G.miss += v; break;
      case 'stock': G.stock += v; break;
      case 'rival': if (G.L) G.L.d[G.team] += v; break;
      case 'flag': for (const f in v) G.fl[f] = v[f] === 'yr' ? G.yr : v[f]; break;
      case 'num': G.p.num = newNumber(); break;
      case 'kid': G.fl.kids = (G.fl.kids || 0) + 1; G.fl['kid' + G.fl.kids] = G.yr; break;
      case 'due': G.due.push([v[0], G.yr + v[1]]); break;
      case 'invest': { const m = Math.max(0, G.bank * v); G.bank -= m; G.fund += m; break; }
      case 'fund': { const m = G.fund * v; G.fund -= m; G.bank += m; break; }
      case 'fundx': G.fund *= v; break;
      case 'retire': G.fl.quit = v; break;
    }
  }
}
/* numbers each position is allowed to wear */
const NUMS = { QB: [[1, 19]], RB: [[20, 49]], WR: [[10, 19], [80, 89]], EDGE: [[50, 59], [90, 99]], CB: [[20, 39]], K: [[1, 19]] };
function newNumber() { let n; do { const [a, b] = pickOf(NUMS[G.p.pos]); n = ri(a, b); } while (n === G.p.num); return n; }
const oddsOf = o => typeof o.p === 'function' ? o.p() : o.p;
function resolve(card) {
  const f = G.fl;
  if (card.k === 'ev') {
    // words first: some choices change the names they mention
    const E = CARD[card.id], o = E.o[card.pick], news = { t: say(E.t), c: say(o.t), r: '' };
    const y = o.p != null && chance(clamp(oddsOf(o), .03, .97));
    news.r = say(o.p == null ? o.r : y ? o.yr : o.nr);
    fx(o.fx); if (o.p != null) fx(y ? o.y : o.n);
    G.news.push(news);
    if (!E.rep) G.used.push(card.id);
    return;
  }
  if (card.k === 'final') return settleFinal(card);
  const o = card.opts[card.pick], log = r => r && G.news.push({ t: card.title, c: o.t, r });
  const sign = (t, con) => { if (t !== G.team) arrive(t); G.con = { ...con, paid: con.paid || 0 }; };
  switch (card.k) {
    case 'move':
      if (o.a === 'col') { const first = !G.col; G.col = o.c; if (!first) { G.coach = 50; G.room = 46; } }
      if (o.a === 'join') { G.team = o.team; G.con = o.con; G.coach = 50; G.room = 48; }
      if (o.a === 'declare') return 'declare';
      break;
    case 'sign': case 'cut':
      if (card.k === 'cut') G.bank += card.keep * .6;
      if (o.a === 'retire') { f.quit = card.k === 'cut' ? 'cut' : 'chose'; break; }
      sign(o.team, o.con); break;
    case 'trade': if (o.a === 'sign') { const c = G.con; arrive(o.team); G.con = c; } break;
    case 'quiet':
      if (o.a === 'retire') { f.quit = 'quiet'; break; }
      f.waits = (f.waits || 0) + 1;
      if (chance(o.p)) { const t = pickOf(TEAMS.filter(t => t.id !== G.team)).id; sign(t, { type: 'min', yrs: 1, left: 1, aav: minPay() * .5, gtd: 0 }); G.miss = 9; log(`The ${full(t)} rang in October. They were short of bodies and you had one.`); }
      else { f.quit = 'quiet'; } break;
    case 'tag': {
      const tagCon = { type: 'tag', yrs: 1, left: 1, aav: card.aav, gtd: card.aav, paid: 0 }; f.tags = (f.tags || 0) + 1;
      if (o.a === 'sign') { G.con = tagCon; G.coach = clamp(G.coach + 4, 0, 100); log('You signed it. One year, enormous money, and the same conversation again next March.'); }
      if (o.a === 'hold') { if (chance(o.p)) { G.con = deal(G.team, 1.12, .62); G.coach = clamp(G.coach - 3, 0, 100); log(`They blinked in August. ${conText(G.con)}.`); } else { G.con = tagCon; G.miss += 2; G.coach = clamp(G.coach - 9, 0, 100); log('Nobody blinked. You signed the tag on a Wednesday and missed two games getting fit.'); } }
      if (o.a === 'trade') { if (chance(o.p)) { const t = pickOf(TEAMS.map(t => t.id).filter(t => t !== G.team && ovr() - G.L.d[t] > 0)) ?? G.team; const con = deal(t, 1.06, .58); if (t !== G.team) arrive(t); G.con = con; log(`The ${full(t)} gave up two first-round picks for you. ${conText(con)}.`); } else { G.con = tagCon; G.room = clamp(G.room - 6, 0, 100); log('They said no and printed your name on the season ticket.'); } }
      break;
    }
    case 'extend':
      if (o.a === 'sign') { G.con = card.con; G.fam = clamp(G.fam + 4, 0, 100); G.coach = clamp(G.coach + 4, 0, 100); log('Your mum has asked you to read out the number again, slowly, on speakerphone.'); }
      if (o.a === 'bet') { G.form += 1.5; }
      if (o.a === 'hold') { if (chance(o.p)) { const c = card.con; c.gtd *= 1.2; c.aav *= 1.2; G.con = c; log(`They found some more. ${conText(c)}.`); } else { G.coach = clamp(G.coach - 10, 0, 100); G.miss += 1; log('They withdrew the offer. You reported late, on your old money, to a very quiet car park.'); } }
      break;
    case 'paycut':
      if (o.a === 'take') { G.con.aav = card.less; G.con.gtd = Math.max(G.con.gtd, G.con.paid + card.less * .7); G.coach = clamp(G.coach + 7, 0, 100); G.room = clamp(G.room + 6, 0, 100); log('They bought a left tackle with the difference. He\u2019s sent you a fruit basket.'); }
      else if (chance(o.p)) log('They thought about it over a weekend and paid you in full. Nobody\u2019s mentioned it since, constantly.');
      else { G.bank += card.keep * .6; log('They cut you on the Tuesday.'); return 'refa'; }
      break;
    case 'rehab':
      delete f.rehab;
      if (o.a === 'team') G.miss += 4; if (o.a === 'own') { G.miss += ri(1, 2); G.bank -= card.cost; }
      if (o.a === 'rush') { addType('P', -4); G.mil += 7; G.inj *= 1.4; } else addType('P', -1.5);
      log({ team: 'It took as long as it took. You can predict rain now.', own: 'She\u2019s the best in the world. She has a skeleton in the waiting room and it has better posture than you.', rush: 'You were there for week one. Most of you was.' }[o.a]);
      break;
    case 'ir': case 'next': case 'bench': {
      fx(o.fx); if (o.f2) G.S.form2 += o.f2;
      if (card.k === 'next') { G.role = G.role === 'Practice squad' && !solo() ? 'Rotation' : 'Starter'; G.S.took = 1; if (G.con.type === 'ps') G.con = { type: 'min', yrs: 1, left: 1, aav: minPay() * .7, gtd: 0, paid: 0 }; log(o.r); }
      else if (card.k === 'bench') { const y = chance(o.p); G.role = y ? 'Starter' : solo() ? 'Backup' : 'Rotation'; if (y) G.S.form2 += 1.5; G.S.sit += y ? 2 : 0; log(y ? o.yr : o.nr); }
      else log(o.r);
      break;
    }
    case 'hurt': {
      const h = G.S.hurt;
      if (o.a === 'thru') { G.S.form2 -= h.sev ? 7 : 3.5; G.mil += h.sev ? 8 : 4; G.coach = clamp(G.coach + 4, 0, 100); log(line(h.sev ? 'thru1' : 'thru')); }
      if (o.a === 'sit') { G.S.sit += Math.max(1, Math.ceil(h.g / 2)); G.mil += 1.5; G.S.form2 -= 1; log(line('sit')); }
      if (o.a === 'full') { G.S.sit += h.g + (h.sev ? 1 : 0); G.coach = clamp(G.coach - 3, 0, 100); log(line('full')); }
      break;
    }
    case 'deadline': {
      const go = o.a === 'go' || (o.a === 'toss' && chance(.5));
      if (o.a === 'stay') { fx(o.fx); log(o.r); break; }
      if (go) { const c = G.con, t = card.team; arrive(t); G.con = c; G.fl.traded = 1; G.role = 'Starter'; G.S.form2 += 1; G.S.note.push(`Traded to the ${full(t)} at the deadline.`); log(`You learned the playbook on the plane. The man in the next seat now knows it too.`); }
      else log('Four o\u2019clock came and went. You found out you were staying from the bus driver.');
      break;
    }
  }
}
function arrive(t) {
  G.team = t; G.coach = 50; G.room = 47; G.fl.newTeam = G.yr;
  if (G.fl.partner && !G.fl.married) G.due.push(['distance', G.yr + 1]);
}

/* ============================================================
   THE BIG BUTTON: move the career on one step
   ============================================================ */
const ready = () => G.cards.every(c => c.pick != null);
/* Contracts, transfers and anything that ends a career wait for the big button, so they can be changed.
   Everything else plays out the moment it's chosen. */
const WAITS = ['move', 'sign', 'cut', 'trade', 'quiet', 'tag', 'extend', 'paycut', 'final'];
const retires = o => !!(o.fx && o.fx.retire);
const waits = c => c.k === 'ev' ? CARD[c.id].o.some(retires) : WAITS.includes(c.k);
/* does this choice end things here? 'retire', 'declare' or '' */
const endsIt = c => c.pick == null || c.done ? '' : c.k === 'ev' ? (retires(CARD[c.id].o[c.pick]) ? 'retire' : '') : c.opts && ['retire', 'declare'].includes(c.opts[c.pick].a) ? c.opts[c.pick].a : '';
/* play out every answered card up to number n, in order, and keep what happened on the card */
function playOut(n) {
  for (const c of G.cards.slice(0, n + 1)) {
    if (c.pick == null || c.done) continue;
    const at = G.news.length, v = view(c); c.told = [v.title, v.opts[c.pick].t]; c.out = resolve(c) || ''; c.done = 1;
    c.said = G.news.splice(at).map(x => typeof x === 'string' ? x : x.r).filter(Boolean).join(' ');
  }
}
function advance() {
  if (!['report', 'creport', 'draft'].includes(G.step) && !ready()) return;
  const S0 = G.step;
  G.news = [];
  const out = ['offer', 'college', 'combine', 'udfa', 'summer', 'mid', 'final'].includes(S0) ? G.cards.map(c => c.done ? c.out : resolve(c)) : [];
  if (G.fl.quit) return retire(G.fl.quit);
  switch (S0) {
    case 'offer': collegeSummer(); break;
    case 'college':
      if (out.includes('declare')) { G.step = 'combine'; G.cards = [{ k: 'ev', id: isK() ? 'combineK' : 'combine', pick: null }]; break; }
      collegeSeason(); G.step = 'creport'; break;
    case 'creport': G.colY++; G.p.age++; G.yr++; collegeSummer(); break;
    case 'combine': runDraft(); break;
    case 'draft': if (G.team == null) { G.cards = [udfaCard()]; G.step = 'udfa'; } else proSummer(); break;
    case 'udfa': G.leg += .5; proSummer(); break;
    case 'summer':
      if (out.includes('refa')) { const kept = G.news.slice(); G.cards = [freeAgency('You\u2019re a free agent', 'It happened on a Tuesday. It\u2019s always a Tuesday.', false)]; G.news = kept; break; }
      startSeason(); break;
    case 'mid': secondHalf(); break;
    case 'final': endSeason(); break;
    case 'report': G.proY++; G.p.age++; G.yr++; G.fl.traded = 0; proSummer(); break;
  }
}

/* ============================================================
   THE END
   ============================================================ */
function retire(why) {
  G.step = 'hall'; G.cards = []; G.fl.why = why;
  const L = G.leg, k = isK();
  let first = L >= 100, p = first ? 1 : L >= 85 ? .92 : L >= 72 ? .55 : L >= 60 ? .16 : 0, ballot = 0;
  if (k && !first) p *= .6;
  const inn = chance(p);
  if (inn) ballot = first ? 1 : L >= 85 ? ri(1, 4) : ri(3, 14);
  G.hall = { in: inn, ballot, vote: inn ? Math.round(clamp(80 + (L - 80) * .5 + gauss(0, 3), 80, 99)) : Math.round(clamp(L * .95 - 6 + gauss(0, 4), 0, 78)), yr: G.yr + 4 + (ballot || 1) };
  if (G.fund > 0) { G.fl.fundEnd = G.fund; }
}
function proSeasons() { return G.hist.filter(h => h.lvl === 'P'); }
function mainTeam() { const c = {}; let best = G.team; proSeasons().forEach(h => { c[h.t] = (c[h.t] || 0) + 1; if (best == null || c[h.t] > (c[best] || 0)) best = h.t; }); return best; }

/* ============================================================
   DEALING CARDS
   ============================================================ */
function draw(ph, n) {
  const out = [], cats = new Set(), ok = c => !c.if || c.if();
  G.due = G.due.filter(([id, y]) => {
    const c = CARD[id]; if (!c || y > G.yr || out.length >= n || (c.ph || 'pro') !== ph) return true;
    if (!ok(c)) return y > G.yr - 2; out.push(id); cats.add(c.cat); return false;
  });
  while (out.length < n) {
    let pool = CARDS.filter(c => c.ph === ph && !c.held && !out.includes(c.id) && !cats.has(c.cat) && !G.used.includes(c.id) && ok(c));
    if (!pool.length) pool = CARDS.filter(c => c.ph === ph && !c.held && !out.includes(c.id) && !G.used.includes(c.id) && ok(c));
    if (!pool.length) { if (!CARDS.some(c => c.ph === ph && !c.held && !out.includes(c.id) && ok(c))) break; G.used = G.used.filter(id => CARD[id].once || CARD[id].ph !== ph); if (!CARDS.some(c => c.ph === ph && !c.held && !out.includes(c.id) && !G.used.includes(c.id) && ok(c))) break; continue; }
    let r = rnd() * pool.reduce((s, c) => s + (c.w || 3), 0), c = pool[0];
    for (const x of pool) if ((r -= x.w || 3) <= 0) { c = x; break; }
    out.push(c.id); cats.add(c.cat);
  }
  return out.map(id => ({ k: 'ev', id, pick: null }));
}
/* fill in the names */
function say(s) {
  if (!s) return '';
  const f = G.fl, T = G.team != null ? TEAMS[G.team] : null, C = G.col ? COLLEGES[G.col.id] : null, kid = f.kids ? G.nm.kids[f.kids - 1] : G.nm.kids[0];
  const w = { pn: G.nm.partner, job: G.nm.job, kid, nkid: G.nm.kids[f.kids || 0] || 'Pat', dog: G.nm.dog, city: T ? T.at : C ? C.name : '', team: T ? T.name : C ? C.nick : '', coach: G.L && T ? G.L.co[G.team] : G.nm.coach, mate: G.nm.mate, heir: G.nm.heir, masc: C ? C.masc : '', num: G.p.num, qb: G.p.pos === 'QB' ? 'punter' : 'quarterback', last: G.p.name.trim().split(/\s+/).pop(), first: G.p.name.trim().split(/\s+/)[0] };
  return s.replace(/\{(\w+)\}/g, (m, k) => w[k] ?? m);
}
/* what the player is told before choosing */
const CHIP = { coach: 'Coach', room: 'Team', fam: 'Family', fame: 'Following', form: 'Form', phys: 'Athleticism', skill: 'Technique', mind: 'Football brain', stock: 'Draft stock' };
function chipsOf(o) {
  if (o.chips) return o.chips;
  const out = [], add = e => {
    for (const k in e || {}) {
      const v = e[k];
      if (k === 'c') out.push(v > 0 ? ['bad', '\u2212' + money(v)] : ['good', '+' + money(-v)]);
      else if (k === 'fame') out.push([v >= 1 ? 'good' : 'bad', 'Following']);
      else if (CHIP[k]) out.push([v > 0 ? 'good' : 'bad', CHIP[k]]);
      else if (k === 'mil') out.push(v > 0 ? ['bad', 'More wear'] : ['good', 'Less wear']);
      else if (k === 'inj') out.push([v > 1 ? 'bad' : 'good', 'Injury risk']);
      else if (k === 'miss') out.push(['bad', `Miss ${v} game${v > 1 ? 's' : ''}`]);
      else if (k === 'at') for (const a in v) { const A = P().at.find(x => x[0] === a); if (A) out.push([v[a] > 0 ? 'good' : 'bad', A[1]]); }
      else if (k === 'invest') out.push(['flat', `Puts ${money(G.bank * v)} away`]);
      else if (k === 'fund') out.push(['flat', 'Cashes it in']);
      else if (k === 'retire') out.push(['bad', 'Ends your career']);
    }
  };
  add(o.fx);
  if (o.p != null) { const p = oddsOf(o); out.push(['flat', p >= .66 ? 'Likely to work' : p <= .34 ? 'A long shot' : 'Could go either way']); }
  return out;
}
/* one shape for the screen, whatever kind of card it is */
function view(card) {
  if (card.k === 'ev') { const E = CARD[card.id]; return { cat: E.cat, title: say(E.t), text: say(typeof E.x === 'function' ? E.x() : E.x), opts: E.o.map(o => ({ t: say(o.t), sub: '', chips: chipsOf(o) })) }; }
  if (card.k === 'final') { const F = FINALS[G.p.pos][card.i]; return { cat: TITLE, title: F.t, text: F.x, scene: F, opts: F.o.map(o => { const a = P().at.find(x => x[0] === o.k); return { t: o.t, sub: `${a[1]} ${Math.round(G.p.at[o.k])}`, chips: [] }; }) }; }
  return { cat: card.cat, title: card.title, text: card.text, opts: card.opts.map(o => ({ t: o.t, sub: o.sub || '', sub2: o.sub2 || '', badge: o.badge, chips: chipsOf(o) })) };
}

/* a career saved before the teams were real. They're in the same places in the lists, so only the words that were already written down need changing */
function renamed(s) {
  const to = {};
  OLD.colleges.split('|').forEach((c, i) => { to[c] = COLLEGES[i].name; });
  OLD.teams.split('|').forEach((x, i) => { const [c, n] = x.split('/'); to[c] = TEAMS[i].city; to[`${c} ${n}`] = full(i); });
  const re = new RegExp(Object.keys(to).sort((a, b) => b.length - a.length).join('|'), 'g');
  const fix = x => { if (typeof x === 'string') return x.replace(re, m => to[m]).replace('playing in New York', 'playing in London'); if (x && typeof x === 'object') for (const k in x) x[k] = fix(x[k]); return x; };
  fix(s.cards); fix(s.news); for (const h of s.hist || []) fix(h.note); if (s.S) fix(s.S.note);
  s.v = 2; return s;
}
