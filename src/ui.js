/* ============================================================
   SCREENS
   Every screen is a function that returns HTML. render() picks one.
   ============================================================ */

const app = document.getElementById('app');
const qs = (s, r = document) => r.querySelector(s);
const SAVE = 'fourth-forever-save', PAST = 'fourth-forever-past';
const UI = { screen: 'start', f: null, told: false, ask: null, toast: 0, at: null, open: {} };
const store = {
  get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* private browsing: play on without a save */ } },
  del(k) { try { localStorage.removeItem(k); } catch { /* nothing saved */ } },
};
const calm = () => matchMedia('(prefers-reduced-motion:reduce)').matches, wide = () => matchMedia('(min-width:940px)').matches;
const nth = n => n + (n % 100 > 10 && n % 100 < 14 ? 'th' : ['th', 'st', 'nd', 'rd'][n % 10] || 'th');
const count = n => n >= 1e6 ? (n / 1e6).toFixed(n >= 1e7 ? 0 : 1) + 'm' : n >= 1e4 ? Math.round(n / 1e3) + 'k' : num(n);
const brief = v => '$' + (v >= 9.95 ? Math.round(v) + 'm' : v >= .9995 ? v.toFixed(1).replace('.0', '') + 'm' : v >= .001 ? Math.round(v * 1000) + 'k' : Math.round(v * 1e6));
const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;
const lastName = n => (n.trim().split(/\s+/).pop() || n);
const stop = s => /[.!?]”?$/.test(s) ? s : s + '.';

/* ---------- colours follow the team ---------- */
const NEUTRAL = { c1: '#15325c', c2: '#ffd21f' };
function side(h) { return h ? (h.lvl === 'P' ? TEAMS[h.t] : COLLEGES[h.t]) : G.lvl === 'P' && G.team != null ? TEAMS[G.team] : G.col ? COLLEGES[G.col.id] : NEUTRAL; }
function paint(t) {
  const st = document.documentElement.style, o = on(t.c1);
  const m = getComputedStyle(document.body).backgroundColor.match(/\d+/g) || [255, 255, 255], bg = '#' + m.slice(0, 3).map(v => (+v).toString(16).padStart(2, '0')).join('');
  const clash = contrast(t.c1, bg) < 1.75; st.setProperty('--bar', !clash ? t.c1 : contrast(t.c2, bg) >= 1.9 ? t.c2 : on(bg)); st.setProperty('--ring', clash ? second(t.c1, t.c2) : 'transparent');
  st.setProperty('--c1', t.c1); st.setProperty('--on1', o); st.setProperty('--c2', second(t.c1, t.c2));
}

/* ---------- three shapes used everywhere: a line of numbers, a row that opens, and something that happened ---------- */
const stats = (l, cls = '') => `<dl class="stats ${cls}">${l.map(([k, v, hot]) => `<div${hot ? ' class="hot"' : ''}><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>`;
const row = (id, label, value, body) => `<details class="row" data-row="${id}"${UI.open[id] ?? (id === 'ratings' && wide()) ? ' open' : ''}><summary><span>${label}</span><b>${value}</b></summary><div class="in">${body}</div></details>`;
const said = (title, choice, result, i) => `<section class="said"${i == null ? '' : ` data-card="${i}" tabindex="-1"`}>${title ? `<h3>${esc(title)}</h3>` : ''}<p>${choice ? `<b>${esc(stop(choice))}</b> ` : ''}${esc(result)}</p></section>`;
const ticks = (l, cls = '') => `<ol class="wl ${cls}" style="--n:${l.length}" role="img" aria-label="Won ${l.filter(Boolean).length}, lost ${l.filter(x => !x).length}">${l.map((x, i) => `<li${x ? '' : ' class="l"'} style="--i:${i}"></li>`).join('')}</ol>`;

/* ============================================================
   START
   ============================================================ */
const blankForm = () => ({ name: RANDOM_PLAYERS[Math.floor(Math.random() * RANDOM_PLAYERS.length)], num: 12, pos: 'QB', skin: Math.floor(Math.random() * 5) });
const HERO = ['#C1272D', '#ffffff'];
const heroArt = () => tunnel(HERO[0], HERO[1], UI.f.num || '', lastName(UI.f.name || ''), SKINS[UI.f.skin], 170);
function startScreen() {
  const f = UI.f || (UI.f = blankForm()), save = store.get(SAVE), past = store.get(PAST) || [];
  const live = save && save.p, done = live && save.step === 'hall';
  return `<div class="start"><div class="stage"><div id="hero">${heroArt()}</div><h1>Fourth &amp; Forever</h1></div>
  <main class="form"><div class="wrap">
  ${live ? `<section class="resume"><p>${done ? `${esc(save.p.name)} has retired. The letter’s still on the side.` : `${esc(save.p.name)} is ${save.p.age} and waiting for you.`}</p><button class="btn" data-do="resume">${done ? 'See how it ended' : 'Carry on'}</button></section>` : ''}
  <p class="lead">One football career, from signing day to the Hall of Fame vote.</p>
  <form id="new" autocomplete="off">
    <div class="row2"><label class="fld"><span>Name</span><input id="f-name" name="name" maxlength="24" value="${esc(f.name)}" required></label>
    <label class="fld"><span>Number</span><input id="f-num" name="num" type="number" inputmode="numeric" min="1" max="99" value="${esc(f.num)}" required></label></div>
    <fieldset class="group"><legend>Position</legend><div class="tiles">${POSKEYS.map(k => `<label class="tile"><input type="radio" name="pos" value="${k}" ${f.pos === k ? 'checked' : ''}>${POS[k].name}</label>`).join('')}</div><p class="blurb" id="blurb">${POS[f.pos].blurb}</p></fieldset>
    <fieldset class="group"><legend>Skin tone</legend><div class="skins">${SKINS.map((c, i) => `<label class="skin" style="background:${c}"><input type="radio" name="skin" value="${i}" aria-label="Tone ${i + 1} of 5" ${f.skin === i ? 'checked' : ''}></label>`).join('')}</div></fieldset>
  </form>
  ${past.length ? `<section class="past"><h2>Past careers</h2><ul>${past.slice(0, 6).map(c => `<li><span><b>${esc(c.name)}</b><small>${POS[c.pos].name}, ${plural(c.yrs, 'season')}${c.rings ? `, ${plural(c.rings, 'title')}` : ''}</small></span><span>${c.in ? 'Hall of Fame' : plural(Math.round(c.leg), 'yard')}</span></li>`).join('')}</ul></section>` : ''}
  <details class="row"><summary><span>New to football?</span></summary><div class="in"><dl class="words">${WORDS.map(w => `<div><dt>${w[0]}</dt><dd>${w[1]}</dd></div>`).join('')}</dl></div></details>
  ${logoRow()}
  <p class="fine">The teams and colleges are real. Everything else is made up: the players, the coaches, the trophies and the tuba. It’s got nothing to do with the league, the clubs or the schools.</p><p class="fine" id="offline"${offline ? '' : ' hidden'}>There’s a copy on this device, so it works without a connection.</p>${shareTag}
  </div><div class="go"><div class="wrap"><button class="btn${live && !done ? ' quiet' : ''}" type="submit" form="new" id="begin">${live && !done ? 'Start a new career' : 'Start your career'}</button></div></div></main></div>`;
}
const WORDS = [['Practice squad', 'You train all week with the team and watch the game in a tracksuit.'], ['Guaranteed money', 'What you keep if they cut you. The rest of a contract is a nice idea.'],
  ['Franchise tag', 'Your contract’s up, but the team can keep you for one more year at a very high price. You don’t get a say.'], ['Playoffs', 'Seven teams from each half of the league. Lose once and you go home.'],
  ['All-Pro', 'The best few players in the league that year. An All-Star is a level below.'], ['Edge rusher', 'He starts on the end of the line and runs at the quarterback.'], ['Wear', 'How battered you are. It brings on injuries and makes you age faster.'],
  ['Your drive', 'The green field is your whole career. Good seasons move you up it, and the far end zone is the Hall of Fame.']];
/* on claude.ai this button opens the share menu; anywhere else it sends the link */
const shareTag = window.claude ? '<claude-share hidden><button class="link" type="button">Share the game</button></claude-share>' : '<button class="link" type="button" data-do="share">Share the game</button>';

/* ---------- your own logo files. They're matched to teams by name, shrunk, and kept on the device ---------- */
const CLUBS = [...TEAMS.map(t => ({ lg: 'NFL', name: t.city, nick: t.name, abbr: t.abbr })), ...COLLEGES.map(c => ({ lg: 'NCAA', name: c.name, nick: c.nick, abbr: c.abbr }))].map(c => ({ ...c, key: slug(c.name + ' ' + c.nick) }));
const shelf = (mode, f) => new Promise((ok, no) => {
  const q = indexedDB.open('fourth-forever-logos', 1); q.onupgradeneeded = () => q.result.createObjectStore('logos'); q.onerror = () => no(q.error);
  q.onsuccess = () => { const db = q.result, t = db.transaction('logos', mode), r = f(t.objectStore('logos')); t.oncomplete = () => { db.close(); ok(r && r.result); }; t.onerror = t.onabort = () => { db.close(); no(t.error); }; };
});
async function fetchLogos() { try { const [keys, pics] = await Promise.all([shelf('readonly', s => s.getAllKeys()), shelf('readonly', s => s.getAll())]); keys.forEach((k, i) => { LOGO[k] = pics[i]; }); if (keys.length) render(); } catch { /* no storage here: the plain helmets will do */ } }
/* a nickname counts for most, then the place, then the letters. Two teams level means that it can't tell, so it asks */
function whose(file) {
  const has = slug(file.replace(/\.\w+$/, '').replace(/([a-z])([A-Z])/g, '$1 $2')).replace(/(^|-)a-?m(?=-|$)/, '$1a-and-m').split('-'), all = x => { const w = slug(x).split('-'); return w.every(y => has.includes(y)) ? w.length : 0; }, lg = ['NFL', 'NCAA'].find(l => has.includes(l.toLowerCase()));
  const l = CLUBS.map(c => { const n = all(c.nick), p = all(c.name), hit = (n && 10 + n) + (p && 5 + p) + (!slug(c.name).split('-').includes(slug(c.abbr)) && all(c.abbr) && 3); return [hit && hit + (c.lg === lg ? 4 : 0) + (c.lg === 'NFL' ? .5 : 0), c]; }).sort((a, b) => b[0] - a[0]);
  return l[0][0] > l[1][0] ? l[0][1] : null;
}
const shrink = file => new Promise((ok, no) => { const r = new FileReader(); r.onerror = no; r.onload = () => { const i = new Image(); i.onerror = no; i.onload = () => { const c = document.createElement('canvas'), z = 192, a = i.naturalWidth || z, b = i.naturalHeight || z, k = z / Math.max(a, b); c.width = c.height = z; c.getContext('2d').drawImage(i, (z - a * k) / 2, (z - b * k) / 2, a * k, b * k); ok(c.toDataURL('image/png')); }; i.src = r.result; }; r.readAsDataURL(file); });
async function addLogos(files) {
  let n = 0, bad = 0; UI.lost = UI.lost || [];
  for (const f of files) { try { const pic = await shrink(f), c = whose(f.name); if (c) { await giveLogo(c.key, pic); n++; } else UI.lost.push({ name: f.name, pic }); } catch { bad++; } }
  UI.added = [n ? `Added ${plural(n, 'logo')}.` : '', bad ? `${plural(bad, 'file')} couldn’t be opened.` : '', UI.lost.length ? 'I couldn’t tell whose these are:' : ''].filter(Boolean).join(' '); showLogos();
}
async function giveLogo(key, pic) { LOGO[key] = pic; try { await shelf('readwrite', s => s.put(pic, key)); } catch { /* it'll last until the page closes */ } }
function showLogos() { UI.open.logos = true; const d = qs('[data-row=logos]'); if (d) d.outerHTML = logoRow(); }
function logoRow() {
  const n = Object.keys(LOGO).length, lost = UI.lost || [], pickTeam = i => `<select data-lost="${i}" aria-label="Whose logo is ${esc(lost[i].name)}?"><option value="">Pick a team</option>${['NFL', 'NCAA'].map(l => `<optgroup label="${l}">${CLUBS.filter(c => c.lg === l).sort((a, b) => a.key < b.key ? -1 : 1).map(c => `<option value="${c.key}">${esc(c.name)} ${esc(c.nick)}</option>`).join('')}</optgroup>`).join('')}</select>`;
  return row('logos', 'Team logos', n ? `${n} of yours` : 'Plain helmets', `<p>Every team’s got a plain helmet or pennant in its own colours. If you’ve got logo files of your own, add them here and you’ll see those instead. Pick as many as you like at once.</p><p class="note">It goes by the file names, so “green-bay-packers.png” is perfect. They stay on this device.</p>
  <label class="btn quiet pickfile"><input type="file" id="logos" accept="image/*" multiple>Add logo files</label>${UI.added ? `<p class="added" role="status">${UI.added}</p>` : ''}${lost.map((x, i) => `<div class="lost"><img src="${x.pic}" width="44" height="44" alt=""><span>${esc(x.name)}</span>${pickTeam(i)}</div>`).join('')}${n ? '<button class="link" type="button" data-do="nologos">Go back to plain helmets</button>' : ''}`);
}

/* ============================================================
   THE TOP OF THE GAME
   ============================================================ */
function segments() { let a = 0; return G.hist.map(h => { const t = side(h), s = { a, b: a + h.yd, c1: t.c1, c2: second(t.c1, t.c2) }; a += h.yd; return s; }); }
function strip(grow) {
  const S = segments(), off = G.leg - S.reduce((s, x) => s + x.b - x.a, 0);
  if (off > .01) S.forEach(s => { s.a += off; s.b += off; });
  const next = MARKS.find(m => m[0] > G.leg + .05);
  return `<div class="strip">${field(S, G.leg, { w: clamp(document.documentElement.clientWidth, 320, 1160), grow })}</div>
  <div class="where"><div class="wrap"><span>${yardWords(G.leg)}</span>${next ? `<span class="next">${next[1]} in ${plural(Math.max(1, Math.ceil(next[0] - G.leg)), 'yard')}</span>` : ''}</div></div>`;
}
function hud(when) {
  const p = G.p, C = G.col && COLLEGES[G.col.id], isPro = G.lvl === 'P' && G.team != null, club = isPro ? full(G.team) : C ? C.name : '';
  return `<header class="hud"><div class="wrap"><div class="who">${isPro ? helmet(G.team, 52, 'stick') : C ? pennant(G.col.id, 56, 'stick') : ''}<div><h1 id="top" tabindex="-1">${esc(p.name)}</h1>${club ? `<p>${club}</p>` : ''}<p>${P().short}, ${p.age}, ${when}</p></div><div class="rate"><b>${Math.round(ovr())}</b>Rating</div></div>
  ${G.step === 'offer' ? '' : stats([[G.bank < 0 ? 'Owed' : 'Saved', brief(Math.abs(G.bank))], ['Coach', Math.round(G.coach)], ['Team', Math.round(G.room)], ['Family', Math.round(G.fam)], ['Wear', Math.round(G.mil), G.mil > 55]])}</div></header>${strip()}`;
}

/* ============================================================
   DECISIONS: one card open at a time
   ============================================================ */
const chipHTML = c => c && c.length ? `<span class="chips">${c.map(([k, t]) => `<span class="${k}">${esc(t)}</span>`).join('')}</span>` : '';
const left = () => G.cards.some(endsIt) ? 0 : G.cards.filter(c => c.pick == null).length;
/* the card asked for, else the first without an answer, else the last one that can still be changed */
function openCard() {
  const C = G.cards; if (UI.at != null && C[UI.at] && !C[UI.at].done) return;
  const e = C.findIndex(endsIt), n = C.findIndex(c => c.pick == null);
  UI.at = e >= 0 ? e : n >= 0 ? n : C.map(c => !c.done).lastIndexOf(true);
}
function cardHTML(c, i) {
  if (c.done) return said(c.told[0], c.told[1], c.said, i);
  const v = view(c);
  if (i !== UI.at) return c.pick == null ? '' : `<button type="button" class="did" data-do="reopen" data-c="${i}" data-card="${i}"><span>${esc(v.title)}<b>${esc(v.opts[c.pick].t)}</b></span><i>Change</i></button>`;
  return `<section class="card" data-card="${i}" aria-labelledby="t${i}"><h2 id="t${i}">${esc(v.title)}</h2>${v.scene ? `<div id="play">${play(G.p.pos, c.i, c.pick, side().c1, side().c2)}</div>` : ''}<p>${esc(v.text)}</p><div class="opts">${v.opts.map((o, j) => `<button type="button" class="opt" data-do="pick" data-c="${i}" data-o="${j}" aria-pressed="${c.pick === j}">${badge(o.badge, 36)}<span><b>${esc(o.t)}</b>${o.sub ? `<small>${esc(o.sub)}</small>` : ''}${o.sub2 ? `<small>${esc(o.sub2)}</small>` : ''}${chipHTML(o.chips)}</span></button>`).join('')}</div></section>`;
}
function cardsHTML() { const e = G.cards.findIndex(endsIt); return G.cards.map((c, i) => e >= 0 && i > e ? '' : cardHTML(c, i)).join(''); }
const newsHTML = () => G.news.map(x => typeof x === 'string' ? said('', '', x) : x.r ? said(x.t, x.c, x.r) : '').join('');
const PLAN = [[-1, 'Rest', 'Your body heals, but you’ll improve more slowly.'], [0, 'Normal', 'Turn up and do the work.'], [1, 'Push', 'You’ll improve faster, and it’ll wear you down.']];
const planHTML = () => `<fieldset class="plan"><legend>How hard will you train?</legend><div class="seg">${PLAN.map(([v, t]) => `<label><input type="radio" name="plan" value="${v}" ${G.plan === v ? 'checked' : ''}>${t}</label>`).join('')}</div><p id="planwords">${PLAN.find(p => p[0] === G.plan)[2]}</p></fieldset>`;
function goBar() {
  const s = G.step, yr = G.yr, e = G.cards.map(endsIt).find(Boolean);
  const label = e === 'retire' ? 'Retire' : e === 'declare' || (s === 'college' && G.colY >= 5) ? 'Declare for the draft' : { offer: 'Sign', udfa: 'Sign', college: `Play the ${yr} season`, summer: `Play the ${yr} season`, combine: 'Go to the draft', mid: 'Play the rest of the season', final: { K: 'Kick it', EDGE: 'Snap', CB: 'Snap' }[G.p.pos] || 'Run the play' }[s];
  return `<div class="go"><div class="wrap"><button class="btn" id="go" data-do="next">${label}</button></div></div>`;
}
function decideScreen() {
  const s = G.step, yr = G.yr, ends = G.cards.some(endsIt), trains = s === 'summer' || (s === 'college' && G.colY < 5);
  const when = { offer: 'signing day', college: `summer ${yr}`, combine: `spring ${yr}`, udfa: `spring ${yr}`, summer: `summer ${yr}`, mid: `week nine of ${yr}` }[s];
  return `${hud(when)}<main class="wrap cols"><div class="main">${s === 'mid' ? halfway() : ''}${newsHTML()}${cardsHTML()}${trains && !left() && !ends ? planHTML() : ''}</div><aside class="side">${sideHTML()}</aside></main>${left() ? '' : goBar()}`;
}
function halfway() {
  const S = G.S, r = S.res[G.team], w = S.w[G.team], l = S.l[G.team];
  const line = S.gp && S.share < .3 ? `You’ve come on here and there: ${shortStat(S.st)}.` : S.gp ? `You’ve played ${S.gp} of 9: ${shortStat(S.st)}.` : G.role === 'Practice squad' ? 'You’ve been on the practice squad, watching in a tracksuit.' : 'You haven’t played yet.';
  return `<section class="half"><h2 class="big">${w}–${l}</h2><div><p>${line}</p>${ticks(r.map(x => x[1] > x[2]), 'flat')}</div></section>`;
}

/* ---------- the rest of it, folded away ---------- */
function ratings(ch) {
  return `<ul class="att">${P().at.filter(a => a[0]).map(([k, l]) => { const v = Math.round(G.p.at[k]), d = ch ? ch[k] || 0 : 0; return `<li>${l}<i style="--v:${v}%"></i><b>${v}</b><em class="${d > 0 ? 'up' : d < 0 ? 'dn' : ''}">${d ? (d > 0 ? '+' : '−') + Math.abs(d) : ''}</em></li>`; }).join('')}</ul>`;
}
const RANK = [/^Founders Bowl champion/, /^Founders Bowl MVP/, /^League MVP/, /player of the year/, /^All-Pro/, /^All-Star/, /^Led/, /^National/, /^All-/];
const rankOf = a => { const i = RANK.findIndex(r => r.test(a)); return i < 0 ? 99 : i; };
const trophies = () => Object.entries(G.aw).sort((a, b) => rankOf(a[0]) - rankOf(b[0]));
const trophyHTML = () => { const t = trophies(); return t.length ? `<ul class="tro">${t.map(([a, n]) => `<li>${medal(medalFor(a))}<span>${a}</span>${n > 1 ? `<b>×${n}</b>` : ''}</li>`).join('')}</ul>` : ''; };
const list = l => `<dl class="sums">${l.map(([k, v]) => `<div${k === 'Saved' ? ' class="tot"' : ''}><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>`;
const finList = f => list(f.filter(x => Math.abs(x[1]) > .0004).map(([k, v]) => [k, money(v)]));
function historyHTML() {
  if (!G.hist.length) return '';
  return `<table><thead><tr><th>Year</th><th>Team</th><th>Record</th><th>You</th><th>Grade</th></tr></thead><tbody>${[...G.hist].reverse().map(h => `<tr><td>${h.yr}</td><td><span class="tm">${h.lvl === 'P' ? helmet(h.t, 24) + TEAMS[h.t].abbr : pennant(h.t, 24) + COLLEGES[h.t].abbr}</span></td><td class="nw">${h.w}–${h.l}</td><td>${h.gp && h.gr ? shortStat(h.st) : h.role}</td><td>${h.gr || '–'}</td></tr>`).join('')}</tbody></table>`;
}
const trophyRow = () => { const t = trophies(); return t.length ? row('trophies', 'Trophies', t.reduce((s, x) => s + x[1], 0), trophyHTML()) : ''; };
const seasonsRow = () => G.hist.length ? row('seasons', 'Every season', G.hist.length, historyHTML()) : '';
function sideHTML() {
  const h = lastSeason(), c = G.con, isPro = G.lvl === 'P' && c, gone = G.cards.some(x => ['cut', 'quiet'].includes(x.k) && !x.done), out = [];
  out.push(row('ratings', 'Ratings', Math.round(ovr()), ratings(h && !['offer', 'combine'].includes(G.step) ? h.ch : null)));
  if (isPro && ['summer', 'mid'].includes(G.step)) out.push(row('contract', 'Contract', gone || c.left <= 0 ? 'None' : c.type === 'ps' ? 'Practice squad' : `${plural(c.left, 'year')}, ${money(c.aav)} a year`, agentHTML()));
  if (G.step !== 'offer') out.push(row('money', 'Money', `${money(Math.abs(G.bank))} ${G.bank < 0 ? 'owed' : 'saved'}`, list([['Fans', count(G.fame)], ...(!isPro && G.col ? [['College pays', `${money(G.col.nil)} a year`]] : []), ...(G.fund > .01 ? [['Your boring fund', money(G.fund)]] : [])]) + (h && h.fin && G.step === 'summer' ? `<h3>Last season</h3>${finList(h.fin)}` : '')));
  return out.join('') + trophyRow() + seasonsRow() + '<p class="foot"><button class="link" data-do="home">Title screen</button><span>Saved automatically</span></p>';
}
function agentHTML() {
  const c = G.con, gone = G.cards.some(x => ['cut', 'quiet'].includes(x.k) && !x.done), says = gone ? 'You haven’t got a contract.' : c.left <= 0 ? 'Your contract’s up.' : c.type === 'ps' ? 'It’s week to week.' : `${plural(c.left, 'year')} left at ${money(c.aav)} a year.`, safe = Math.max(0, c.gtd - c.paid);
  const canAsk = G.step === 'summer' && G.proY >= 1 && c.left > 0 && c.type !== 'ps' && G.fl.askYr !== G.yr && !G.cards.some(x => ['trade', 'cut', 'sign', 'quiet', 'tag'].includes(x.k));
  const quit = G.step === 'summer' && canRetire();
  return `<div class="agent"><p>${says}${gone || c.left <= 0 || c.type === 'ps' ? '' : safe > .05 ? ` ${money(safe)} of it’s guaranteed.` : ' None of it’s guaranteed.'}</p>
  ${UI.ask === 'quit' ? `<div class="ask"><p>Retire at ${G.p.age}? There’s no way back from this one.</p><div><button class="btn" data-do="quit">Yes, retire</button><button class="btn quiet" data-do="ask" data-v="">Not yet</button></div></div>`
    : UI.ask === 'trade' ? `<div class="ask"><p>If they say no, the coach won’t forget it.</p><div><button class="btn" data-do="trade">Ask anyway</button><button class="btn quiet" data-do="ask" data-v="">Leave it</button></div></div>`
    : `${canAsk ? '<button class="link" data-do="ask" data-v="trade">Ask for a trade</button>' : ''}${quit ? '<button class="link" data-do="ask" data-v="quit">Retire</button>' : ''}`}</div>`;
}

/* ============================================================
   THE FOUNDERS BOWL
   ============================================================ */
function finalScreen() {
  const S = G.S, c = G.cards[0], [us, them] = c.s;
  return `<header class="big-game"><div class="wrap"><h1 id="top" tabindex="-1">${TITLE} ${G.yr}</h1><div class="vs"><div>${helmet(G.team, 54, 'stick')}<b>${us}</b><span>${TEAMS[G.team].name}</span></div><div>${helmet(S.opp, 54, 'stick flip')}<b>${them}</b><span>${TEAMS[S.opp].name}</span></div></div></div></header>
  <main class="wrap lastplay">${cardHTML(c, 0)}</main>${left() ? '' : goBar()}`;
}

/* ============================================================
   THE SEASON REPORT
   ============================================================ */
const paper = () => `<div class="paper" aria-hidden="true">${Array.from({ length: 22 }, (_, i) => `<i style="left:${(i * 37) % 100}%;--d:${(i * 53) % 90 / 30}s;--t:${2.6 + (i * 29) % 20 / 10}s;--r:${(i * 71) % 360}deg;background:${['var(--on1)', 'var(--c2)', '#ffd21f'][i % 3]}"></i>`).join('')}</div>`;
const gamesLine = h => { const g = plural(h.gp, 'game'), n = h.starts == null ? (h.role === 'Starter' ? h.gp : 0) : h.starts; return n >= h.gp ? `${g}, all as the starter.` : n > 0 ? `${g}, ${n} of them as the starter.` : h.role === 'Rotation' ? `${g}, sharing the job.` : `${g}, mostly from the bench.`; };
function reportScreen() {
  const h = lastSeason(), P0 = h.lvl === 'P', t = side(h), won = P0 && h.champ === h.t, hl = headline(h.st), dv = P0 && G.S ? divTable(h.t) : null;
  const name = P0 ? full(h.t) : t.name, place = P0 ? `${nth(h.place)} in the ${divName(h.t)}` : TIER[t.tier].toLowerCase(), best = [...h.aw].sort((a, b) => rankOf(a) - rankOf(b));
  return `<header class="rep"><div class="wrap"><div class="top">${P0 ? helmet(h.t, 56, 'stick') : pennant(h.t, 60, 'stick')}<div><h1 id="top" tabindex="-1">${name}</h1><p>${h.yr}, ${place}</p></div>${h.gr ? `<span class="stamp"><span class="vh">Your grade: </span>${h.gr}</span>` : ''}</div>
  ${won ? `<div class="champ"><div><p class="rec">Champions</p><p class="end">${h.w}–${h.l}, and then you won the ${TITLE}.</p></div>${trophyArt(176)}</div>${paper()}` : `<p class="rec">${h.w}–${h.l}</p><p class="end">${h.end}</p>`}
  ${ticks(h.lg)}
  ${P0 && h.po.length ? `<ul class="po">${h.po.map((g, i) => `<li style="--i:${h.lg.length + 3 + i * 9}"><span>${g.r}</span><b>${g.won ? 'Beat' : 'Lost to'} ${TEAMS[g.o].short}</b><b>${g.us}–${g.them}</b></li>`).join('')}</ul>` : ''}</div></header>
  ${strip(true)}
  <main class="wrap cols"><div class="main">
  ${h.moment ? said('The last play', h.moment.pick, h.moment.r) : ''}
  <section><h2 class="vh">Your season</h2>${h.gp ? stats(hl.map(x => [x[1], x[0]]), 'lg') : ''}<p class="note">${h.gp ? gamesLine(h) : h.role === 'Practice squad' ? 'You trained all year and didn’t play a game.' : 'You didn’t play a game.'} ${h.note.map(esc).join(' ')}</p></section>
  ${best.length ? `<p class="hon">${medal(medalFor(best[0]))}<span>${best.join(', ')}</span></p>` : ''}
  ${newsHTML()}
  </div><aside class="side">${row('ratings', 'Rating', h.o0 === h.o1 ? h.o1 : `${h.o0} to ${h.o1}`, ratings(h.ch))}
  ${dv ? row('division', divName(h.t), nth(h.place), `<table><tbody>${dv.map(x => `<tr${x === h.t ? ' class="us"' : ''}><td><span class="tm">${helmet(x, 24)}${TEAMS[x].short}</span></td><td class="nw">${G.S.w[x]}–${G.S.l[x]}</td></tr>`).join('')}</tbody></table>${won ? '' : `<p class="note">The ${full(h.champ)} won the ${TITLE}.</p>`}`) : ''}
  ${row('money', 'Money', `${money(Math.abs(h.net))} ${h.net < 0 ? 'lost' : 'saved'}`, h.fin ? finList(h.fin) : list([['Paid', money(h.pay)], ['Saved', money(h.net)]]))}</aside></main>
  <div class="go"><div class="wrap"><button class="btn" id="go" data-do="next">On to ${P0 ? 'summer ' : ''}${h.yr + 1}</button></div></div>`;
}

/* ============================================================
   DRAFT NIGHT
   ============================================================ */
let clock = 0;
function draftScreen() {
  if (UI.told) return pickedScreen();
  return `<main class="draft"><div class="wrap"><h1 id="top" tabindex="-1">Draft night, ${G.yr}</h1><p class="rd" id="rd">Round one</p></div>
  <div class="wrap"><p class="pk" id="pk">1<small id="who">&nbsp;</small></p><div class="tick" id="tick" aria-hidden="true"></div></div>
  <div class="wrap"><p class="room" id="room" aria-live="polite"></p><div id="ph"><div class="phone"><p>No calls<small>Your phone’s on the arm of the sofa.</small></p><button class="link" data-do="skip">Skip</button></div></div></div></main>`;
}
function runClock() {
  clearInterval(clock); if (G.step !== 'draft' || UI.told) return;
  const end = G.pick || 257, order = TEAMS.map(t => t.id).sort((a, b) => G.L.s[a] - G.L.s[b]), legs = DRAFTROOM.map((d, i) => ({ a: d[0], b: Math.min(end, (DRAFTROOM[i + 1] || [258])[0] - 1), t: d[1][(Math.abs(G.r) >> i) % d[1].length] })).filter(l => l.a <= end);
  const steps = []; for (const l of legs) { const n = Math.min(9, l.b - l.a + 1); for (let i = 0; i < n; i++) steps.push({ k: Math.round(l.a + (l.b - l.a) * (n > 1 ? i / (n - 1) : 1)), t: l.t, hold: n < 6 ? 3 : 2 }); }
  const still = matchMedia('(prefers-reduced-motion:reduce)').matches; let i = still ? steps.length - 1 : 0, wait = 0;
  const show = () => {
    const s = steps[i], T = order[(s.k - 1) % 32];
    qs('#pk').firstChild.data = s.k; qs('#rd').textContent = 'Round ' + ['one', 'two', 'three', 'four', 'five', 'six', 'seven'][roundOf(s.k) - 1]; if (qs('#room').textContent !== s.t) qs('#room').textContent = s.t;
    const me = G.pick && s.k === G.pick; qs('#who').textContent = me ? `The ${full(G.team)} are on the clock` : full(T);
    qs('#tick').innerHTML = helmet(me ? G.team : T, 92, 'stick');
  };
  show();
  clock = setInterval(() => {
    if (!qs('#pk')) return clearInterval(clock);
    if (++wait < steps[i].hold) return; wait = 0;
    if (++i >= steps.length) { clearInterval(clock); return ring(); }
    show();
  }, 95);
}
function ring() {
  clearInterval(clock);
  if (!qs('#ph')) return;
  if (G.pick) {
    qs('#pk').firstChild.data = G.pick; qs('#rd').textContent = 'Round ' + ['one', 'two', 'three', 'four', 'five', 'six', 'seven'][roundOf(G.pick) - 1]; qs('#who').textContent = `The ${full(G.team)} are on the clock`;
    qs('#room').textContent = 'Everyone’s stopped talking.';
    qs('#ph').innerHTML = `<div class="phone ring">${helmet(G.team, 44)}<p>${TEAMS[G.team].name}<small>You don’t know the number. You know the number.</small></p><button class="btn" data-do="answer">Answer</button></div>`;
  } else {
    qs('#pk').firstChild.data = 257; qs('#rd').textContent = 'Round seven'; qs('#who').textContent = 'That was the last one';
    qs('#room').textContent = 'They’ve run out of picks. A man’s folding up the stage. Your mum says it’s only a list.';
    qs('#ph').innerHTML = `<div class="phone"><span></span><p>Three missed calls<small>None of them are from the suit place.</small></p><button class="btn" data-do="next">Ring back</button></div>`;
  }
  const b = qs('#ph .btn'); if (b) b.focus({ preventScroll: true });
}
function pickedScreen() {
  const T = TEAMS[G.team], pr = G.fl.proj, k = G.pick, d = k - pr;
  const line = d > 30 ? `The scouts had you going around pick ${pr}. Your uncle’s writing to them.` : d < -25 ? `Nobody had you going this early. Your uncle says he did.` : `That’s about where they said. Your uncle’s taking the credit.`;
  return `<main class="picked"><div class="wrap sh">${jersey(T.c1 === '#1C1C1E' ? '#2a2a2e' : shade(T.c1, .12), T.c2, G.p.num, lastName(G.p.name), 220, SKINS[G.p.skin ?? 3])}<h1 id="top" tabindex="-1">With the ${nth(k)} pick, the ${full(G.team)} take ${esc(G.p.name)}</h1><p>${conText(G.con)}. ${line}</p></div><div class="wrap"><button class="btn" data-do="next">Fly to ${T.at}</button></div></main>`;
}

/* ============================================================
   THE END
   ============================================================ */
function verdictTitle() {
  const h = G.hall;
  return h.in ? (h.ballot === 1 ? 'First-ballot Hall of Famer' : `Hall of Fame, class of ${h.yr}`) : G.leg >= 60 ? 'They never quite let you in' : G.leg >= 34 ? 'A very good career' : G.leg >= 15 ? 'You had a proper career' : 'You played in the league';
}
const WHY = { chose: 'You retired on your own terms.', quiet: 'The phone stopped ringing.', cut: 'They cut you, and you took the hint.' };
function letterScreen() {
  const t = proSeasons().length ? TEAMS[mainTeam()] : side(), named = G.leg >= 34;
  return `<main class="picked"><div class="wrap sh">${envelope()}<h1 id="top" tabindex="-1">${WHY[G.fl.why] || 'You retired.'}</h1><p>${named ? 'You have to wait five years. Then, one morning in January, there’s a letter.' : 'Five years later there’s a letter. It might be from the Hall of Fame. It might be about your gutters.'}</p></div><div class="wrap"><button class="btn" data-do="answer">Open it</button></div></main>`;
}
function overScreen() {
  if (!UI.told) return letterScreen();
  const ps = proSeasons();
  return `<header class="rep"><div class="wrap verdict"><h1 id="top" tabindex="-1">${verdictTitle()}</h1><p>${hallText()}</p></div></header>${strip()}
  <main class="wrap over"><div class="pic"><canvas id="card" class="cardpic" width="840" height="1200" role="img" aria-label="${esc(cardWords())}"></canvas><p id="hold" hidden>Press and hold the card to save it.</p></div>
  <div class="after"><p class="epi">${esc(epilogue())}</p>
  <div class="acts"><button class="btn" id="savecard" hidden>Save the card</button><button class="btn quiet" data-do="again">Start another career</button><div><button class="link" data-do="copy">Copy it as text</button>${shareTag}</div></div>
  <div class="side">${row('career', 'Career numbers', plural(ps.length, 'season'), list([...headline(G.tot).map(x => [x[1], x[0]]), ['Best rating', Math.round(G.peak)], ['Earned', money(G.earn)], ['Kept', money(G.bank + G.fund)], ['Hall of Fame vote', `${G.hall.vote}%, needs 80%`]]))}${trophyRow()}${seasonsRow()}</div></div></main>`;
}
function cardWords() {
  const ps = proSeasons(), h = G.hall, a = trophies().slice(0, 4).map(([k, n]) => n > 1 ? `${k} ×${n}` : k);
  return `${G.p.name}, ${P().name.toLowerCase()}, ${ps[0] ? ps[0].yr : G.yr}–${ps.length ? ps[ps.length - 1].yr : G.yr}. ${headline(G.tot).map(x => `${x[0]} ${x[1].toLowerCase()}`).join(', ')}.${a.length ? ' ' + a.join(', ') + '.' : ''} ${h.in ? `Hall of Fame, ${h.ballot === 1 ? 'first ballot' : nth(h.ballot) + ' ballot'}.` : `Finished on ${G.leg >= 50 ? 'their' : 'my own'} ${Math.round(G.leg >= 50 ? 100 - G.leg : G.leg)}-yard line.`}`;
}
/* the trading card, drawn so it can be saved as a picture */
async function drawCard() {
  const cv = qs('#card'); if (!cv) return; const x = cv.getContext('2d'), W = 840, H = 1200, ps = proSeasons(), T = TEAMS[mainTeam()] || side(), c2 = second(T.c1, T.c2), o1 = on(T.c1);
  try { await Promise.all([document.fonts.load('90px "Alumni Sans Collegiate One"'), document.fonts.load('900 30px "Libre Franklin"'), document.fonts.load('600 30px "Libre Franklin"')]); } catch { /* use the fallbacks */ }
  const load = src => new Promise(r => { const i = new Image(); i.onload = () => r(i); i.onerror = () => r(null); i.src = src; }), img = svg => load('data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg.replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" ')));
  const NUM = '"Alumni Sans Collegiate One",Impact,sans-serif', TXT = '"Libre Franklin",Arial,sans-serif';
  x.fillStyle = '#fff'; x.fillRect(0, 0, W, H);
  const art = await img(tunnel(T.c1, T.c2, '', '', SKINS[G.p.skin ?? 3]).replace('class="tunnel"', 'width="800" height="880"'));
  if (art) x.drawImage(art, 0, 70, 800, 700, 26, 26, 788, 690);
  // the name and number go on by hand, because pictures can't use the page's fonts
  const k = 788 / 400, px = v => 26 + v * k, py = v => 26 + (v - 35) * k; x.textAlign = 'center'; x.fillStyle = c2;
  const nm = lastName(G.p.name).toUpperCase().slice(0, 16); x.font = `900 ${Math.min(44, 390 / Math.max(5, nm.length) * 1.250)}px ${TXT}`; x.fillText(nm, px(200), py(223));
  x.font = `${numFont(G.p.num) * 1.150 * k}px ${NUM}`; x.fillText(G.p.num, px(200), py(334));
  x.fillStyle = T.c1; x.fillRect(26, 716, 788, 132); x.fillStyle = c2; x.fillRect(26, 716, 788, 8);
  x.textAlign = 'left'; x.fillStyle = o1; let fs = 88; do { x.font = `${fs}px ${NUM}`; fs -= 3; } while (x.measureText(G.p.name).width > 590 && fs > 30); x.fillText(G.p.name, 50, 806);
  x.font = `800 23px ${TXT}`; x.fillText(`${P().name}, ${ps.length ? ps[0].yr : G.yr}–${ps.length ? ps[ps.length - 1].yr : G.yr}`, 50, 836);
  const teams = [...new Set(ps.map(h => h.t))].slice(0, 4); let hx = 796 - teams.length * 60;
  if (teams.length <= 3) for (const t of teams) { const pic = LOGO[slug(full(t))], im = await (pic ? load(pic) : img(helmet(t, 132))); if (im) { x.save(); x.fillStyle = '#fff'; x.beginPath(); x.arc(hx + 24, 788, 31, 0, 7); x.fill(); x.restore(); pic ? x.drawImage(im, hx + 3, 767, 42, 42) : x.drawImage(im, hx, 767, 48, 42); } hx += 62; }
  const st = headline(G.tot); st.forEach((s, i) => { const cx = 26 + 788 / 4 * (i + .5); x.textAlign = 'center'; x.fillStyle = INK; let f = 50; do { x.font = `800 ${f}px ${TXT}`; f -= 2; } while (x.measureText(s[0]).width > 172); x.fillText(s[0], cx, 926); x.font = `700 18px ${TXT}`; x.fillStyle = '#59626b'; x.fillText(s[1], cx, 954); });
  x.fillStyle = '#d9dee2'; x.fillRect(50, 976, 740, 2);
  x.textAlign = 'left'; x.fillStyle = INK; x.font = `800 24px ${TXT}`; const tr = trophies().slice(0, 4).map(([a, n]) => (n > 1 ? `${n} × ` : '') + a); if (!tr.length) tr.push(`${plural(ps.length, 'season')}, ${money(G.earn)} earned`);
  tr.forEach((s, i) => { let f = 24; const w = tr.length > 1 ? 358 : 730; do { x.font = `800 ${f}px ${TXT}`; f--; } while (x.measureText(s).width > w && f > 13); x.fillText(s, 50 + (i % 2) * 380, 1016 + (i >> 1) * 38); });
  x.fillStyle = '#14233f'; x.fillRect(26, 1078, 788, 96); x.fillStyle = '#ffd21f'; let vf = 40; const vt = G.hall.in ? (G.hall.ballot === 1 ? 'First-ballot Hall of Famer' : `Hall of Fame ${G.hall.yr}`) : `${yardWords(G.leg)}`; do { x.font = `800 ${vf}px ${TXT}`; vf -= 2; } while (x.measureText(vt).width > 510); x.fillText(vt, 50, 1140);
  x.textAlign = 'right'; x.fillStyle = '#fff'; x.font = `600 23px ${TXT}`; x.fillText('Fourth & Forever', 790, 1137);
  // swap in a real picture, so a phone can save it with a long press
  UI.card = cv; try { const im = new Image(); im.className = 'cardpic'; im.alt = cardWords(); im.src = cv.toDataURL('image/png'); await im.decode(); cv.replaceWith(im); } catch { /* the drawing stays */ }
}
async function cardSaver() {
  const btn = qs('#savecard'); if (!btn) return; let dl = null;
  if (window.claude && window.claude.use) { try { dl = await window.claude.use('downloads'); } catch { dl = null; } if (!dl) { const h = qs('#hold'); if (h && matchMedia('(pointer:coarse)').matches) h.hidden = false; return; } }
  btn.hidden = false;
  btn.onclick = () => (UI.card || qs('#card')).toBlob(async b => {
    const filename = `${G.p.name.replace(/[^\w ]/g, '').replace(/\s+/g, '-').toLowerCase() || 'career'}.png`;
    try {
      if (dl) return void await dl.save({ filename, data: b });
      const file = new File([b], filename, { type: 'image/png' });
      if (navigator.canShare && navigator.canShare({ files: [file] }) && matchMedia('(pointer:coarse)').matches) return void await navigator.share({ files: [file] });
      const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = filename; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000);
    } catch { /* they changed their mind */ }
  }, 'image/png');
}
function toast(t) { clearTimeout(UI.toast); const o = qs('.toast'); if (o) o.remove(); const d = document.createElement('div'); d.className = 'toast'; d.setAttribute('role', 'status'); d.textContent = t; document.body.append(d); UI.toast = setTimeout(() => d.remove(), 2600); }

/* ============================================================
   RENDER AND EVENTS
   ============================================================ */
function render(move) {
  clearInterval(clock); clearTimeout(UI.wait);
  if (UI.screen === 'start' || !G) { paint(NEUTRAL); app.innerHTML = startScreen(); }
  else {
    const s = G.step, h = lastSeason();
    openCard();
    paint(s === 'report' || s === 'creport' ? side(h) : s === 'hall' ? (TEAMS[mainTeam()] || side()) : side());
    app.innerHTML = s === 'draft' ? draftScreen() : s === 'final' ? finalScreen() : s === 'report' || s === 'creport' ? reportScreen() : s === 'hall' ? overScreen() : decideScreen();
    if (s === 'draft') runClock();
    if (s === 'hall' && UI.told) { drawCard(); cardSaver(); }
  }
  app.className = move ? 'fresh' : '';
  if (move) { scrollTo(0, 0); const f = qs('.form'); if (f) f.scrollTop = 0; const t = qs('#top'); if (t) t.focus({ preventScroll: true }); }
}
/* after a choice, put what happened (and what's next) where the eye already is */
function look(i) {
  const el = qs(`[data-card="${i}"]`); if (!el) return;
  el.focus({ preventScroll: true }); const y = el.getBoundingClientRect().top;
  if (y < 0 || y > innerHeight * .4) scrollTo({ top: Math.max(0, scrollY + y - 16), behavior: calm() ? 'auto' : 'smooth' });
}
/* and don't let the button sit on top of the choice */
function clear() { const o = qs('.opt[aria-pressed=true]'), g = qs('.go'); if (!o || !g) return; const d = o.getBoundingClientRect().bottom + 12 - g.getBoundingClientRect().top; if (d > 0) scrollBy({ top: d, behavior: calm() ? 'auto' : 'smooth' }); }
function keep() { if (G) store.set(SAVE, G); }
/* careers saved before the teams were real, or before a story was taken out of the game, should still open. The first kind get a copy kept, just in case */
function mend(s) { if (!(s.v > 1)) { store.set(SAVE + '-before', s); renamed(s); } s.cards = (s.cards || []).filter(c => c.k !== 'ev' || CARD[c.id]); s.due = (s.due || []).filter(d => CARD[d[0]]); return s; }
function remember() {
  if (G.fl.kept) return; G.fl.kept = 1;
  const l = store.get(PAST) || []; l.unshift({ name: G.p.name, pos: G.p.pos, yrs: proSeasons().length, leg: Math.round(G.leg * 10) / 10, in: G.hall.in, rings: G.rings }); store.set(PAST, l.slice(0, 20));
}
function go(step) { UI.told = false; UI.ask = null; UI.at = null; if (step) step(); if (G.step === 'hall') remember(); keep(); render(true); }
const DO = {
  resume() { const s = store.get(SAVE); if (!s) return; G = mend(s); UI.screen = 'game'; UI.told = false; UI.at = null; render(true); },
  home() { UI.screen = 'start'; UI.f = null; UI.sure = false; render(true); },
  again() { store.del(SAVE); G = null; DO.home(); },
  next() {
    if (G.step !== 'draft' && !/report/.test(G.step)) { if (left()) return; G.cards = G.cards.filter(c => c.pick != null); }
    go(advance);
  },
  pick(b) {
    const i = +b.dataset.c, c = G.cards[i]; if (!c || c.done) return;
    c.pick = +b.dataset.o; if (!waits(c)) playOut(i); keep();
    b.parentNode.querySelectorAll('.opt').forEach(o => o.setAttribute('aria-pressed', o === b));
    if (c.k === 'final') { render(); return clear(); }
    clearTimeout(UI.wait); UI.wait = setTimeout(() => { UI.at = null; render(); if (UI.at !== i) look(i); else clear(); }, calm() ? 0 : 220);
  },
  reopen(b) { UI.at = +b.dataset.c; render(); look(UI.at); },
  answer() { UI.told = true; render(true); },
  skip() { ring(); },
  async nologos() { for (const k in LOGO) delete LOGO[k]; UI.lost = []; UI.added = ''; try { await shelf('readwrite', s => s.clear()); } catch { /* nothing kept */ } showLogos(); },
  ask(b) { UI.ask = b.dataset.v || null; qs('.agent').outerHTML = agentHTML(); const f = qs('.agent button'); if (f) f.focus(); },
  quit() { go(() => { G.fl.quit = 'chose'; retire('chose'); }); },
  trade() { go(() => { const r = askTrade(); if (r) G.news.push({ t: 'You asked for a trade', c: '', r }); }); },
  async share() {
    const d = { title: 'Fourth & Forever', text: 'One football career, from signing day to the Hall of Fame vote.', url: location.href.split(/[?#]/)[0] };
    try { if (navigator.share) await navigator.share(d); else { await navigator.clipboard.writeText(d.url); toast('Link copied'); } } catch (e) { if (e.name !== 'AbortError') toast('Your browser wouldn’t let us share that'); }
  },
  async copy() { const t = `Fourth & Forever: ${cardWords()}`; try { await navigator.clipboard.writeText(t); toast('Copied'); } catch { toast('Your browser wouldn’t let us copy that'); } },
};
app.addEventListener('click', e => { const b = e.target.closest('[data-do]'); if (b && DO[b.dataset.do]) DO[b.dataset.do](b); });
app.addEventListener('toggle', e => { const id = e.target.dataset && e.target.dataset.row; if (id) UI.open[id] = e.target.open; }, true);
app.addEventListener('submit', e => {
  e.preventDefault(); const old = store.get(SAVE);
  if (old && old.p && old.step !== 'hall' && !UI.sure) { UI.sure = true; const b = qs('#begin'); b.textContent = `Give up on ${old.p.name.split(' ')[0]}’s career?`; b.className = 'btn sure'; return; }
  UI.sure = false; const f = UI.f;
  newGame({ name: f.name.trim() || 'Jack Benton', num: clamp(Math.round(+f.num) || 1, 1, 99), pos: f.pos }); G.p.skin = f.skin;
  UI.screen = 'game'; go();
});
app.addEventListener('input', e => {
  const t = e.target, f = UI.f; if (UI.screen !== 'start' || !f) return;
  if (t.name === 'name') f.name = t.value;
  if (t.name === 'num') f.num = t.value.replace(/\D/g, '').slice(0, 2);
  if (t.name === 'name' || t.name === 'num') qs('#hero').innerHTML = heroArt();
});
app.addEventListener('change', e => {
  const t = e.target;
  if (t.id === 'logos' && t.files.length) { UI.added = 'Having a look…'; addLogos([...t.files]); showLogos(); return; }
  if (t.dataset.lost != null && t.value) { const [x] = UI.lost.splice(+t.dataset.lost, 1); giveLogo(t.value, x.pic); UI.added = UI.lost.length ? 'Got it. Whose are these?' : 'Got it.'; showLogos(); return; }
  if (t.name === 'pos') { UI.f.pos = t.value; qs('#blurb').textContent = POS[t.value].blurb; }
  if (t.name === 'skin') { UI.f.skin = +t.value; qs('#hero').innerHTML = heroArt(); }
  if (t.name === 'plan') { G.plan = +t.value; keep(); qs('#planwords').textContent = PLAN.find(p => p[0] === G.plan)[2]; }
});
let rw = document.documentElement.clientWidth;
addEventListener('resize', () => { const w = document.documentElement.clientWidth; if (w === rw) return; rw = w; const s = qs('.strip'); if (s && G) { const d = document.createElement('div'); d.innerHTML = strip(); s.innerHTML = d.firstElementChild.innerHTML; } });

/* on the web, keep a copy on the device so that the game opens without a connection (sw.js). Pages on claude.ai can't */
let offline = false;
if (!window.claude && 'serviceWorker' in navigator && location.protocol !== 'file:') navigator.serviceWorker.register('sw.js').then(() => navigator.serviceWorker.ready).then(() => { offline = true; const l = qs('#offline'); if (l) l.hidden = false; }).catch(() => { /* it still plays online */ });

/* a new version of the page can arrive mid-career: hand the save across */
const hot = window.claude && window.claude.hot;
if (hot && hot.snapshot) hot.snapshot(() => ({ G, UI: { screen: UI.screen, f: UI.f, told: UI.told } }));
const boot = d => { if (d && d.G && d.G.p) { G = mend(d.G); Object.assign(UI, d.UI || {}); } render(); };
if (hot && hot.ready) hot.ready(boot); else boot(hot && hot.data);
fetchLogos();
