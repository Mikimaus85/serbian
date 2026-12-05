/* =========================================================
   Srpski sa tatom – App-Logik
   Reines JavaScript, keine Server, Daten bleiben im Browser.
   ========================================================= */
'use strict';

/* ---------- Helfer ---------- */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = a => a[Math.floor(Math.random() * a.length)];
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const pad = n => String(n).padStart(2, '0');
const dkey = (d = new Date()) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const fmtDate = s => { const [y, m, d] = s.slice(0, 10).split('-'); return `${d}.${m}.${y}`; };
const VIEW = () => $('#view');

function isoWeek(d = new Date()) {
  const t = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
  const day = t.getUTCDay() || 7; t.setUTCDate(t.getUTCDate() + 4 - day);
  const y0 = new Date(Date.UTC(t.getUTCFullYear(), 0, 1));
  const w = Math.ceil(((t - y0) / 86400000 + 1) / 7);
  return `${t.getUTCFullYear()}-W${pad(w)}`;
}
/* Orthodoxes Ostern (julianisch berechnet, +13 Tage, gültig 1900–2099) */
function orthodoxEaster(y) {
  const a = y % 4, b = y % 7, c = y % 19, d = (19 * c + 15) % 30, e = (2 * a + 4 * b - d + 34) % 7;
  const month = Math.floor((d + e + 114) / 31), day = ((d + e + 114) % 31) + 1;
  const dt = new Date(y, month - 1, day); dt.setDate(dt.getDate() + 13); return dt;
}

/* ---------- Lateinisch ⇄ Kyrillisch ---------- */
const L2C = { a: 'а', b: 'б', v: 'в', g: 'г', d: 'д', đ: 'ђ', e: 'е', ž: 'ж', z: 'з', i: 'и', j: 'ј', k: 'к', l: 'л', m: 'м', n: 'н', o: 'о', p: 'п', r: 'р', s: 'с', t: 'т', ć: 'ћ', u: 'у', f: 'ф', h: 'х', c: 'ц', č: 'ч', š: 'ш' };
const C2L = Object.fromEntries(Object.entries(L2C).map(([l, c]) => [c, l]));
Object.assign(C2L, { 'љ': 'lj', 'њ': 'nj', 'џ': 'dž' });
function toCyr(s) {
  let out = '';
  for (let i = 0; i < s.length; i++) {
    const ch = s[i], lo = ch.toLowerCase(), nlo = (s[i + 1] || '').toLowerCase();
    let pair = null;
    if (lo === 'l' && nlo === 'j') pair = 'љ'; else if (lo === 'n' && nlo === 'j') pair = 'њ'; else if (lo === 'd' && nlo === 'ž') pair = 'џ';
    if (pair) { out += ch !== lo ? pair.toUpperCase() : pair; i++; continue; }
    const c = L2C[lo]; out += c ? (ch !== lo ? c.toUpperCase() : c) : ch;
  }
  return out;
}
function toLat(s) {
  return [...s].map(ch => { const lo = ch.toLowerCase(); const l = C2L[lo]; if (!l) return ch; return ch !== lo ? l[0].toUpperCase() + l.slice(1) : l; }).join('');
}
const norm = s => toLat(String(s)).toLowerCase().replace(/[.,!?;:„“"'()…¡¿–-]/g, ' ').replace(/\s+/g, ' ').trim();
const stripD = s => norm(s).replace(/dž/g, 'dz').replace(/đ/g, 'dj').replace(/[čć]/g, 'c').replace(/š/g, 's').replace(/ž/g, 'z');
/* 'exact' | 'almost' (nur Häkchen fehlen) | false */
function checkTyped(given, answer) {
  const alts = String(answer).split(' / ');
  for (const a of alts) if (norm(given) === norm(a)) return 'exact';
  for (const a of alts) {
    const g = stripD(given), t = stripD(a);
    if (g === t || g === t.replace(/dj/g, 'd') || g.replace(/dj/g, 'd') === t.replace(/dj/g, 'd')) return 'almost';
  }
  return false;
}

/* ---------- Speicher ---------- */
const STORE_KEY = 'srpski_sa_tatom_v1';
let DB = loadDB();
function defaultDB() { return { v: 1, global: { sound: true, unlockAll: false }, profiles: [], active: null }; }
function loadDB() {
  try { const raw = localStorage.getItem(STORE_KEY); if (raw) { const d = JSON.parse(raw); if (d && Array.isArray(d.profiles)) return Object.assign(defaultDB(), d); } } catch (e) { /* ignore */ }
  return defaultDB();
}
function save() { try { localStorage.setItem(STORE_KEY, JSON.stringify(DB)); } catch (e) { toast('⚠️ Speichern nicht möglich (privater Modus?)'); } }
function newProfile(name, avatar) {
  return { id: 'p' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5), name, avatar, created: dkey(), xp: 0,
    settings: { lang: 'de', cyr: false, goal: 50 }, lessons: {}, levels: {}, words: {}, cyr: {}, culture: {}, weekly: {}, log: {},
    results: [], blitzBest: 0, badges: {}, maxStreak: 0, perfect: false };
}
function fixProfile(p) {
  const d = newProfile(p.name || '?', p.avatar || '🙂');
  for (const k in d) if (p[k] === undefined) p[k] = d[k];
  p.settings = Object.assign(d.settings, p.settings || {});
  return p;
}
DB.profiles.forEach(fixProfile);
const P = () => DB.profiles.find(p => p.id === DB.active);
const LANG = () => (P()?.settings.lang) || 'de';
const T = w => w[LANG()];

/* ---------- Inhalte aufbereiten ---------- */
const ALL_LESSONS = [];
LEVELS.forEach((L, li) => L.lessons.forEach((l, i) => { l.level = L.id; l.levelIndex = li; l.index = i; ALL_LESSONS.push(l); }));
const lessonById = id => ALL_LESSONS.find(l => l.id === id);
const levelById = id => LEVELS.find(L => L.id === id);
function wordsOf(lesson) { return lesson.words.map((w, i) => ({ sr: w[0], de: w[1], en: w[2], id: `${lesson.id}:${i}`, lesson: lesson.id })); }
function sentsOf(lesson) { return lesson.sentences.map((s, i) => ({ gap: s[0], ans: s[1], dis: s[2], de: s[3], en: s[4], full: s[0].replace('___', s[1]), id: `${lesson.id}:s${i}` })); }
const ALL_CHAPTERS = CULTURE.flatMap(sec => sec.chapters.map(c => (c.section = sec.id, c)));
const AZBUKA = 'А Б В Г Д Ђ Е Ж З И Ј К Л Љ М Н Њ О П Р С Т Ћ У Ф Х Ц Ч Џ Ш'.split(' ');

/* ---------- Freischalt-Logik ---------- */
const unlockAll = () => !!DB.global.unlockAll;
function levelUnlocked(Lid) {
  if (unlockAll()) return true;
  const i = LEVELS.findIndex(L => L.id === Lid);
  return i === 0 || !!P().levels[LEVELS[i - 1].id]?.passed;
}
function lessonUnlocked(lesson) {
  if (!levelUnlocked(lesson.level)) return false;
  if (unlockAll() || lesson.index === 0) return true;
  const prev = levelById(lesson.level).lessons[lesson.index - 1];
  return !!P().lessons[prev.id]?.passed;
}
const lessonState = id => P().lessons[id] || (P().lessons[id] = { learn: false, practice: 0, best: 0, passed: false });
const levelTestUnlocked = L => unlockAll() || L.lessons.every(l => P().lessons[l.id]?.passed);
const cyrGroupUnlocked = i => unlockAll() || i === 0 || !!P().cyr[CYR_GROUPS[i - 1].id]?.passed;
function knownCyrLetters() {
  const set = new Set();
  CYR_GROUPS.forEach(g => { if (P().cyr[g.id]?.passed) g.letters.forEach(l => { set.add(l[0]); set.add(l[1]); }); });
  return set;
}
function nextLesson() {
  for (const l of ALL_LESSONS) if (lessonUnlocked(l) && !P().lessons[l.id]?.passed) return l;
  for (const L of LEVELS) if (levelTestUnlocked(L) && !P().levels[L.id]?.passed && levelUnlocked(L.id)) return { levelTest: L };
  return null;
}
function learnedPool() {
  const p = P(); let pool = [];
  ALL_LESSONS.forEach(l => { if (p.lessons[l.id]?.learn) pool = pool.concat(wordsOf(l)); });
  return pool;
}
function learnedSents() {
  let s = []; ALL_LESSONS.forEach(l => { if (P().lessons[l.id]?.learn) s = s.concat(sentsOf(l)); }); return s;
}

/* ---------- XP, Level, Serie, Abzeichen ---------- */
const RANKS = [['Početnik', 'Anfänger', '🌱'], ['Đak', 'Schüler', '🎒'], ['Učenik', 'Lernender', '📘'], ['Znalac', 'Kenner', '🧠'], ['Majstor', 'Meister', '🛠️'], ['Vitez', 'Ritter', '🛡️'], ['Vojvoda', 'Herzog', '⚔️'], ['Kralj', 'König', '👑'], ['Car', 'Zar', '🦅']];
const xpForLevel = n => 60 * n * (n - 1); // Level 1 ab 0, 2 ab 120, 3 ab 360 …
function playerLevel(xp) { let n = 1; while (xp >= xpForLevel(n + 1)) n++; return n; }
function rankOf(xp) { const n = playerLevel(xp); return { n, r: RANKS[Math.min(n - 1, RANKS.length - 1)], from: xpForLevel(n), to: xpForLevel(n + 1) }; }
function addXP(n) {
  const p = P(); if (!p || n <= 0) return;
  const before = playerLevel(p.xp);
  p.xp += n; const k = dkey(); p.log[k] = (p.log[k] || 0) + n;
  p.maxStreak = Math.max(p.maxStreak || 0, streak());
  const after = playerLevel(p.xp);
  if (after > before) setTimeout(() => { const r = rankOf(p.xp); toast(`⬆️ Level ${after}: ${r.r[2]} ${r.r[0]}!`); confetti(); }, 900);
}
function streak() {
  const log = P().log; let s = 0; const d = new Date();
  if (!log[dkey(d)]) d.setDate(d.getDate() - 1);
  while (log[dkey(d)]) { s++; d.setDate(d.getDate() - 1); }
  return s;
}
const masteredCount = () => Object.values(P().words).filter(b => b >= 3).length;
const BADGES = [
  { id: 'first', e: '🎉', n: 'Prvi korak', d: 'Erste Lektion bestanden', t: p => Object.values(p.lessons).some(l => l.passed) },
  { id: 'A1', e: '🥉', n: 'A1 geschafft', d: 'Abschlusstest A1 bestanden', t: p => p.levels.A1?.passed },
  { id: 'A2', e: '🥈', n: 'A2 geschafft', d: 'Abschlusstest A2 bestanden', t: p => p.levels.A2?.passed },
  { id: 'B1', e: '🥇', n: 'B1 geschafft', d: 'Abschlusstest B1 bestanden', t: p => p.levels.B1?.passed },
  { id: 'B2', e: '🏆', n: 'B2 – Majstor!', d: 'Abschlusstest B2 bestanden', t: p => p.levels.B2?.passed },
  { id: 'cyr', e: '🔤', n: 'Ćirilica', d: 'Alle 30 kyrillischen Buchstaben', t: p => CYR_GROUPS.every(g => p.cyr[g.id]?.passed) },
  { id: 'hist', e: '🏰', n: 'Istoričar', d: 'Alle Geschichts-Quiz bestanden', t: p => CULTURE[0].chapters.every(c => p.culture[c.id]?.passed) },
  { id: 'church', e: '☦️', n: 'Pravoslavac', d: 'Alle Kirchen-Quiz bestanden', t: p => CULTURE[1].chapters.every(c => p.culture[c.id]?.passed) },
  { id: 'famous', e: '⭐', n: 'Zvezda', d: 'Alle „Berühmte Serben“-Quiz', t: p => CULTURE[2].chapters.every(c => p.culture[c.id]?.passed) },
  { id: 'week4', e: '📅', n: 'Vredan đak', d: '4 Wochentests gemacht', t: p => Object.keys(p.weekly).length >= 4 },
  { id: 'streak7', e: '🔥', n: 'Vatra', d: '7 Tage am Stück gelernt', t: p => (p.maxStreak || 0) >= 7 },
  { id: 'blitz', e: '⚡', n: 'Munja', d: '15 Punkte in der Blitzrunde', t: p => p.blitzBest >= 15 },
  { id: 'w50', e: '🧠', n: '50 Wörter', d: '50 Wörter sicher gelernt', t: p => Object.values(p.words).filter(b => b >= 3).length >= 50 },
  { id: 'w150', e: '📚', n: '150 Wörter', d: '150 Wörter sicher gelernt', t: p => Object.values(p.words).filter(b => b >= 3).length >= 150 },
  { id: 'perfect', e: '💯', n: 'Savršeno', d: 'Ein Test mit 100 %', t: p => p.perfect }
];
function checkBadges() {
  const p = P(); const fresh = [];
  BADGES.forEach(b => { if (!p.badges[b.id] && b.t(p)) { p.badges[b.id] = dkey(); fresh.push(b); } });
  fresh.forEach((b, i) => setTimeout(() => { toast(`${b.e} Neues Abzeichen: ${b.n}!`); confetti(); }, 1600 + i * 2200));
  save();
}

/* ---------- Ton & Sprache ---------- */
let AC = null;
function beep(ok) {
  if (!DB.global.sound) return;
  try {
    AC = AC || new (window.AudioContext || window.webkitAudioContext)();
    const notes = ok ? [660, 880] : [220, 170];
    notes.forEach((f, i) => {
      const o = AC.createOscillator(), g = AC.createGain(); o.type = ok ? 'sine' : 'square';
      o.frequency.value = f; g.gain.setValueAtTime(.0001, AC.currentTime + i * .11);
      g.gain.exponentialRampToValueAtTime(ok ? .18 : .06, AC.currentTime + i * .11 + .02);
      g.gain.exponentialRampToValueAtTime(.0001, AC.currentTime + i * .11 + .16);
      o.connect(g).connect(AC.destination); o.start(AC.currentTime + i * .11); o.stop(AC.currentTime + i * .11 + .18);
    });
  } catch (e) { /* ignore */ }
}
let VOICE = null;
function initVoice() {
  if (!('speechSynthesis' in window)) return;
  const pickV = () => { const vs = speechSynthesis.getVoices(); VOICE = vs.find(v => /^sr/i.test(v.lang)) || vs.find(v => /^hr/i.test(v.lang)) || vs.find(v => /^bs/i.test(v.lang)) || null; };
  pickV(); speechSynthesis.onvoiceschanged = pickV;
}
function speak(text) {
  if (!VOICE) { toast('Keine serbische/kroatische Stimme auf diesem Gerät gefunden.'); return; }
  try { const u = new SpeechSynthesisUtterance(text); u.voice = VOICE; u.lang = VOICE.lang; u.rate = .85; speechSynthesis.cancel(); speechSynthesis.speak(u); } catch (e) { /* ignore */ }
}
const spBtn = t => VOICE ? `<button class="speak" data-speak="${esc(t)}" aria-label="Vorlesen">🔊</button>` : '';

/* ---------- UI-Bausteine ---------- */
let toastT;
function toast(msg) { const t = $('#toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('show'), 2600); }
function modal(html, buttons = [{ t: 'OK', v: true }]) {
  return new Promise(res => {
    const m = $('#modal'), box = $('.modal-box', m);
    box.innerHTML = html + `<div class="actions">${buttons.map((b, i) => `<button class="btn ${b.c || (i ? '' : 'ghost')}" data-i="${i}">${b.t}</button>`).join('')}</div>`;
    m.hidden = false;
    box.onclick = e => { const b = e.target.closest('[data-i]'); if (!b) return; m.hidden = true; res(buttons[+b.dataset.i].v); };
  });
}
const confirmBox = (msg, yes = 'Ja', no = 'Abbrechen') => modal(`<p>${msg}</p>`, [{ t: no, v: false }, { t: yes, v: true, c: 'red' }]);
function confetti() {
  const c = $('#confetti'), ctx = c.getContext('2d'); c.width = innerWidth; c.height = innerHeight;
  const cols = ['#C6363C', '#0C4076', '#ffffff', '#D4A017', '#1E9E5A'];
  const parts = Array.from({ length: 140 }, () => ({ x: Math.random() * c.width, y: -20 - Math.random() * c.height * .5, w: 6 + Math.random() * 6, h: 8 + Math.random() * 8, vx: -2 + Math.random() * 4, vy: 2 + Math.random() * 4, r: Math.random() * 6, vr: -.2 + Math.random() * .4, col: pick(cols) }));
  let f = 0;
  (function tick() {
    ctx.clearRect(0, 0, c.width, c.height);
    parts.forEach(p => { p.x += p.vx; p.y += p.vy; p.r += p.vr; p.vy += .05; ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.fillStyle = p.col; ctx.strokeStyle = 'rgba(0,0,0,.15)'; ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); ctx.strokeRect(-p.w / 2, -p.h / 2, p.w, p.h); ctx.restore(); });
    if (++f < 170) requestAnimationFrame(tick); else ctx.clearRect(0, 0, c.width, c.height);
  })();
}
function setTitle(t, back) {
  $('#title').textContent = t || 'Srpski sa tatom';
  const b = $('#btnBack'); b.hidden = !back; b.onclick = () => { if (back) location.hash = back; };
}
const progressBar = pct => `<div class="bar"><i style="width:${clamp(pct, 0, 100)}%"></i></div>`;

/* ---------- Router ---------- */
let QUIZ = null;
const ROUTES = {};
function go(h) { if (location.hash === h) render(); else location.hash = h; }
function render() {
  try { window.speechSynthesis?.cancel(); } catch (e) { /* ignore */ }
  if (!P()) { document.body.classList.remove('quiz-mode'); return viewProfiles(); }
  const [r, ...args] = (location.hash.replace(/^#\/?/, '') || 'home').split('/').map(decodeURIComponent);
  if (r !== 'quiz') { QUIZ = null; document.body.classList.remove('quiz-mode'); }
  $('#btnProfile').textContent = P().avatar;
  $$('#nav a').forEach(a => a.classList.toggle('active', a.dataset.r === r || (r === 'level' || r === 'lektion' || r === 'lernen' || r === 'kyrillisch' || r === 'kyr') && a.dataset.r === 'kurs' || r === 'kapitel' && a.dataset.r === 'kultur'));
  (ROUTES[r] || ROUTES.home)(...args);
  VIEW().scrollTop = 0; window.scrollTo(0, 0);
}
window.addEventListener('hashchange', render);

/* Globale Klicks: Vorlesen, Tooltips */
document.addEventListener('click', e => {
  const s = e.target.closest('[data-speak]'); if (s) { e.preventDefault(); e.stopPropagation(); speak(s.dataset.speak); return; }
  const tip = e.target.closest('[data-tip]');
  const tt = $('#tooltip');
  if (tip) { showTip(tip, e); } else tt.hidden = true;
});
document.addEventListener('mouseover', e => { const tip = e.target.closest('[data-tip]'); if (tip && matchMedia('(hover:hover)').matches) showTip(tip, e); });
document.addEventListener('mouseout', e => { if (e.target.closest('[data-tip]') && matchMedia('(hover:hover)').matches) $('#tooltip').hidden = true; });
function showTip(el, e) {
  const tt = $('#tooltip'); tt.innerHTML = el.dataset.tip; tt.hidden = false;
  const r = el.getBoundingClientRect(); const w = tt.offsetWidth, h = tt.offsetHeight;
  tt.style.left = clamp(r.left + r.width / 2 - w / 2, 8, innerWidth - w - 8) + 'px';
  tt.style.top = Math.max(8, r.top - h - 8) + 'px';
}

/* =========================================================
   PROFILE
   ========================================================= */
const AVATARS = ['🦅', '🐺', '🐻', '🦁', '🐉', '⚽', '🏀', '🎮', '🚀', '⚡', '🛡️', '👑', '🎸', '🦊', '🐯', '😎'];
function viewProfiles() {
  setTitle('Srpski sa tatom'); document.body.classList.add('quiz-mode');
  const ps = DB.profiles;
  VIEW().innerHTML = `<div class="profiles">
    <div><div class="big-emoji">🇷🇸</div><h1>Dobrodošli!</h1><p class="muted">Willkommen bei <b>Srpski sa tatom</b> – Serbisch lernen mit Papa.<br>Wer lernt heute?</p></div>
    <div class="profile-grid">
      ${ps.map(p => `<button class="profile-card" data-p="${p.id}"><div class="big-emoji">${p.avatar}</div><b>${esc(p.name)}</b><small class="muted">Level ${playerLevel(p.xp)} · ${p.xp} XP</small></button>`).join('')}
      <button class="profile-card" id="addP"><div class="big-emoji">➕</div><b>Neues Profil</b><small class="muted">z. B. Luka, Sava, Papa</small></button>
    </div>
    ${ps.length === 0 ? `<button class="btn red" id="quick">⚡ Luka &amp; Sava anlegen</button>` : ''}
  </div>`;
  $$('[data-p]').forEach(b => b.onclick = () => { DB.active = b.dataset.p; save(); document.body.classList.remove('quiz-mode'); go('#/home'); });
  $('#addP').onclick = createProfileDialog;
  const q = $('#quick'); if (q) q.onclick = () => { DB.profiles.push(newProfile('Luka', '🦅'), newProfile('Sava', '🐺')); save(); viewProfiles(); };
}
async function createProfileDialog() {
  let av = AVATARS[0];
  const html = `<h2>Neues Profil</h2><label class="small muted">Name</label><input type="text" id="pname" maxlength="20" placeholder="Name" autocomplete="off">
    <p class="small muted mt">Avatar wählen:</p><div class="avatars">${AVATARS.map((a, i) => `<button data-a="${a}" class="${i ? '' : 'on'}">${a}</button>`).join('')}</div>`;
  const pr = modal(html, [{ t: 'Abbrechen', v: false }, { t: 'Anlegen', v: true, c: 'green' }]);
  $$('.avatars [data-a]').forEach(b => b.onclick = () => { $$('.avatars button').forEach(x => x.classList.remove('on')); b.classList.add('on'); av = b.dataset.a; });
  setTimeout(() => $('#pname')?.focus(), 50);
  const nameEl = $('#pname');
  const ok = await pr; const name = (nameEl.value || '').trim();
  if (!ok) return;
  if (!name) { toast('Bitte einen Namen eingeben.'); return createProfileDialog(); }
  const p = newProfile(name, av); DB.profiles.push(p); DB.active = p.id; save(); document.body.classList.remove('quiz-mode'); go('#/home');
}
$('#btnProfile').onclick = () => { DB.active = null; save(); render(); };
$('#btnSettings').onclick = () => go('#/einstellungen');
$('#btnSheets').onclick = () => go('#/blaetter');

/* =========================================================
   START
   ========================================================= */
ROUTES.home = () => {
  const p = P(); setTitle('Srpski sa tatom');
  const rk = rankOf(p.xp), st = streak(), todayXP = p.log[dkey()] || 0, goal = p.settings.goal || 50;
  const nx = nextLesson(); const wk = p.weekly[isoWeek()];
  const pool = learnedPool().length ? learnedPool() : wordsOf(ALL_LESSONS[0]);
  const dayN = Math.floor(Date.now() / 864e5);
  const wod = pool[dayN % pool.length];
  const prov = PROVERBS[dayN % PROVERBS.length];
  const hol = nextHolidays(1)[0];
  const ring = Math.min(1, todayXP / goal), C = 2 * Math.PI * 26;
  let next = '';
  if (nx && nx.levelTest) next = `<a class="item" href="#/level/${nx.levelTest.id}"><div class="ico">🏁</div><div class="txt"><b>Abschlusstest ${nx.levelTest.id}</b><small>Alle Lektionen geschafft – zeig, was du kannst!</small></div><span class="state">›</span></a>`;
  else if (nx) { const ls = lessonState(nx.id); const step = !ls.learn ? '1 · Lernen' : !ls.practice ? '2 · Üben' : '3 · Lektionstest';
    next = `<a class="item" href="#/lektion/${nx.id}"><div class="ico">${nx.icon}</div><div class="txt"><b>${nx.level} · ${esc(nx.title)}</b><small>${esc(nx[LANG()])} — als Nächstes: ${step}</small></div><span class="state">›</span></a>`; }
  else next = `<div class="item"><div class="ico">🏆</div><div class="txt"><b>Alles geschafft!</b><small>Wiederhole mit dem Wochentest und der Blitzrunde.</small></div></div>`;
  VIEW().innerHTML = `
  <div class="card hero">
    <div class="row">
      <div class="big-emoji">${p.avatar}</div>
      <div class="spacer"><h1 class="mb0">Zdravo, ${esc(p.name)}!</h1><div class="muted">${rk.r[2]} Level ${rk.n} · <b>${rk.r[0]}</b> (${rk.r[1]})</div></div>
      <svg width="64" height="64" viewBox="0 0 64 64" aria-label="Tagesziel"><circle cx="32" cy="32" r="26" fill="none" stroke="rgba(255,255,255,.25)" stroke-width="7"/>
        <circle cx="32" cy="32" r="26" fill="none" stroke="#FFD34D" stroke-width="7" stroke-linecap="round" stroke-dasharray="${C}" stroke-dashoffset="${C * (1 - ring)}" transform="rotate(-90 32 32)"/>
        <text x="32" y="30" text-anchor="middle" fill="#fff" font-size="12" font-weight="800">${todayXP}</text><text x="32" y="43" text-anchor="middle" fill="#fff" font-size="9">/${goal} XP</text></svg>
    </div>
    <div class="mt">${progressBar((p.xp - rk.from) / (rk.to - rk.from) * 100)}</div>
    <div class="row small mt"><span>⭐ ${p.xp} XP</span><span class="spacer"></span><span>🔥 ${st} ${st === 1 ? 'Tag' : 'Tage'} Serie</span></div>
  </div>
  <div class="section-title"><h2>Weiterlernen</h2></div>
  ${next}
  <div class="grid g2 mt">
    <div class="card">
      <div class="row"><div class="big-emoji">📝</div><div class="spacer"><h3 class="mb0">Wochentest ${isoWeek().split('-W')[1]}. KW</h3>
      <small class="muted">${wk ? `Erledigt · Bestwert <b>${wk.best} %</b> (${wk.tries}×)` : 'Diese Woche noch offen'}</small></div></div>
      <a class="btn ${wk ? 'ghost' : 'red'} block mt" href="#/wochentest">${wk ? 'Nochmal versuchen' : 'Jetzt starten'}</a>
    </div>
    <div class="card">
      <small class="muted">Reč dana · Wort des Tages</small>
      <div class="row"><h2 class="mb0">${esc(wod.sr)}</h2>${spBtn(wod.sr)}</div>
      ${p.settings.cyr ? `<div class="cyr muted">${esc(toCyr(wod.sr))}</div>` : ''}
      <div>${esc(T(wod))}</div>
    </div>
    <div class="card">
      <small class="muted">Poslovica · Sprichwort</small>
      <p class="proverb mb0">„${esc(prov[0])}“</p><p class="small muted mb0">${esc(LANG() === 'de' ? prov[1] : prov[2])}</p>
    </div>
    <a class="card" href="#/spass" style="text-decoration:none;color:inherit">
      <small class="muted">Nächster Feiertag</small>
      <h3 class="mb0">🗓️ ${esc(hol.name)}</h3><div class="small">${hol.date.toLocaleDateString('de-DE', { weekday: 'long', day: 'numeric', month: 'long' })} · ${hol.days === 0 ? '<b>heute!</b>' : `in ${hol.days} Tagen`}</div><div class="small muted">${esc(hol.de)}</div>
    </a>
  </div>
  <div class="grid g3 mt">
    <a class="btn ghost" href="#/kyrillisch">🔤 Kyrillisch</a>
    <a class="btn ghost" href="#/blitz">⚡ Blitzrunde</a>
    <a class="btn ghost" href="#/blaetter">📄 Arbeitsblätter</a>
  </div>`;
};
function nextHolidays(n = 5) {
  const now = new Date(); now.setHours(0, 0, 0, 0); const out = [];
  for (const y of [now.getFullYear(), now.getFullYear() + 1]) {
    HOLIDAYS.forEach(h => out.push({ ...h, date: new Date(y, h.m - 1, h.d) }));
    const e = orthodoxEaster(y); out.push({ name: 'Vaskrs', de: 'Orthodoxes Ostern – „Hristos vaskrse!“', date: e });
    const vp = new Date(e); vp.setDate(vp.getDate() - 2); out.push({ name: 'Veliki petak', de: 'Karfreitag – Ostereier werden gefärbt', date: vp });
  }
  return out.filter(h => h.date >= now).sort((a, b) => a.date - b.date).slice(0, n).map(h => ({ ...h, days: Math.round((h.date - now) / 864e5) }));
}

/* =========================================================
   KURS
   ========================================================= */
ROUTES.kurs = () => {
  setTitle('Sprachkurs');
  const p = P();
  const cyrDone = CYR_GROUPS.filter(g => p.cyr[g.id]?.passed).length;
  VIEW().innerHTML = `
  <h1>Učimo srpski 🇷🇸</h1>
  <p class="muted">Schritt für Schritt von A1 bis B2. Jede Lektion: <b>Lernen → Üben → Test</b>. Ab 70 % im Test geht's weiter.</p>
  <div class="list">
  ${LEVELS.map(L => {
    const done = L.lessons.filter(l => p.lessons[l.id]?.passed).length, open = levelUnlocked(L.id), lp = p.levels[L.id];
    return `<a class="item ${open ? '' : 'locked'}" href="#/level/${L.id}">
      <div class="lvl-badge" style="background:${L.color}">${L.id}</div>
      <div class="txt"><b>${L.icon} ${L.title}</b><small>${L.sub} · ${done}/${L.lessons.length} Lektionen${lp?.passed ? ' · ✅ Abschluss ' + lp.best + ' %' : ''}</small>
      <div class="mt">${progressBar(done / L.lessons.length * 100)}</div></div>
      <span class="state">${open ? '›' : '🔒'}</span></a>`;
  }).join('')}
  </div>
  <div class="section-title"><h2>Zusatzkurs</h2></div>
  <a class="item" href="#/kyrillisch"><div class="ico cyr">Ћ</div><div class="txt"><b>Ćirilica – Kyrillisch</b><small>${cyrDone}/${CYR_GROUPS.length} Gruppen · freiwillig, in kleinen Schritten</small><div class="mt">${progressBar(cyrDone / CYR_GROUPS.length * 100)}</div></div><span class="state">›</span></a>`;
};

ROUTES.level = Lid => {
  const L = levelById(Lid); if (!L) return go('#/kurs');
  const p = P(); setTitle(`Niveau ${L.id}`, '#/kurs');
  if (!levelUnlocked(L.id)) {
    VIEW().innerHTML = `<div class="card center"><div class="big-emoji">🔒</div><h2>${L.id} ist noch gesperrt</h2><p class="muted">Bestehe zuerst den Abschlusstest von ${LEVELS[LEVELS.indexOf(L) - 1].id}. Pö a pö – Schritt für Schritt! 💪</p><a class="btn" href="#/kurs">Zurück zum Kurs</a></div>`; return;
  }
  const lt = p.levels[L.id];
  VIEW().innerHTML = `
  <div class="row"><div class="lvl-badge" style="background:${L.color}">${L.id}</div><div><h1 class="mb0">${L.title}</h1><div class="muted">${L.sub}</div></div></div>
  <div class="list mt">
    ${L.lessons.map(l => { const s = p.lessons[l.id] || {}; const open = lessonUnlocked(l);
      const st = s.passed ? `✅` : open ? (s.learn ? '▶️' : '🆕') : '🔒';
      return `<a class="item ${open ? '' : 'locked'}" href="#/lektion/${l.id}"><div class="ico">${l.icon}</div><div class="txt"><b>${esc(l.title)}</b><small>${esc(l[LANG()])} · ${l.words.length} Wörter${s.best ? ` · Bestwert ${s.best} %` : ''}</small></div><span class="state">${st}</span></a>`; }).join('')}
  </div>
  <div class="card mt">
    <div class="row"><div class="big-emoji">🏁</div><div class="spacer"><h3 class="mb0">Abschlusstest ${L.id}</h3><small class="muted">20 Aufgaben aus allen Lektionen · ab 75 % bestanden · beliebig oft wiederholbar</small></div></div>
    ${lt?.passed ? `<p class="chip ok mt">✅ Bestanden · Bestwert ${lt.best} %</p>` : lt?.best ? `<p class="chip mt">Bisher bester Versuch: ${lt.best} %</p>` : ''}
    <div class="row wrap mt">
      <button class="btn red" id="lvTest" ${levelTestUnlocked(L) ? '' : 'disabled'}>${levelTestUnlocked(L) ? 'Abschlusstest starten' : '🔒 Erst alle Lektionen bestehen'}</button>
      ${lt?.passed ? `<button class="btn gold" id="cert">🎓 Urkunde (PDF)</button>` : ''}
    </div>
  </div>`;
  const b = $('#lvTest'); if (b) b.onclick = () => startLevelTest(L);
  const c = $('#cert'); if (c) c.onclick = () => certificatePdf(L);
};

ROUTES.lektion = id => {
  const l = lessonById(id); if (!l) return go('#/kurs');
  setTitle(`${l.level} · ${l.title}`, `#/level/${l.level}`);
  if (!lessonUnlocked(l)) { VIEW().innerHTML = `<div class="card center"><div class="big-emoji">🔒</div><h2>Noch gesperrt</h2><p class="muted">Bestehe zuerst die vorherige Lektion.</p><a class="btn" href="#/level/${l.level}">Zurück</a></div>`; return; }
  const s = lessonState(l.id), canPractice = s.learn || unlockAll(), canTest = s.practice > 0 || unlockAll();
  const cyrOn = P().settings.cyr;
  VIEW().innerHTML = `
  <div class="row"><div class="big-emoji">${l.icon}</div><div><h1 class="mb0">${esc(l.title)}</h1><div class="muted">${esc(l[LANG()])}</div></div></div>
  <div class="tip mt">💡 ${l.tip}</div>
  <div class="list mt">
    <button class="item" id="s1"><div class="ico">📖</div><div class="txt"><b>1 · Lernen</b><small>${l.words.length} Wörter mit Karteikarten</small></div><span class="state">${s.learn ? '✅' : '›'}</span></button>
    <button class="item ${canPractice ? '' : 'locked'}" id="s2"><div class="ico">🎯</div><div class="txt"><b>2 · Üben</b><small>11 abwechslungsreiche Aufgaben ${s.practice ? `· ${s.practice}× geübt` : ''}</small></div><span class="state">${canPractice ? (s.practice ? '✅' : '›') : '🔒'}</span></button>
    <button class="item ${canTest ? '' : 'locked'}" id="s3"><div class="ico">🏅</div><div class="txt"><b>3 · Lektionstest</b><small>12 Aufgaben · ab 70 % bestanden ${s.best ? `· Bestwert ${s.best} %` : ''}</small></div><span class="state">${canTest ? (s.passed ? '✅' : '›') : '🔒'}</span></button>
  </div>
  <details class="card mt"><summary><b>📋 Alle Wörter dieser Lektion</b></summary>
    <div class="list mt">${wordsOf(l).map(w => `<div class="row" style="border-bottom:1px solid var(--line);padding:6px 0"><div class="spacer"><b>${esc(w.sr)}</b>${cyrOn ? ` <span class="cyr muted">· ${esc(toCyr(w.sr))}</span>` : ''}<br><small class="muted">${esc(w.de)} · ${esc(w.en)}</small></div>${mBox(w.id)}${spBtn(w.sr)}</div>`).join('')}</div>
  </details>
  <a class="btn ghost block" href="#/blaetter/${l.id}">📄 Arbeitsblatt zu dieser Lektion (PDF)</a>`;
  $('#s1').onclick = () => go(`#/lernen/${l.id}`);
  $('#s2').onclick = () => canPractice ? startLessonQuiz(l, 'practice') : toast('Erst lernen, dann üben 😉');
  $('#s3').onclick = () => canTest ? startLessonQuiz(l, 'test') : toast('Übe zuerst mindestens einmal.');
};
function mBox(id) { const b = P().words[id] || 0; const lab = b >= 3 ? ['🟢', 'sicher'] : b >= 1 ? ['🟡', 'in Arbeit'] : ['⚪', 'neu']; return `<span title="${lab[1]}" style="margin-right:6px">${lab[0]}</span>`; }

/* ---------- Karteikarten ---------- */
ROUTES.lernen = id => {
  const l = lessonById(id); if (!l || !lessonUnlocked(l)) return go('#/kurs');
  setTitle(`Lernen · ${l.title}`, `#/lektion/${id}`);
  const ws = wordsOf(l); let i = 0; const cyrOn = P().settings.cyr;
  const draw = () => {
    const w = ws[i];
    VIEW().innerHTML = `
    <div class="qtop"><div class="bar"><i style="width:${(i + 1) / ws.length * 100}%"></i></div><span class="qcount">${i + 1}/${ws.length}</span></div>
    <div class="flash-wrap">
      <div class="flash" id="card" role="button" aria-label="Karte umdrehen">
        <div class="face front"><div class="word">${esc(w.sr)}</div>${cyrOn ? `<div class="cyrw cyr">${esc(toCyr(w.sr))}</div>` : ''}<div class="mt">${spBtn(w.sr)}</div><div class="hint">Tippen zum Umdrehen</div></div>
        <div class="face back"><div class="word">${esc(w.de)}</div><div class="muted mt">🇬🇧 ${esc(w.en)}</div><div class="mt"><b>${esc(w.sr)}</b></div></div>
      </div>
      <div class="row mt">
        <button class="btn ghost" id="prev" ${i ? '' : 'disabled'}>‹ Zurück</button><span class="spacer"></span>
        ${i < ws.length - 1 ? `<button class="btn" id="next">Weiter ›</button>` : `<button class="btn green" id="done">✅ Fertig!</button>`}
      </div>
      <p class="small muted center mt">Tipp: Sag jedes Wort laut nach – so merkst du es dir besser! 🗣️</p>
    </div>`;
    $('#card').onclick = e => { if (!e.target.closest('[data-speak]')) $('#card').classList.toggle('flip'); };
    $('#prev').onclick = () => { i--; draw(); };
    const n = $('#next'); if (n) n.onclick = () => { i++; draw(); };
    const d = $('#done'); if (d) d.onclick = () => {
      const s = lessonState(l.id); if (!s.learn) { s.learn = true; addXP(15); toast('+15 XP · Jetzt geht\'s ans Üben! 🎯'); }
      save(); checkBadges(); go(`#/lektion/${l.id}`);
    };
  };
  draw();
};

/* =========================================================
   AUFGABEN-GENERATOR
   ========================================================= */
function distinctPick(pool, n, keyFn, exclude) {
  const seen = new Set(exclude.map(x => x.toLowerCase())); const out = [];
  for (const it of shuffle(pool)) { const k = keyFn(it); if (!k || seen.has(k.toLowerCase())) continue; seen.add(k.toLowerCase()); out.push(k); if (out.length >= n) break; }
  return out;
}
function cyrReadable(sr, known) { const c = toCyr(sr); return [...c.replace(/[\s?!.,]/g, '')].every(ch => known.has(ch)); }
function makeTask(type, item, pool, extra = {}) {
  const tr = T(item ?? {});
  switch (type) {
    case 'mc_sr': return { type, label: 'Was bedeutet …?', q: item.sr, speakQ: item.sr, cyrQ: true, answer: tr, options: shuffle([tr, ...distinctPick(pool, 3, T, [tr])]), wid: item.id };
    case 'mc_tr': return { type, label: 'Wie sagt man auf Serbisch …?', q: tr, answer: item.sr, options: shuffle([item.sr, ...distinctPick(pool, 3, w => w.sr, [item.sr])]), wid: item.id };
    case 'type': return { type, label: 'Schreib auf Serbisch (Latein):', q: tr, answer: item.sr, wid: item.id };
    case 'listen': return { type, label: 'Hör zu – welches Wort ist das?', q: '🔊', speakQ: item.sr, autoSpeak: true, answer: item.sr, options: shuffle([item.sr, ...distinctPick(pool, 3, w => w.sr, [item.sr])]), wid: item.id };
    case 'cyr': { const known = extra.known; const cand = pool.filter(w => cyrReadable(w.sr, known));
      return { type, label: 'Lies das kyrillische Wort:', q: toCyr(item.sr), cyrBig: true, answer: item.sr, options: shuffle([item.sr, ...distinctPick(cand.length >= 4 ? cand : pool, 3, w => w.sr, [item.sr])]), wid: item.id }; }
    case 'cloze': return { type, label: 'Setze das richtige Wort ein:', q: item.gap, sub: item[LANG()], answer: item.ans, options: shuffle([item.ans, ...item.dis]), full: item.full };
    case 'sent': { const opts = shuffle([item[LANG()], ...distinctPick(pool, 3, s => s[LANG()], [item[LANG()]])]);
      return { type, label: 'Was bedeutet der Satz?', q: item.full, sent: true, speakQ: item.full, answer: item[LANG()], options: opts }; }
    case 'match': { const items = shuffle(pool).slice(0, 5); const uniq = []; const seenL = new Set(), seenR = new Set();
      for (const w of items) { if (seenL.has(w.sr) || seenR.has(T(w))) continue; seenL.add(w.sr); seenR.add(T(w)); uniq.push(w); }
      return { type, label: 'Finde die Paare!', q: 'Tippe links und rechts das Passende an.', pairs: uniq.map(w => [w.sr, T(w), w.id]), answer: uniq.map(w => `${w.sr} = ${T(w)}`).join(', ') }; }
  }
}
/* Mischplan: [Typ, Anzahl] */
function buildTasks(words, sents, plan, opts = {}) {
  const tasks = []; const known = knownCyrLetters();
  const typeable = words.filter(w => w.sr.length <= 22);
  const weightPick = (arr, used) => {
    const free = arr.filter(w => !used.has(w.id)); const src = free.length ? free : arr;
    if (!opts.weighted) return pick(src);
    const ws = src.map(w => 6 - Math.min(5, P().words[w.id] || 0)); let r = Math.random() * ws.reduce((a, b) => a + b, 0);
    for (let i = 0; i < src.length; i++) { r -= ws[i]; if (r <= 0) return src[i]; } return src[src.length - 1];
  };
  const used = new Set(), usedS = new Set();
  for (let [type, n] of plan) {
    for (let k = 0; k < n; k++) {
      let t = type;
      if (t === 'sent' && sents.length < 4) t = 'cloze';
      if ((t === 'cloze' || t === 'sent') && !sents.length) t = 'mc_sr';
      if (t === 'listen' && !VOICE) t = 'mc_sr';
      if (t === 'cyr') { const cand = words.filter(w => cyrReadable(w.sr, known)); if (!P().settings.cyr || cand.length < 1) t = 'mc_tr'; else { const w = weightPick(cand, used); used.add(w.id); tasks.push(makeTask('cyr', w, words, { known })); continue; } }
      if (t === 'cloze' || t === 'sent') { const free = sents.filter(s => !usedS.has(s.id)); const s = pick(free.length ? free : sents); usedS.add(s.id); tasks.push(makeTask(t, s, sents)); continue; }
      if (t === 'match') { if (words.length >= 4) tasks.push(makeTask('match', null, words)); continue; }
      const src = t === 'type' ? typeable : words; const w = weightPick(src, used); used.add(w.id);
      tasks.push(makeTask(t, w, words));
    }
  }
  return tasks;
}
const PLAN_PRACTICE = [['mc_sr', 2], ['listen', 1], ['mc_tr', 2], ['match', 1], ['cyr', 1], ['cloze', 2], ['type', 1], ['sent', 1]];
const PLAN_TEST = [['mc_sr', 2], ['mc_tr', 2], ['match', 1], ['cloze', 3], ['sent', 1], ['type', 3]];
const PLAN_LEVEL = [['mc_sr', 4], ['mc_tr', 4], ['cloze', 5], ['sent', 2], ['type', 5]];
const PLAN_WEEK = [['mc_sr', 4], ['mc_tr', 4], ['cyr', 1], ['cloze', 2], ['type', 4]];

function startLessonQuiz(l, mode) {
  const tasks = buildTasks(wordsOf(l), sentsOf(l), mode === 'test' ? PLAN_TEST : PLAN_PRACTICE);
  startQuiz({ title: `${mode === 'test' ? 'Lektionstest' : 'Üben'} · ${l.title}`, mode, lesson: l.id, tasks, pass: mode === 'test' ? 70 : null, back: `#/lektion/${l.id}` });
}
function startLevelTest(L) {
  let ws = [], ss = []; L.lessons.forEach(l => { ws = ws.concat(wordsOf(l)); ss = ss.concat(sentsOf(l)); });
  startQuiz({ title: `Abschlusstest ${L.id}`, mode: 'level', level: L.id, tasks: buildTasks(ws, ss, PLAN_LEVEL), pass: 75, back: `#/level/${L.id}` });
}
ROUTES.wochentest = () => {
  const pool = learnedPool();
  if (pool.length < 8) {
    setTitle('Wochentest', '#/home');
    VIEW().innerHTML = `<div class="card center"><div class="big-emoji">📝</div><h2>Wochentest</h2><p class="muted">Der Wochentest fragt Wörter aus allen Lektionen ab, die du schon gelernt hast. Lerne zuerst mindestens eine Lektion (Schritt 1).</p><a class="btn" href="#/kurs">Zum Kurs</a></div>`; return;
  }
  startQuiz({ title: `Wochentest · KW ${isoWeek().split('-W')[1]}`, mode: 'weekly', tasks: buildTasks(pool, learnedSents(), PLAN_WEEK, { weighted: true }), pass: null, back: '#/home' });
};

/* =========================================================
   QUIZ-ABLAUF
   ========================================================= */
function startQuiz(cfg) {
  QUIZ = Object.assign({ i: 0, score: 0, items: [], started: Date.now(), answered: false }, cfg);
  QUIZ.tasks = QUIZ.tasks.filter(Boolean);
  if (location.hash === '#/quiz') render(); else location.hash = '#/quiz';
}
ROUTES.quiz = () => {
  if (!QUIZ) return go('#/home');
  if (QUIZ.finished) { const b = QUIZ.back || '#/home'; QUIZ = null; return go(b); }
  document.body.classList.add('quiz-mode'); setTitle(QUIZ.title);
  if (QUIZ.i >= QUIZ.tasks.length) return finishQuiz();
  drawTask();
};
function quitQuiz() {
  confirmBox('Übung wirklich abbrechen? Der Fortschritt dieser Runde geht verloren.', 'Abbrechen', 'Weitermachen').then(y => { if (y) { const b = QUIZ.back; QUIZ = null; go(b || '#/home'); } });
}
function drawTask() {
  const q = QUIZ, t = q.tasks[q.i]; q.answered = false;
  const cyrOn = P().settings.cyr;
  let body = '';
  const qHtml = t.type === 'cloze' ? esc(t.q).replace('___', '<span class="gap">&nbsp;?&nbsp;</span>') : esc(t.q);
  const prompt = `<div class="qprompt"><div class="label">${t.label}</div>
    <div class="q ${t.sent || t.type === 'cloze' ? 'sent' : ''} ${t.cyrBig ? 'cyr' : ''}" ${t.cyrBig ? 'style="font-size:2.4rem"' : ''}>${qHtml}</div>
    ${t.cyrQ && cyrOn ? `<div class="sub cyr">${esc(toCyr(t.q))}</div>` : ''}
    ${t.sub ? `<div class="sub">${esc(t.sub)}</div>` : ''}
    ${t.speakQ && VOICE ? `<div class="mt">${spBtn(t.speakQ)}</div>` : ''}</div>`;
  if (t.options) body = `<div class="opts">${t.options.map((o, i) => `<button class="opt ${t.cyrOpts ? 'cyr' : ''}" data-o="${i}">${esc(o)}</button>`).join('')}</div>`;
  else if (t.type === 'type') body = `<div class="typebox"><input type="text" id="tin" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="Antwort eintippen …" enterkeyhint="done">
      <div class="keys">${['č', 'ć', 'š', 'ž', 'đ', 'dž'].map(k => `<button data-k="${k}">${k}</button>`).join('')}</div>
      <button class="btn block" id="chk">Prüfen</button></div>`;
  else if (t.type === 'match') {
    const L = shuffle(t.pairs.map((p, i) => [p[0], i])), R = shuffle(t.pairs.map((p, i) => [p[1], i]));
    body = `<div class="opts match">${L.map((l, k) => `<button class="opt" data-l="${l[1]}">${esc(l[0])}</button><button class="opt" data-r="${R[k][1]}">${esc(R[k][0])}</button>`).join('')}</div>`;
  }
  VIEW().innerHTML = `<div class="qtop"><button class="qclose" id="qx" aria-label="Abbrechen">✕</button><div class="bar"><i style="width:${q.i / q.tasks.length * 100}%"></i></div><span class="qcount">${q.i + 1}/${q.tasks.length}</span></div>
    <div class="qbody">${prompt}<div id="ans">${body}</div></div><div id="fb"></div>`;
  $('#qx').onclick = quitQuiz;
  if (t.autoSpeak) setTimeout(() => speak(t.speakQ), 300);
  if (t.options) $$('[data-o]').forEach(b => b.onclick = () => answerMC(+b.dataset.o));
  if (t.type === 'type') {
    const inp = $('#tin'); setTimeout(() => inp.focus(), 60);
    $$('[data-k]').forEach(b => b.onclick = () => { const s = inp.selectionStart ?? inp.value.length; inp.value = inp.value.slice(0, s) + b.dataset.k + inp.value.slice(inp.selectionEnd ?? s); inp.focus(); inp.setSelectionRange(s + b.dataset.k.length, s + b.dataset.k.length); });
    $('#chk').onclick = answerType;
    inp.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); e.stopPropagation(); answerType(); } };
  }
  if (t.type === 'match') setupMatch(t);
}
function record(t, given, ok, note) {
  const q = QUIZ; q.answered = true; if (ok) q.score++;
  q.items.push({ q: t.type === 'match' ? 'Paare zuordnen' : (t.type === 'cloze' ? t.q : t.q === '🔊' ? '(Hörübung) ' + t.speakQ : t.q), given, correct: t.answer, ok, kind: t.type });
  if (t.wid) { const w = P().words; w[t.wid] = ok ? Math.min(5, (w[t.wid] || 0) + 1) : Math.max(0, (w[t.wid] || 0) - 2); }
  beep(ok);
  const praise = ['Bravo! 👏', 'Odlično! 🌟', 'Super! 💪', 'Tačno! ✅', 'Svaka čast! 🦅', 'Sjajno! ✨'];
  const fb = $('#fb');
  fb.innerHTML = `<div class="feedback ${ok ? 'ok' : 'bad'}"><b class="t">${ok ? pick(praise) : 'Nije tačno 😕'}</b>
    ${note ? `<div class="small">${note}</div>` : ''}
    ${!ok ? `<div>Richtig: <b>${esc(t.answer)}</b>${t.full ? `<br><small class="muted">${esc(t.full)}</small>` : ''}</div>` : (t.full ? `<div class="small">${esc(t.full)}</div>` : '')}
    <button class="btn ${ok ? 'green' : 'red'} block" id="nxt">${q.i + 1 < q.tasks.length ? 'Weiter ›' : 'Ergebnis ansehen'}</button></div>`;
  const nb = $('#nxt'); nb.focus({ preventScroll: true }); nb.onclick = nextTask;
  fb.scrollIntoView({ behavior: 'smooth', block: 'end' });
}
function nextTask() { QUIZ.i++; save(); ROUTES.quiz(); }
document.addEventListener('keydown', e => {
  if (!QUIZ || !document.body.classList.contains('quiz-mode')) return;
  if (QUIZ.answered && e.key === 'Enter' && e.target.tagName !== 'BUTTON') { e.preventDefault(); $('#nxt')?.click(); return; }
  const t = QUIZ.tasks[QUIZ.i]; if (!QUIZ.answered && t?.options && /^[1-4]$/.test(e.key)) answerMC(+e.key - 1);
});
function answerMC(i) {
  const q = QUIZ; if (q.answered) return; const t = q.tasks[q.i]; const given = t.options[i]; const ok = given === t.answer;
  $$('[data-o]').forEach((b, k) => { b.disabled = true; if (t.options[k] === t.answer) b.classList.add('ok'); else if (k === i) b.classList.add('bad'); });
  record(t, given, ok);
}
function answerType() {
  const q = QUIZ; if (q.answered) return; const t = q.tasks[q.i]; const inp = $('#tin'); const given = inp.value.trim();
  if (!given) { toast('Bitte eine Antwort eintippen.'); return; }
  const r = checkTyped(given, t.answer); inp.disabled = true; $('#chk').disabled = true;
  inp.classList.add(r ? 'ok' : 'bad');
  record(t, given, !!r, r === 'almost' ? `Fast perfekt! Achte auf die Häkchen: <b>${esc(t.answer)}</b>` : '');
}
function setupMatch(t) {
  let selL = null, selR = null, mistakes = 0, left = t.pairs.length;
  const tryPair = () => {
    if (selL == null || selR == null) return;
    const bl = $(`[data-l="${selL}"]`), br = $(`[data-r="${selR}"]`);
    if (selL === selR) { bl.classList.add('ok'); br.classList.add('ok'); bl.disabled = br.disabled = true; beep(true);
      const w = P().words; const id = t.pairs[selL][2]; if (id) w[id] = Math.min(5, (w[id] || 0) + 1);
      setTimeout(() => { bl.classList.add('gone'); br.classList.add('gone'); }, 350); left--; }
    else { mistakes++; bl.classList.add('bad'); br.classList.add('bad'); beep(false); setTimeout(() => { bl.classList.remove('bad', 'sel'); br.classList.remove('bad', 'sel'); }, 500); }
    bl.classList.remove('sel'); br.classList.remove('sel'); selL = selR = null;
    if (!left) setTimeout(() => record({ ...t, wid: null }, mistakes ? `${mistakes} Fehler` : 'alles richtig', mistakes <= 1, mistakes ? `${mistakes} Fehlversuch${mistakes > 1 ? 'e' : ''}${mistakes <= 1 ? ' – zählt trotzdem!' : ''}` : 'Fehlerfrei! 🎯'), 400);
  };
  $$('[data-l]').forEach(b => b.onclick = () => { $$('[data-l]').forEach(x => x.classList.remove('sel')); b.classList.add('sel'); selL = +b.dataset.l; tryPair(); });
  $$('[data-r]').forEach(b => b.onclick = () => { $$('[data-r]').forEach(x => x.classList.remove('sel')); b.classList.add('sel'); selR = +b.dataset.r; tryPair(); });
}
function finishQuiz() {
  const q = QUIZ, p = P(); const total = q.tasks.length, pct = total ? Math.round(q.score / total * 100) : 0;
  let xp = q.score * 10, msg = '', passed = null;
  if (q.mode === 'practice') { const s = lessonState(q.lesson); s.practice++; }
  if (q.mode === 'test') { const s = lessonState(q.lesson); s.best = Math.max(s.best, pct); passed = pct >= q.pass; if (passed && !s.passed) { s.passed = true; xp += 50; msg = '🔓 Nächste Lektion freigeschaltet!'; } }
  if (q.mode === 'level') { const s = p.levels[q.level] || (p.levels[q.level] = { best: 0, passed: false, tries: 0 }); s.tries++; s.best = Math.max(s.best, pct); passed = pct >= q.pass; if (passed && !s.passed) { s.passed = true; s.date = dkey(); xp += 200; msg = `🎓 Niveau ${q.level} abgeschlossen! Deine Urkunde wartet.`; } }
  if (q.mode === 'weekly') { const k = isoWeek(); const w = p.weekly[k] || (p.weekly[k] = { best: 0, tries: 0, scores: [] }); w.tries++; w.best = Math.max(w.best, pct); w.scores.push(pct); if (w.tries === 1) xp += 30; }
  if (q.mode === 'cyr') { const g = p.cyr[q.group] || (p.cyr[q.group] = { best: 0, passed: false }); g.best = Math.max(g.best, pct); passed = pct >= q.pass; if (passed && !g.passed) { g.passed = true; xp += 30; msg = '🔓 Nächste Buchstabengruppe freigeschaltet!'; } }
  if (q.mode === 'culture') { const c = p.culture[q.chapter] || (p.culture[q.chapter] = { best: 0, passed: false, read: true }); c.best = Math.max(c.best, pct); passed = pct >= q.pass; if (passed && !c.passed) { c.passed = true; xp += 25; } }
  if (q.mode === 'blitz') { xp = q.score * 5; if (q.score > p.blitzBest) { p.blitzBest = q.score; msg = '🏆 Neuer Rekord!'; } }
  if (pct === 100 && total >= 8 && q.mode !== 'practice') p.perfect = true;
  addXP(xp);
  const res = { id: 'r' + Date.now(), title: q.title, mode: q.mode, date: new Date().toISOString(), score: q.score, total, pct, passed, items: q.items };
  if (q.mode !== 'blitz') { p.results.unshift(res); p.results = p.results.slice(0, 40); }
  save(); checkBadges();
  const stars = pct >= 90 ? 3 : pct >= 75 ? 2 : pct >= 50 ? 1 : 0;
  if (passed || pct >= 90) confetti();
  const wrong = q.items.filter(i => !i.ok);
  const back = q.back || '#/home'; const again = q.again;
  VIEW().innerHTML = `<div class="card center">
    <div class="stars">${'⭐'.repeat(stars)}${'☆'.repeat(3 - stars)}</div>
    <div class="result-score">${q.mode === 'blitz' ? q.score : pct + ' %'}</div>
    <p class="muted">${q.mode === 'blitz' ? 'richtige Antworten in 60 Sekunden' : `${q.score} von ${total} richtig`}</p>
    ${passed === true ? `<p class="chip ok">✅ Bestanden!</p>` : passed === false ? `<p class="chip">Noch nicht bestanden – ab ${q.pass} % geht's weiter. Du schaffst das! 💪</p>` : ''}
    ${msg ? `<p><b>${msg}</b></p>` : ''}
    <p>+${xp} XP</p>
    <div class="row wrap" style="justify-content:center">
      <button class="btn" id="again">🔁 Nochmal</button>
      <a class="btn ghost" href="${back}">Weiter</a>
      ${q.mode !== 'blitz' ? `<button class="btn ghost" id="rpdf">📄 Ergebnis als PDF</button>` : ''}
      ${q.mode === 'level' && passed ? `<button class="btn gold" id="cert">🎓 Urkunde</button>` : ''}
    </div></div>
    ${wrong.length ? `<div class="card mistakes"><h3>Das üben wir nochmal:</h3>${wrong.map(w => `<div class="m"><b>${esc(w.q)}</b><br>Deine Antwort: <span style="color:var(--bad)">${esc(w.given)}</span> · Richtig: <span style="color:var(--ok)"><b>${esc(w.correct)}</b></span></div>`).join('')}</div>` : ''}`;
  $('#again').onclick = () => { if (again) again(); else if (q.mode === 'test' || q.mode === 'practice') startLessonQuiz(lessonById(q.lesson), q.mode); else if (q.mode === 'level') startLevelTest(levelById(q.level)); else if (q.mode === 'weekly') { QUIZ = null; ROUTES.wochentest(); } };
  const rp = $('#rpdf'); if (rp) rp.onclick = () => resultPdf(res);
  const c = $('#cert'); if (c) c.onclick = () => certificatePdf(levelById(q.level));
  q.finished = true;
}

/* =========================================================
   KYRILLISCH
   ========================================================= */
ROUTES.kyrillisch = () => {
  setTitle('Ćirilica', '#/kurs');
  const p = P(), known = knownCyrLetters();
  VIEW().innerHTML = `
  <h1>Ćirilica <span class="cyr">· Ћирилица</span></h1>
  <p class="muted">Serbisch kann man mit zwei Alphabeten schreiben. Die Kyrilliza ist die offizielle Schrift Serbiens – und mit diesem Zusatzkurs lernst du sie ganz entspannt in 5 kleinen Gruppen.</p>
  <div class="card"><div class="toggle"><div><b>Kyrillisch in Lektionen einblenden</b><br><small class="muted">Zeigt Wörter zusätzlich kyrillisch und mischt Lese-Aufgaben mit bereits gelernten Buchstaben ein.</small></div>
    <label class="switch"><input type="checkbox" id="cyrT" ${p.settings.cyr ? 'checked' : ''}><span></span></label></div></div>
  <div class="list">
    ${CYR_GROUPS.map((g, i) => { const s = p.cyr[g.id]; const open = cyrGroupUnlocked(i);
      return `<a class="item ${open ? '' : 'locked'}" href="#/kyr/${i}"><div class="ico cyr">${g.letters[0][0]}</div><div class="txt"><b>Gruppe ${i + 1}: ${g.title}</b><small class="cyr">${g.letters.map(l => l[0]).join(' ')}</small>${s?.best ? `<small> · Bestwert ${s.best} %</small>` : ''}</div><span class="state">${s?.passed ? '✅' : open ? '›' : '🔒'}</span></a>`; }).join('')}
  </div>
  <div class="section-title"><h2>Azbuka – alle 30 Buchstaben</h2></div>
  <div class="card"><div class="azbuka">${AZBUKA.map(c => `<div class="${known.has(c) ? 'known' : ''}"><b class="cyr">${c} ${c.toLowerCase()}</b><small>${esc(C2L[c.toLowerCase()])}</small></div>`).join('')}</div>
  <p class="small muted mt">Grün = schon gelernt. Reihenfolge nach Vuk Karadžić: А Б В Г Д Ђ …</p></div>
  <div class="card"><h3>🔁 Umwandler: Latein → Kyrillisch</h3><input type="text" id="conv" placeholder="z. B. Luka i Sava" autocomplete="off"><p class="cyr" id="convOut" style="font-size:1.6rem;min-height:2rem"></p></div>`;
  $('#cyrT').onchange = e => { p.settings.cyr = e.target.checked; save(); toast(e.target.checked ? 'Kyrillisch eingeblendet ✅' : 'Kyrillisch ausgeblendet'); };
  $('#conv').oninput = e => { $('#convOut').textContent = toCyr(e.target.value); };
};
ROUTES.kyr = idx => {
  const i = +idx, g = CYR_GROUPS[i]; if (!g) return go('#/kyrillisch');
  setTitle(`Ćirilica · Gruppe ${i + 1}`, '#/kyrillisch');
  if (!cyrGroupUnlocked(i)) { VIEW().innerHTML = `<div class="card center"><div class="big-emoji">🔒</div><h2>Noch gesperrt</h2><p class="muted">Bestehe zuerst Gruppe ${i}.</p><a class="btn" href="#/kyrillisch">Zurück</a></div>`; return; }
  const ex = l => g.words.find(w => w.toLowerCase().includes(l[2])) || '';
  VIEW().innerHTML = `<h1>${g.title}</h1><div class="tip">${g.info}</div>
  <div class="letters mt">${g.letters.map(l => { const w = ex(l); return `<div class="letter"><div class="L cyr">${l[0]} ${l[1]}</div><div class="lat">${esc(l[2])}</div>${w ? `<small class="cyr">${esc(toCyr(w))}</small><br><small class="muted">${esc(w)}</small>` : ''}</div>`; }).join('')}</div>
  <div class="card mt"><h3>Wörter zum Lesen</h3><p class="small muted">Tippe ein Wort an, um die Lösung zu sehen.</p>
    <div class="words-chips">${g.words.map(w => `<button class="wchip cyr" data-rev="${esc(w)}" style="font-size:1.25rem">${esc(toCyr(w))}</button>`).join('')}</div></div>
  <button class="btn red block" id="go">Übung &amp; Test starten (ab 80 %)</button>`;
  $$('[data-rev]').forEach(b => b.onclick = () => { b.innerHTML = `${esc(toCyr(b.dataset.rev))} = <b style="font-family:inherit">${esc(b.dataset.rev)}</b>`; });
  $('#go').onclick = () => startCyrQuiz(i);
};
function startCyrQuiz(i) {
  const g = CYR_GROUPS[i]; const prevL = CYR_GROUPS.slice(0, i + 1).flatMap(x => x.letters); const prevW = CYR_GROUPS.slice(0, i + 1).flatMap(x => x.words);
  const tasks = [];
  shuffle(g.letters).slice(0, 5).forEach(l => {
    const lower = Math.random() < .5; const shown = lower ? l[1] : l[0];
    tasks.push({ type: 'cyrL', label: 'Welcher Laut ist das?', q: shown, cyrBig: true, answer: l[2], options: shuffle([l[2], ...distinctPick(prevL.length > 4 ? prevL : CYR_GROUPS.flatMap(x => x.letters), 3, x => x[2], [l[2]])]) });
  });
  shuffle(g.words).slice(0, 4).forEach(w => tasks.push({ type: 'cyrW', label: 'Lies das Wort:', q: toCyr(w), cyrBig: true, answer: w, options: shuffle([w, ...distinctPick(prevW, 3, x => x, [w])]) }));
  shuffle(g.words).slice(0, 1).forEach(w => tasks.push({ type: 'cyrW2', label: 'Welche Schreibweise ist richtig?', q: w, answer: toCyr(w), options: shuffle([toCyr(w), ...distinctPick(prevW, 3, x => toCyr(x), [toCyr(w)])]), cyrOpts: true }));
  startQuiz({ title: `Ćirilica · Gruppe ${i + 1}`, mode: 'cyr', group: g.id, tasks: shuffle(tasks), pass: 80, back: '#/kyrillisch', again: () => startCyrQuiz(i) });
}

/* =========================================================
   KULTUR
   ========================================================= */
ROUTES.kultur = () => {
  setTitle('Kultur & Geschichte'); const p = P();
  VIEW().innerHTML = `<h1>Kultura 🏰☦️⭐</h1><p class="muted">Wo kommen wir her? Geschichte, Glaube und berühmte Serben – mit kurzen Texten und einem Quiz zu jedem Kapitel.</p>
  ${CULTURE.map(sec => { const done = sec.chapters.filter(c => p.culture[c.id]?.passed).length;
    return `<div class="section-title"><h2>${sec.icon} ${sec.title}</h2><span class="chip">${done}/${sec.chapters.length}</span></div>
    <div class="list">${sec.chapters.map(c => { const s = p.culture[c.id]; return `<a class="item" href="#/kapitel/${c.id}"><div class="ico">${c.icon}</div><div class="txt"><b>${esc(c.title)}</b><small>${esc(c.era)}${s?.best ? ` · Quiz ${s.best} %` : ''}</small></div><span class="state">${s?.passed ? '✅' : s?.read ? '📖' : '›'}</span></a>`; }).join('')}</div>`; }).join('')}`;
};
ROUTES.kapitel = id => {
  const c = ALL_CHAPTERS.find(x => x.id === id); if (!c) return go('#/kultur');
  const p = P(); setTitle(c.title, '#/kultur');
  const s = p.culture[c.id] || (p.culture[c.id] = { best: 0, passed: false, read: false });
  if (!s.read) { s.read = true; addXP(5); save(); }
  const idx = ALL_CHAPTERS.indexOf(c), nx = ALL_CHAPTERS[idx + 1];
  VIEW().innerHTML = `<div class="card chapter"><span class="era">${esc(c.era)}</span><h1>${c.icon} ${esc(c.title)}</h1>${c.text.map(t => `<p>${t}</p>`).join('')}</div>
  <div class="card"><h3>🗝️ Wichtige Wörter</h3><div class="words-chips">${c.words.map(w => `<span class="wchip"><b>${esc(w[0])}</b>${p.settings.cyr ? ` <span class="cyr muted">${esc(toCyr(w[0]))}</span>` : ''} – ${esc(T({ de: w[1], en: w[2] }))} ${spBtn(w[0])}</span>`).join('')}</div></div>
  <div class="row wrap"><button class="btn red" id="cq">🧩 Quiz starten</button>${s.passed ? '<span class="chip ok">✅ Bestanden</span>' : ''}<span class="spacer"></span>${nx ? `<a class="btn ghost" href="#/kapitel/${nx.id}">Nächstes Kapitel ›</a>` : ''}</div>`;
  $('#cq').onclick = () => startCultureQuiz(c);
};
function startCultureQuiz(c) {
  const tasks = c.quiz.map(q => ({ type: 'cq', label: 'Quiz', q: q[0], sent: true, answer: q[1], options: shuffle([q[1], ...q[2]]) }));
  const words = c.words.map((w, i) => ({ sr: w[0], de: w[1], en: w[2], id: null }));
  shuffle(words).slice(0, 2).forEach(w => tasks.push(makeTask('mc_sr', w, words)));
  startQuiz({ title: `Quiz · ${c.title}`, mode: 'culture', chapter: c.id, tasks: shuffle(tasks), pass: 65, back: `#/kapitel/${c.id}`, again: () => startCultureQuiz(c) });
}

/* =========================================================
   SPASS
   ========================================================= */
ROUTES.spass = () => {
  setTitle('Spaß & Spiele'); const p = P();
  const hol = nextHolidays(6);
  VIEW().innerHTML = `<h1>Zabava 🎮</h1>
  <div class="grid g2">
    <div class="card"><div class="row"><div class="big-emoji">⚡</div><div class="spacer"><h3 class="mb0">Blitzrunde</h3><small class="muted">60 Sekunden – so viele Wörter wie möglich! Rekord: <b>${p.blitzBest}</b></small></div></div><a class="btn red block mt" href="#/blitz">Los geht's!</a></div>
    <div class="card"><div class="row"><div class="big-emoji">🧩</div><div class="spacer"><h3 class="mb0">Paare-Jagd</h3><small class="muted">3 Runden Paare finden mit deinen gelernten Wörtern.</small></div></div><button class="btn block mt" id="pairs">Spielen</button></div>
  </div>
  <div class="card"><h3>🗣️ Poslovice – Sprichwörter</h3><div id="prov"></div><div class="row mt"><button class="btn ghost sm" id="pPrev">‹</button><span class="spacer center small muted" id="pNum"></span><button class="btn ghost sm" id="pNext">›</button></div></div>
  <div class="card"><h3>🗓️ Nächste serbische Feiertage</h3><div class="list">${hol.map(h => `<div class="row" style="border-bottom:1px solid var(--line);padding:6px 0"><div class="spacer"><b>${esc(h.name)}</b><br><small class="muted">${esc(h.de)}</small></div><div class="center small"><b>${h.date.toLocaleDateString('de-DE', { day: 'numeric', month: 'short' })}</b><br><span class="muted">${h.days === 0 ? 'heute' : 'in ' + h.days + ' T.'}</span></div></div>`).join('')}</div>
  <p class="small muted mt">Ostern (Vaskrs) wird nach dem julianischen Kalender berechnet.</p></div>
  <div class="card"><h3>🦅 Wusstest du?</h3><p id="fact"></p><button class="btn ghost sm" id="fNext">Noch ein Fakt</button></div>`;
  let pi = Math.floor(Date.now() / 864e5) % PROVERBS.length;
  const drawP = () => { const pr = PROVERBS[pi]; $('#prov').innerHTML = `<p class="proverb">„${esc(pr[0])}“ ${spBtn(pr[0])}</p>${p.settings.cyr ? `<p class="cyr muted">${esc(toCyr(pr[0]))}</p>` : ''}<details><summary>Bedeutung zeigen</summary><p>${esc(LANG() === 'de' ? pr[1] : pr[2])}</p></details>`; $('#pNum').textContent = `${pi + 1} / ${PROVERBS.length}`; };
  drawP();
  $('#pPrev').onclick = () => { pi = (pi + PROVERBS.length - 1) % PROVERBS.length; drawP(); };
  $('#pNext').onclick = () => { pi = (pi + 1) % PROVERBS.length; drawP(); };
  const FACTS = [
    'Serbisch ist eine der wenigen Sprachen, die man offiziell in zwei Alphabeten schreibt – kyrillisch und lateinisch. 🔤',
    'Das Wort „Vampir“ kam über das Serbische in die deutsche und englische Sprache! 🧛',
    'Belgrad (Beograd) heißt „Weiße Stadt“ und liegt dort, wo die Save in die Donau fließt. 🏙️',
    'Die Himbeere ist ein serbischer Exportschlager – Serbien gehört zu den größten Himbeerproduzenten der Welt. 🍓',
    'Der Hram Svetog Save in Belgrad ist eine der größten orthodoxen Kirchen der Welt. ⛪',
    'Im Serbischen kann ein Wort ganz ohne Vokal auskommen: „prst“ (Finger), „srce“ (Herz), „vrt“ (Garten). 😮',
    'Nikola Tesla ist auf dem 100-Dinar-Schein abgebildet. 💵',
    'Die Krsna slava ist seit 2014 UNESCO-Kulturerbe – eine Tradition, die es nur bei Serben gibt. 🕯️',
    'Die Festung Kalemegdan in Belgrad wurde in ihrer Geschichte über 100-mal umkämpft. 🏰',
    'Das Dorf Guča ist berühmt für sein großes Trompetenfestival. 🎺'
  ];
  let fi = Math.floor(Math.random() * FACTS.length); const drawF = () => { $('#fact').textContent = FACTS[fi]; }; drawF();
  $('#fNext').onclick = () => { fi = (fi + 1) % FACTS.length; drawF(); };
  $('#pairs').onclick = startPairs;
};
function funPool() { const lp = learnedPool(); return lp.length >= 8 ? lp : wordsOf(ALL_LESSONS[0]).concat(wordsOf(ALL_LESSONS[2])); }
function startPairs() { const pool = funPool(); startQuiz({ title: 'Paare-Jagd', mode: 'fun', tasks: [1, 2, 3].map(() => makeTask('match', null, pool)), back: '#/spass', again: startPairs }); }
ROUTES.blitz = () => {
  setTitle('Blitzrunde', '#/spass'); document.body.classList.add('quiz-mode');
  const pool = funPool(); let score = 0, wrong = 0, left = 60, timer = null, cur = null, items = [];
  VIEW().innerHTML = `<div class="card center"><div class="big-emoji">⚡</div><h1>Blitzrunde</h1><p class="muted">60 Sekunden. Jede richtige Antwort = 1 Punkt. Falsche Antworten kosten 2 Sekunden!</p><p>Dein Rekord: <b>${P().blitzBest}</b></p><button class="btn red" id="start">Start!</button> <a class="btn ghost" href="#/spass">Zurück</a></div>`;
  const next = () => {
    const t = makeTask(Math.random() < .5 ? 'mc_sr' : 'mc_tr', pick(pool), pool); cur = t;
    VIEW().innerHTML = `<div class="qtop"><button class="qclose" id="qx">✕</button><div class="bar"><i id="tbar" style="width:${left / 60 * 100}%"></i></div><span class="qcount" id="tl">${left}s</span></div>
    <div class="qbody"><div class="qprompt"><div class="label">Punkte: <b>${score}</b></div><div class="q">${esc(t.q)}</div></div>
    <div class="opts">${t.options.map((o, i) => `<button class="opt" data-o="${i}">${esc(o)}</button>`).join('')}</div></div>`;
    $('#qx').onclick = () => { clearInterval(timer); go('#/spass'); };
    $$('[data-o]').forEach(b => b.onclick = () => {
      const ok = t.options[+b.dataset.o] === t.answer; beep(ok); items.push({ ok });
      if (ok) { score++; b.classList.add('ok'); } else { wrong++; left = Math.max(0, left - 2); b.classList.add('bad'); }
      if (t.wid) { const w = P().words; w[t.wid] = ok ? Math.min(5, (w[t.wid] || 0) + 1) : Math.max(0, (w[t.wid] || 0) - 1); }
      setTimeout(() => left > 0 && next(), ok ? 180 : 450);
    });
  };
  $('#start').onclick = () => {
    next();
    timer = setInterval(() => {
      if (!location.hash.startsWith('#/blitz')) { clearInterval(timer); return; }
      left--; const tl = $('#tl'), tb = $('#tbar'); if (tl) tl.textContent = left + 's'; if (tb) tb.style.width = left / 60 * 100 + '%';
      if (left <= 0) { clearInterval(timer); QUIZ = { title: 'Blitzrunde', mode: 'blitz', i: items.length, tasks: items.map(() => ({})), score, items: items.map(x => ({ ok: x.ok, q: '', given: '', correct: '' })), back: '#/spass', again: () => go('#/blitz') };
        location.hash = '#/quiz'; }
    }, 1000);
  };
};

/* =========================================================
   FORTSCHRITT & GRAFIKEN
   ========================================================= */
function barChart(data, { h = 160, color = 'var(--blue)', max = null, unit = '' } = {}) {
  const W = 340, pl = 26, pb = 22, pt = 8, n = data.length, mx = max || Math.max(10, ...data.map(d => d.v));
  const bw = (W - pl - 4) / n;
  const ticks = [0, .5, 1].map(f => Math.round(mx * f));
  return `<div class="chart"><svg viewBox="0 0 ${W} ${h}" role="img">
    ${ticks.map(t => { const y = pt + (h - pt - pb) * (1 - t / mx); return `<line class="axis" x1="${pl}" x2="${W}" y1="${y}" y2="${y}" stroke-dasharray="2 3"/><text x="${pl - 4}" y="${y + 3}" text-anchor="end">${t}</text>`; }).join('')}
    ${data.map((d, i) => { const bh = (h - pt - pb) * (d.v / mx), x = pl + i * bw + bw * .15, y = h - pb - bh;
      return `<rect x="${x}" y="${y}" width="${bw * .7}" height="${Math.max(bh, d.v ? 2 : 0)}" rx="3" fill="${d.c || color}" data-tip="${esc(d.tip || `${d.l}: ${d.v}${unit}`)}"/>
      <rect x="${pl + i * bw}" y="${pt}" width="${bw}" height="${h - pt - pb}" fill="transparent" data-tip="${esc(d.tip || `${d.l}: ${d.v}${unit}`)}"/>
      ${d.l != null ? `<text x="${x + bw * .35}" y="${h - 7}" text-anchor="middle">${esc(d.l)}</text>` : ''}`; }).join('')}
  </svg></div>`;
}
function lineChart(data, { h = 160, max = 100, unit = ' %' } = {}) {
  if (!data.length) return '<p class="muted small">Noch keine Daten – mach deinen ersten Wochentest! 📝</p>';
  const W = 340, pl = 30, pr = 12, pb = 22, pt = 12, n = data.length;
  const X = i => n === 1 ? (pl + W - pr) / 2 : pl + i * (W - pl - pr) / (n - 1), Y = v => pt + (h - pt - pb) * (1 - v / max);
  const path = data.map((d, i) => `${i ? 'L' : 'M'}${X(i)},${Y(d.v)}`).join(' ');
  const area = `${path} L${X(n - 1)},${h - pb} L${X(0)},${h - pb} Z`;
  return `<div class="chart"><svg viewBox="0 0 ${W} ${h}" role="img">
    <defs><linearGradient id="lg" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#C6363C" stop-opacity=".35"/><stop offset="1" stop-color="#C6363C" stop-opacity="0"/></linearGradient></defs>
    ${[0, 50, 100].map(t => `<line class="axis" x1="${pl}" x2="${W - pr}" y1="${Y(t)}" y2="${Y(t)}" stroke-dasharray="2 3"/><text x="${pl - 4}" y="${Y(t) + 3}" text-anchor="end">${t}</text>`).join('')}
    <path d="${area}" fill="url(#lg)"/><path d="${path}" fill="none" stroke="#C6363C" stroke-width="2.5" stroke-linejoin="round"/>
    ${data.map((d, i) => `<circle cx="${X(i)}" cy="${Y(d.v)}" r="5" fill="#fff" stroke="#C6363C" stroke-width="2.5" data-tip="${esc(d.tip || d.l + ': ' + d.v + unit)}"/><circle cx="${X(i)}" cy="${Y(d.v)}" r="14" fill="transparent" data-tip="${esc(d.tip || d.l + ': ' + d.v + unit)}"/><text x="${X(i)}" y="${h - 7}" text-anchor="middle">${esc(d.l)}</text>`).join('')}
  </svg></div>`;
}
function donut(segs, center) {
  const tot = segs.reduce((a, s) => a + s.v, 0) || 1, R = 52, C = 2 * Math.PI * R; let off = 0;
  return `<div class="chart" style="max-width:260px;margin:0 auto"><svg viewBox="0 0 160 160" role="img">
    <circle cx="80" cy="80" r="${R}" fill="none" stroke="var(--soft)" stroke-width="20"/>
    ${segs.map(s => { const len = C * s.v / tot; const el = `<circle cx="80" cy="80" r="${R}" fill="none" stroke="${s.c}" stroke-width="20" stroke-dasharray="${len} ${C - len}" stroke-dashoffset="${-off}" transform="rotate(-90 80 80)" data-tip="${esc(s.l)}: ${s.v} (${Math.round(s.v / tot * 100)} %)"/>`; off += len; return el; }).join('')}
    <text x="80" y="78" text-anchor="middle" style="font-size:22px;font-weight:800;fill:var(--ink)">${center[0]}</text><text x="80" y="96" text-anchor="middle">${center[1]}</text>
  </svg></div><div class="legend" style="justify-content:center">${segs.map(s => `<span><i style="background:${s.c}"></i>${esc(s.l)} (${s.v})</span>`).join('')}</div>`;
}
ROUTES.fortschritt = () => {
  setTitle('Mein Fortschritt'); const p = P();
  const rk = rankOf(p.xp);
  const days = Array.from({ length: 14 }, (_, i) => { const d = new Date(); d.setDate(d.getDate() - 13 + i); return d; });
  const xpData = days.map(d => ({ l: d.getDate() + '.', v: p.log[dkey(d)] || 0, tip: `${d.toLocaleDateString('de-DE', { weekday: 'short', day: 'numeric', month: 'short' })}: ${p.log[dkey(d)] || 0} XP` }));
  const weeks = Object.keys(p.weekly).sort().slice(-10);
  const wData = weeks.map(k => ({ l: 'KW' + k.split('-W')[1], v: p.weekly[k].best, tip: `${k.replace('-W', ' · KW ')}: Bestwert ${p.weekly[k].best} % (${p.weekly[k].tries}×)` }));
  const allW = ALL_LESSONS.reduce((a, l) => a + l.words.length, 0);
  const vals = Object.values(p.words); const sure = vals.filter(b => b >= 3).length, work = vals.filter(b => b >= 1 && b < 3).length;
  const lessonData = ALL_LESSONS.map(l => ({ l: '', v: p.lessons[l.id]?.best || 0, c: levelById(l.level).color, tip: `${l.level} · ${l.title}: ${p.lessons[l.id]?.best || 0} %${p.lessons[l.id]?.passed ? ' ✅' : ''}` }));
  const tests = p.results.length, st = streak();
  const heat = Array.from({ length: 35 }, (_, i) => { const d = new Date(); d.setDate(d.getDate() - 34 + i); const v = p.log[dkey(d)] || 0; return `<i data-tip="${d.toLocaleDateString('de-DE')}: ${v} XP" style="background:${v ? `rgba(198,54,60,${Math.min(1, .25 + v / 150)})` : ''}"></i>`; }).join('');
  VIEW().innerHTML = `<h1>${p.avatar} ${esc(p.name)} – Napredak</h1>
  <div class="grid g4">
    <div class="card stat"><b>${p.xp}</b><small>XP gesamt</small></div>
    <div class="card stat"><b>${rk.r[2]} ${rk.n}</b><small>${rk.r[0]}</small></div>
    <div class="card stat"><b>🔥 ${st}</b><small>Tage Serie (max. ${p.maxStreak || st})</small></div>
    <div class="card stat"><b>${sure}</b><small>sichere Wörter</small></div>
  </div>
  <div class="grid g2">
    <div class="card"><h3>📊 XP der letzten 14 Tage</h3>${barChart(xpData, { color: '#0C4076', unit: ' XP' })}<p class="small muted">Tippe auf einen Balken für Details.</p></div>
    <div class="card"><h3>🎯 Niveaus</h3>${LEVELS.map(L => { const d = L.lessons.filter(l => p.lessons[l.id]?.passed).length; return `<a href="#/level/${L.id}" style="text-decoration:none;color:inherit;display:block;margin:10px 0" data-tip="${L.id}: ${d} von ${L.lessons.length} Lektionen${p.levels[L.id]?.passed ? ' · Abschluss ✅' : ''}"><div class="row small"><b>${L.id}</b> ${L.title}<span class="spacer"></span>${d}/${L.lessons.length}${p.levels[L.id]?.passed ? ' 🎓' : ''}</div><div class="bar"><i style="width:${d / L.lessons.length * 100}%;background:${L.color}"></i></div></a>`; }).join('')}
      <div class="row small mt"><b>Ћ</b> Kyrillisch<span class="spacer"></span>${CYR_GROUPS.filter(g => p.cyr[g.id]?.passed).length}/${CYR_GROUPS.length}</div><div class="bar"><i style="width:${CYR_GROUPS.filter(g => p.cyr[g.id]?.passed).length / CYR_GROUPS.length * 100}%;background:var(--green)"></i></div>
      <div class="row small mt"><b>🏰</b> Kultur-Quiz<span class="spacer"></span>${ALL_CHAPTERS.filter(c => p.culture[c.id]?.passed).length}/${ALL_CHAPTERS.length}</div><div class="bar"><i style="width:${ALL_CHAPTERS.filter(c => p.culture[c.id]?.passed).length / ALL_CHAPTERS.length * 100}%;background:var(--gold)"></i></div></div>
    <div class="card"><h3>📝 Wochentests</h3>${lineChart(wData)}</div>
    <div class="card"><h3>🧠 Wortschatz</h3>${donut([{ l: 'sicher', v: sure, c: '#1E9E5A' }, { l: 'in Arbeit', v: work, c: '#D4A017' }, { l: 'neu', v: Math.max(0, allW - sure - work), c: '#B9C2D0' }], [sure, `von ${allW}`])}</div>
    <div class="card"><h3>🏅 Lektionstests (Bestwerte)</h3>${barChart(lessonData, { max: 100, h: 150, unit: ' %' })}<div class="legend">${LEVELS.map(L => `<span><i style="background:${L.color}"></i>${L.id}</span>`).join('')}</div></div>
    <div class="card"><h3>📅 Aktivität (5 Wochen)</h3><div class="heat">${heat}</div><p class="small muted mt">${tests} Tests &amp; Übungen gespeichert · Tippe auf ein Feld.</p></div>
  </div>
  <div class="section-title"><h2>🏆 Abzeichen</h2><span class="chip">${Object.keys(p.badges).length}/${BADGES.length}</span></div>
  <div class="card"><div class="badges">${BADGES.map(b => `<div class="badge ${p.badges[b.id] ? '' : 'off'}" data-tip="${esc(b.d)}${p.badges[b.id] ? ' · ' + fmtDate(p.badges[b.id]) : ''}"><span class="e">${b.e}</span><b>${esc(b.n)}</b></div>`).join('')}</div></div>
  <div class="row wrap"><a class="btn ghost" href="#/blaetter">📄 Ergebnisse als PDF</a></div>`;
};

/* =========================================================
   EINSTELLUNGEN
   ========================================================= */
ROUTES.einstellungen = () => {
  setTitle('Einstellungen', '#/home'); const p = P(), g = DB.global;
  VIEW().innerHTML = `<h1>⚙️ Einstellungen</h1>
  <div class="card"><h3>${p.avatar} Profil: ${esc(p.name)}</h3>
    <div class="toggle"><div><b>Übersetzungen auf</b></div><div class="seg" style="width:200px"><button data-lang="de" class="${p.settings.lang === 'de' ? 'on' : ''}">🇩🇪 Deutsch</button><button data-lang="en" class="${p.settings.lang === 'en' ? 'on' : ''}">🇬🇧 English</button></div></div>
    <div class="toggle"><div><b>Kyrillisch einblenden</b><br><small class="muted">Wörter zusätzlich in Ћирилица zeigen</small></div><label class="switch"><input type="checkbox" id="sCyr" ${p.settings.cyr ? 'checked' : ''}><span></span></label></div>
    <div class="toggle"><div><b>Tagesziel</b><br><small class="muted">XP pro Tag</small></div><select id="sGoal" style="width:120px">${[30, 50, 80, 120].map(v => `<option ${p.settings.goal === v ? 'selected' : ''}>${v}</option>`).join('')}</select></div>
    <div class="toggle"><div><b>Name &amp; Avatar ändern</b></div><button class="btn ghost sm" id="sEdit">Ändern</button></div>
  </div>
  <div class="card"><h3>🔊 Ton &amp; Stimme</h3>
    <div class="toggle"><div><b>Soundeffekte</b></div><label class="switch"><input type="checkbox" id="sSnd" ${g.sound ? 'checked' : ''}><span></span></label></div>
    <div class="toggle"><div><b>Vorlese-Stimme</b><br><small class="muted">${VOICE ? `Gefunden: ${esc(VOICE.name)} (${esc(VOICE.lang)})` : 'Keine serbische/kroatische Stimme gefunden. Auf dem iPhone: Einstellungen → Bedienungshilfen → Gesprochene Inhalte → Stimmen → Kroatisch laden.'}</small></div>${VOICE ? '<button class="btn ghost sm" data-speak="Zdravo! Kako si?">Test</button>' : ''}</div>
  </div>
  <div class="card"><h3>👨‍👧‍👦 Elternbereich (Papa)</h3>
    <div class="toggle"><div><b>Alle Lektionen freischalten</b><br><small class="muted">Für alle Profile – zum Ausprobieren oder Springen.</small></div><label class="switch"><input type="checkbox" id="sAll" ${g.unlockAll ? 'checked' : ''}><span></span></label></div>
  </div>
  <div class="card"><h3>💾 Daten sichern</h3><p class="small muted">Der Fortschritt wird nur auf diesem Gerät gespeichert. Sichere ihn ab und zu als Datei (z. B. in iCloud Drive) – oder übertrage ihn so auf ein anderes Gerät.</p>
    <div class="row wrap"><button class="btn" id="exp">⬇️ Sicherung speichern</button><label class="btn ghost" for="imp">⬆️ Sicherung laden</label><input type="file" id="imp" accept="application/json,.json" hidden></div></div>
  <div class="card"><h3>⚠️ Profil</h3><div class="row wrap"><button class="btn ghost" id="sReset">Fortschritt zurücksetzen</button><button class="btn red" id="sDel">Profil löschen</button></div></div>
  <p class="small muted center">Srpski sa tatom · Version 1.0 · Alle Daten bleiben auf deinem Gerät. 🇷🇸</p>`;
  $$('[data-lang]').forEach(b => b.onclick = () => { p.settings.lang = b.dataset.lang; save(); render(); });
  $('#sCyr').onchange = e => { p.settings.cyr = e.target.checked; save(); };
  $('#sGoal').onchange = e => { p.settings.goal = +e.target.value; save(); };
  $('#sSnd').onchange = e => { g.sound = e.target.checked; save(); };
  $('#sAll').onchange = async e => {
    if (e.target.checked && !(await confirmBox('Alle Lektionen und Niveaus für alle Profile freischalten? (Kann jederzeit wieder ausgeschaltet werden.)', 'Freischalten'))) { e.target.checked = false; return; }
    g.unlockAll = e.target.checked; save(); toast(g.unlockAll ? '🔓 Alles freigeschaltet' : '🔒 Schritt-für-Schritt-Modus aktiv');
  };
  $('#sEdit').onclick = async () => {
    let av = p.avatar;
    const pr = modal(`<h2>Profil bearbeiten</h2><input type="text" id="pname" maxlength="20" value="${esc(p.name)}"><div class="avatars mt">${AVATARS.map(a => `<button data-a="${a}" class="${a === av ? 'on' : ''}">${a}</button>`).join('')}</div>`, [{ t: 'Abbrechen', v: false }, { t: 'Speichern', v: true, c: 'green' }]);
    $$('.avatars [data-a]').forEach(b => b.onclick = () => { $$('.avatars button').forEach(x => x.classList.remove('on')); b.classList.add('on'); av = b.dataset.a; });
    const inp = $('#pname'); if (await pr) { p.name = inp.value.trim() || p.name; p.avatar = av; save(); render(); }
  };
  $('#exp').onclick = exportData;
  $('#imp').onchange = importData;
  $('#sReset').onclick = async () => { if (await confirmBox(`Gesamten Fortschritt von <b>${esc(p.name)}</b> zurücksetzen?`, 'Zurücksetzen')) { const n = newProfile(p.name, p.avatar); n.id = p.id; Object.assign(p, n); save(); toast('Zurückgesetzt.'); go('#/home'); } };
  $('#sDel').onclick = async () => { if (await confirmBox(`Profil <b>${esc(p.name)}</b> endgültig löschen?`, 'Löschen')) { DB.profiles = DB.profiles.filter(x => x.id !== p.id); DB.active = null; save(); render(); } };
};
async function shareOrDownload(blob, filename, title) {
  const file = new File([blob], filename, { type: blob.type });
  if (navigator.canShare && navigator.canShare({ files: [file] })) {
    try { await navigator.share({ files: [file], title }); return true; } catch (e) { if (e.name === 'AbortError') return false; }
  }
  downloadBlob(blob, filename); return true;
}
function downloadBlob(blob, filename) {
  const url = URL.createObjectURL(blob); const a = document.createElement('a'); a.href = url; a.download = filename; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 60000);
}
function exportData() {
  const blob = new Blob([JSON.stringify(DB, null, 1)], { type: 'application/json' });
  shareOrDownload(blob, `srpski-sicherung-${dkey()}.json`, 'Srpski – Sicherung');
}
function importData(e) {
  const f = e.target.files[0]; if (!f) return; const r = new FileReader();
  r.onload = async () => {
    try {
      const d = JSON.parse(r.result); if (!d || !Array.isArray(d.profiles)) throw 0;
      const ok = await modal(`<h2>Sicherung laden</h2><p>Die Datei enthält ${d.profiles.length} Profil(e): ${d.profiles.map(p => esc(p.name)).join(', ')}.</p><p class="small muted">Gleichnamige Profile auf diesem Gerät werden ersetzt, andere bleiben erhalten.</p>`, [{ t: 'Abbrechen', v: false }, { t: 'Laden', v: true, c: 'green' }]);
      if (!ok) return;
      d.profiles.forEach(np => { fixProfile(np); const i = DB.profiles.findIndex(p => p.id === np.id || p.name === np.name); if (i >= 0) DB.profiles[i] = np; else DB.profiles.push(np); });
      if (!P()) DB.active = DB.profiles[0]?.id || null; save(); toast('✅ Sicherung geladen'); render();
    } catch (err) { toast('❌ Das ist keine gültige Sicherungsdatei.'); }
  };
  r.readAsText(f); e.target.value = '';
}

/* =========================================================
   ARBEITSBLÄTTER & PDF
   ========================================================= */
ROUTES.blaetter = preset => {
  setTitle('Arbeitsblätter & PDF', '#/home'); const p = P();
  VIEW().innerHTML = `<h1>📄 Arbeitsblätter</h1><p class="muted">Erstelle Übungsblätter zum Ausdrucken und Schreiben mit der Hand – oder speichere erledigte Tests als PDF zum Weiterleiten.</p>
  <div class="card"><h3>✏️ Neues Arbeitsblatt</h3>
    <label class="small muted">Inhalt</label>
    <select id="wsSrc">${LEVELS.map(L => `<optgroup label="${L.id} – ${L.title}"><option value="L:${L.id}">Ganzes Niveau ${L.id}</option>${L.lessons.map(l => `<option value="${l.id}" ${preset === l.id ? 'selected' : ''}>${L.id} · ${esc(l.title)} (${esc(l.de)})</option>`).join('')}</optgroup>`).join('')}
      <optgroup label="Kyrillisch">${CYR_GROUPS.map((g, i) => `<option value="K:${i}">Ćirilica Gruppe ${i + 1}: ${g.title}</option>`).join('')}<option value="K:all">Ćirilica – alle Gruppen</option></optgroup>
      <optgroup label="Kultur">${ALL_CHAPTERS.map(c => `<option value="C:${c.id}">${esc(c.title)}</option>`).join('')}</optgroup></select>
    <div id="wsTypes" class="mt"></div>
    <div class="row wrap mt"><label class="small muted">Anzahl pro Aufgabe</label><select id="wsN" style="width:100px">${[6, 8, 10, 12, 15].map(n => `<option ${n === 10 ? 'selected' : ''}>${n}</option>`).join('')}</select></div>
    <label class="check"><input type="checkbox" id="wsSol" checked> Lösungsblatt anhängen</label>
    <label class="check"><input type="checkbox" id="wsName" checked> Name „${esc(p.name)}“ eintragen</label>
    <div class="row wrap mt"><button class="btn red" id="wsPdf">📄 PDF erstellen</button><button class="btn ghost" id="wsPrint">🖨️ Drucken</button></div>
  </div>
  <div class="card"><h3>✅ Erledigte Übungen &amp; Tests</h3>
    ${p.results.length ? `<div class="list">${p.results.slice(0, 25).map(r => `<div class="row" style="border-bottom:1px solid var(--line);padding:6px 0"><div class="spacer"><b>${esc(r.title)}</b><br><small class="muted">${new Date(r.date).toLocaleString('de-DE', { dateStyle: 'short', timeStyle: 'short' })} · ${r.score}/${r.total} · ${r.pct} %${r.passed ? ' ✅' : ''}</small></div><button class="btn ghost sm" data-res="${r.id}">PDF</button></div>`).join('')}</div>
    <button class="btn ghost block mt" id="allRes">📊 Gesamtbericht als PDF</button>` : '<p class="muted small">Noch keine Ergebnisse. Mach eine Übung oder einen Test!</p>'}
  </div>
  <div class="card"><h3>🎓 Urkunden</h3>${LEVELS.filter(L => p.levels[L.id]?.passed).map(L => `<button class="btn gold sm" data-cert="${L.id}" style="margin:4px">🎓 ${L.id} – ${L.title}</button>`).join('') || '<p class="muted small">Bestehe einen Abschlusstest, um eine Urkunde zu bekommen.</p>'}</div>`;
  const drawTypes = () => {
    const v = $('#wsSrc').value; let types;
    if (v.startsWith('K:')) types = [['cyrRead', 'Kyrillisch lesen → Latein schreiben', 1], ['cyrWrite', 'Latein → Kyrillisch schreiben', 1], ['cyrLetters', 'Buchstaben nachschreiben', 1]];
    else if (v.startsWith('C:')) types = [['cQuiz', 'Quizfragen (ankreuzen)', 1], ['cWords', 'Wichtige Wörter übersetzen', 1]];
    else types = [['v2sr', 'Vokabeln: Übersetzung → Serbisch', 1], ['sr2v', 'Vokabeln: Serbisch → Übersetzung', 1], ['cloze', 'Lückentext', 1], ['sent', 'Sätze übersetzen', 0], ['cyrW', 'Wörter kyrillisch schreiben', 0]];
    $('#wsTypes').innerHTML = types.map(t => `<label class="check"><input type="checkbox" value="${t[0]}" ${t[2] ? 'checked' : ''}> ${t[1]}</label>`).join('');
  };
  $('#wsSrc').onchange = drawTypes; drawTypes();
  const collect = () => ({ src: $('#wsSrc').value, types: $$('#wsTypes input:checked').map(i => i.value), n: +$('#wsN').value, sol: $('#wsSol').checked, name: $('#wsName').checked ? p.name : '' });
  $('#wsPdf').onclick = () => { const o = collect(); if (!o.types.length) return toast('Bitte mindestens eine Aufgabe wählen.'); worksheetPdf(o, false); };
  $('#wsPrint').onclick = () => { const o = collect(); if (!o.types.length) return toast('Bitte mindestens eine Aufgabe wählen.'); worksheetPdf(o, true); };
  $$('[data-res]').forEach(b => b.onclick = () => resultPdf(p.results.find(r => r.id === b.dataset.res)));
  $$('[data-cert]').forEach(b => b.onclick = () => certificatePdf(levelById(b.dataset.cert)));
  const ar = $('#allRes'); if (ar) ar.onclick = reportPdf;
};

/* --- Seitenaufbau: Blöcke auf A4-Seiten verteilen --- */
const PAGE_H = 1123 - 88 - 20 - 45; // Innenhöhe minus Flaggenleiste und Fuß
function paginate(headerHtml, blocks, footer, headH = 140) {
  // blocks: [{h, html}] – jeder Block bekommt eine feste Höhe, damit nichts abgeschnitten wird
  const pages = []; let cur = headerHtml, used = headH;
  blocks.forEach(b => {
    if (used + b.h > PAGE_H && used > 0) { pages.push(cur); cur = ''; used = 0; }
    cur += `<div style="height:${b.h}px;overflow:hidden">${b.html}</div>`; used += b.h;
  });
  if (cur.trim()) pages.push(cur);
  return pages.map((c, i) => `<div class="flagbar"></div>${c}<div class="foot"><span>${footer}</span><span>Seite ${i + 1} / ${pages.length}</span></div>`);
}
function sheetHeader(title, sub, name, extra = '') {
  return `<div class="ph"><div><h1>${esc(title)}</h1><div class="sub">${esc(sub)}</div></div><div style="font-size:30px">🇷🇸</div></div>
  <div class="meta"><span>Name: <b>${esc(name || '')}</b></span><span>Datum: <b>${name ? new Date().toLocaleDateString('de-DE') : ''}</b></span><span>Punkte: ______ ${extra}</span></div>`;
}
function wsItems(o) {
  const L = LANG(), trw = w => w[L];
  let words = [], sents = [], label = '';
  const sections = [];
  if (o.src.startsWith('K:')) {
    const k = o.src.slice(2); const gs = k === 'all' ? CYR_GROUPS : [CYR_GROUPS[+k]];
    label = k === 'all' ? 'Ćirilica – alle Buchstaben' : `Ćirilica – Gruppe ${+k + 1}: ${gs[0].title}`;
    const ws = shuffle(gs.flatMap(g => g.words));
    if (o.types.includes('cyrLetters')) sections.push({ t: 'Buchstaben nachschreiben', i: 'Schreibe jeden Buchstaben groß und klein dreimal nach.', items: gs.flatMap(g => g.letters).map(l => ({ p: `<span class="cyr-big">${l[0]} ${l[1]}</span> = ${esc(l[2])}`, a: '' })), kind: 'it' });
    if (o.types.includes('cyrRead')) sections.push({ t: 'Lesen', i: 'Schreibe das Wort in lateinischer Schrift.', items: ws.slice(0, o.n).map(w => ({ p: `<span class="cyr-big">${esc(toCyr(w))}</span>`, a: esc(w) })), kind: 'it' });
    if (o.types.includes('cyrWrite')) sections.push({ t: 'Schreiben', i: 'Schreibe das Wort in kyrillischer Schrift.', items: shuffle(ws).slice(0, o.n).map(w => ({ p: esc(w), a: `<span class="cyr-big">${esc(toCyr(w))}</span>` })), kind: 'it' });
    return { label, sections };
  }
  if (o.src.startsWith('C:')) {
    const c = ALL_CHAPTERS.find(x => x.id === o.src.slice(2)); label = `Kultur: ${c.title}`;
    if (o.types.includes('cQuiz')) sections.push({ t: 'Quiz', i: 'Kreuze die richtige Antwort an.', items: c.quiz.map(q => { const op = shuffle([q[1], ...q[2]]); return { p: esc(q[0]), opts: op.map(x => '☐ ' + esc(x)).join('&nbsp;&nbsp;&nbsp;'), a: esc(q[1]) }; }), kind: 'tall2' });
    if (o.types.includes('cWords')) sections.push({ t: 'Wichtige Wörter', i: 'Übersetze die Wörter.', items: c.words.map(w => ({ p: `<b>${esc(w[0])}</b>`, a: esc(L === 'de' ? w[1] : w[2]) })), kind: 'it' });
    return { label, sections };
  }
  if (o.src.startsWith('L:')) { const Lv = levelById(o.src.slice(2)); label = `Niveau ${Lv.id} – ${Lv.title}`; Lv.lessons.forEach(l => { words = words.concat(wordsOf(l)); sents = sents.concat(sentsOf(l)); }); }
  else { const l = lessonById(o.src); label = `${l.level} · ${l.title} (${l[L]})`; words = wordsOf(l); sents = sentsOf(l); }
  const W1 = shuffle(words).slice(0, o.n), W2 = shuffle(words).slice(0, o.n);
  if (o.types.includes('v2sr')) sections.push({ t: 'Vokabeln', i: L === 'de' ? 'Schreibe das serbische Wort.' : 'Write the Serbian word.', items: W1.map(w => ({ p: esc(trw(w)), a: esc(w.sr) })), kind: 'it' });
  if (o.types.includes('sr2v')) sections.push({ t: 'Übersetzen', i: L === 'de' ? 'Was bedeutet das Wort?' : 'What does it mean?', items: W2.map(w => ({ p: `<b>${esc(w.sr)}</b>`, a: esc(trw(w)) })), kind: 'it' });
  if (o.types.includes('cloze')) sections.push({ t: 'Lückentext', i: 'Setze das richtige Wort ein. Zur Auswahl stehen die Wörter in Klammern.', items: shuffle(sents).slice(0, o.n).map(s => ({ p: esc(s.gap).replace('___', '_____________'), opts: '(' + shuffle([s.ans, ...s.dis]).map(esc).join(' / ') + ') – ' + esc(s[L]), a: esc(s.full) })), kind: 'tall2' });
  if (o.types.includes('sent')) sections.push({ t: 'Sätze übersetzen', i: 'Übersetze ins Serbische.', items: shuffle(sents).slice(0, Math.min(o.n, 8)).map(s => ({ p: esc(s[L]), a: esc(s.full) })), kind: 'tall2' });
  if (o.types.includes('cyrW')) sections.push({ t: 'Kyrillisch schreiben', i: 'Schreibe die Wörter in kyrillischer Schrift.', items: shuffle(words).filter(w => w.sr.length < 18).slice(0, o.n).map(w => ({ p: esc(w.sr), a: `<span class="cyr-big">${esc(toCyr(w.sr))}</span>` })), kind: 'it' });
  return { label, sections };
}
function buildWorksheetPages(o) {
  const { label, sections } = wsItems(o); const total = sections.reduce((a, s) => a + s.items.length, 0);
  const blocks = [], sol = [];
  sections.forEach((s, si) => {
    const head = `<h2>${si + 1}. ${esc(s.t)}</h2><div class="instr">${esc(s.i)}</div>`;
    blocks.push({ h: 66, html: head }); sol.push({ h: 66, html: head });
    s.items.forEach((it, k) => {
      const tall = s.kind === 'tall2';
      const h = tall ? (it.opts ? 96 : 82) : 46;
      const row = ans => `<div class="it ${tall ? 'tall2' : ''}"><div style="display:flex;gap:10px;width:100%;align-items:flex-end"><span class="n">${k + 1}.</span><span class="p">${it.p}${it.opts ? `<br><span class="opts-line">${it.opts}</span>` : ''}</span>${tall ? '' : `<span class="a">${ans ? it.a : ''}</span>`}</div>${tall ? `<span class="a" style="margin-left:36px;width:auto">${ans ? it.a : '&nbsp;'}</span>` : ''}</div>`;
      blocks.push({ h, html: row(false) }); sol.push({ h, html: row(true) });
    });
  });
  const sub = `Srpski sa tatom · ${label}`;
  let pages = paginate(sheetHeader('Radni list · Arbeitsblatt', sub, o.name, `/ ${total}`), blocks, 'Srpski sa tatom · Arbeitsblatt');
  if (o.sol) pages = pages.concat(paginate(`<div class="ph"><div><h1>Rešenja · Lösungen</h1><div class="sub">${esc(sub)}</div></div><div style="font-size:30px">✅</div></div>`, sol, 'Srpski sa tatom · Lösungen', 95));
  return { pages, label };
}
async function worksheetPdf(o, print) {
  const { pages, label } = buildWorksheetPages(o);
  const fname = `Arbeitsblatt ${label}`.replace(/[^\p{L}\p{N} ._-]/gu, ' ').replace(/\s+/g, ' ').trim() + '.pdf';
  if (print) return printPages(pages, 'p');
  await makeAndOfferPdf(pages, fname, 'p');
}
function resultPdf(r) {
  if (!r) return;
  const p = P();
  const head = `${sheetHeader('Ergebnis · Rezultat', `Srpski sa tatom · ${r.title}`, p.name, '')}
   <div class="scorebox"><div><b>${r.pct} %</b>Ergebnis</div><div><b>${r.score} / ${r.total}</b>richtig</div><div><b>${r.passed === true ? '✅' : r.passed === false ? '–' : '⭐'}</b>${r.passed === true ? 'bestanden' : r.passed === false ? 'nicht bestanden' : 'Übung'}</div><div><b style="font-size:16px">${new Date(r.date).toLocaleDateString('de-DE')}</b>${new Date(r.date).toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' })} Uhr</div></div>`;
  const blocks = [{ h: 36, html: `<table><tr><th style="width:5%">#</th><th style="width:40%">Aufgabe</th><th style="width:25%">Antwort</th><th style="width:25%">Richtig</th><th style="width:5%"></th></tr></table>` }];
  r.items.forEach((it, i) => {
    const long = (String(it.q).length + String(it.correct).length) > 70;
    blocks.push({ h: long ? 62 : 36, html: `<table><tr><td style="width:5%">${i + 1}</td><td style="width:40%">${esc(it.q)}</td><td style="width:25%" class="${it.ok ? 'ok' : 'bad'}">${esc(it.given)}</td><td style="width:25%">${esc(it.correct)}</td><td style="width:5%" class="${it.ok ? 'ok' : 'bad'}">${it.ok ? '✓' : '✗'}</td></tr></table>` });
  });
  const pages = paginate(head, blocks, 'Srpski sa tatom · Ergebnis', 230);
  makeAndOfferPdf(pages, `Ergebnis ${r.title} ${fmtDate(r.date.slice(0, 10))}`.replace(/[^\p{L}\p{N} ._-]/gu, ' ').replace(/\s+/g, ' ').trim() + '.pdf', 'p');
}
function reportPdf() {
  const p = P(), rk = rankOf(p.xp);
  const head = `${sheetHeader('Lernbericht · Izveštaj', 'Srpski sa tatom · Gesamtübersicht', p.name, '')}
   <div class="scorebox"><div><b>${p.xp}</b>XP</div><div><b>${rk.n}</b>${rk.r[0]}</div><div><b>${masteredCount()}</b>sichere Wörter</div><div><b>${Object.keys(p.badges).length}</b>Abzeichen</div></div>`;
  const blocks = [{ h: 40, html: '<h2>Lektionen</h2>' }];
  LEVELS.forEach(L => L.lessons.forEach(l => { const s = p.lessons[l.id] || {}; blocks.push({ h: 34, html: `<table><tr><td style="width:10%">${L.id}</td><td style="width:50%">${esc(l.title)} – ${esc(l.de)}</td><td style="width:20%">${s.best ? s.best + ' %' : '–'}</td><td style="width:20%" class="${s.passed ? 'ok' : ''}">${s.passed ? '✓ bestanden' : s.learn ? 'in Arbeit' : 'offen'}</td></tr></table>` }); }));
  blocks.push({ h: 40, html: '<h2>Abschlusstests &amp; Wochentests</h2>' });
  LEVELS.forEach(L => { const s = p.levels[L.id]; blocks.push({ h: 34, html: `<table><tr><td style="width:60%">Abschlusstest ${L.id}</td><td style="width:20%">${s?.best ? s.best + ' %' : '–'}</td><td style="width:20%" class="${s?.passed ? 'ok' : ''}">${s?.passed ? '✓ ' + fmtDate(s.date || dkey()) : 'offen'}</td></tr></table>` }); });
  Object.keys(p.weekly).sort().forEach(k => blocks.push({ h: 34, html: `<table><tr><td style="width:60%">Wochentest ${k.replace('-W', ' · KW ')}</td><td style="width:20%">${p.weekly[k].best} %</td><td style="width:20%">${p.weekly[k].tries}× versucht</td></tr></table>` }));
  makeAndOfferPdf(paginate(head, blocks, 'Srpski sa tatom · Lernbericht', 230), `Lernbericht ${p.name} ${fmtDate(dkey())}.pdf`, 'p');
}
function certificatePdf(L) {
  const p = P(), s = p.levels[L.id];
  const page = `<div class="cert"><div style="font-size:40px">🇷🇸 🎓 🇷🇸</div><h1>UVERENJE</h1><div style="font-size:18px;letter-spacing:6px;color:#555">URKUNDE</div>
    <div class="nm">${esc(p.name)}</div>
    <div style="font-size:20px">hat das Sprachniveau</div><div class="lv">${L.id} · ${esc(L.title)}</div>
    <div style="font-size:20px">in <b>Serbisch</b> erfolgreich abgeschlossen – Ergebnis im Abschlusstest: <b>${s?.best ?? 0} %</b></div>
    <div style="font-size:22px;margin-top:12px;font-style:italic;color:#C6363C">Čestitamo! Svaka čast! 🦅</div>
    <div class="sig"><div>Datum: ${fmtDate(s?.date || dkey())}</div><div>Tata (Papa)</div></div></div>`;
  makeAndOfferPdf([page], `Urkunde ${L.id} ${p.name}.pdf`, 'l');
}
async function renderPdfBlob(pages, orient) {
  if (!window.jspdf || !window.html2canvas) throw new Error('PDF-Bibliothek nicht geladen');
  const { jsPDF } = window.jspdf; const doc = new jsPDF({ orientation: orient === 'l' ? 'landscape' : 'portrait', unit: 'mm', format: 'a4', compress: true });
  const host = $('#pdfHost'); const W = orient === 'l' ? 297 : 210, H = orient === 'l' ? 210 : 297;
  for (let i = 0; i < pages.length; i++) {
    $('#busyText').textContent = `PDF wird erstellt … Seite ${i + 1}/${pages.length}`;
    host.innerHTML = `<div class="pdf-page ${orient === 'l' ? 'l' : ''}">${pages[i]}</div>`;
    const canvas = await html2canvas(host.firstElementChild, { scale: 2, backgroundColor: '#ffffff', logging: false, useCORS: true, windowWidth: 1200 });
    if (i) doc.addPage('a4', orient === 'l' ? 'landscape' : 'portrait');
    doc.addImage(canvas.toDataURL('image/jpeg', .9), 'JPEG', 0, 0, W, H);
  }
  host.innerHTML = '';
  return doc.output('blob');
}
async function makeAndOfferPdf(pages, filename, orient) {
  const busy = $('#busy'); busy.hidden = false;
  let blob;
  try { blob = await renderPdfBlob(pages, orient); }
  catch (e) { busy.hidden = true; console.error(e); toast('❌ PDF konnte nicht erstellt werden.'); return; }
  busy.hidden = true;
  window.__lastPdf = { blob, filename };
  const url = URL.createObjectURL(blob);
  const canShare = !!(navigator.canShare && navigator.canShare({ files: [new File([blob], filename, { type: 'application/pdf' })] }));
  const res = await modal(`<h2>📄 PDF fertig!</h2><p class="small muted">${esc(filename)} · ${pages.length} Seite${pages.length > 1 ? 'n' : ''} · ${Math.round(blob.size / 1024)} KB</p>`,
    [...(canShare ? [{ t: '📤 Teilen / Sichern', v: 'share', c: 'green' }] : []), { t: '⬇️ Herunterladen', v: 'dl', c: canShare ? '' : 'green' }, { t: '👁️ Öffnen', v: 'open', c: 'ghost' }, { t: 'Schließen', v: null, c: 'ghost' }]);
  if (res === 'share') await shareOrDownload(blob, filename, filename);
  if (res === 'dl') downloadBlob(blob, filename);
  if (res === 'open') window.open(url, '_blank');
  setTimeout(() => URL.revokeObjectURL(url), 120000);
}
function printPages(pages, orient) {
  const root = $('#printRoot');
  root.innerHTML = `<style>@page{size:A4 ${orient === 'l' ? 'landscape' : 'portrait'};margin:0}</style>` + pages.map(pg => `<div class="pdf-page ${orient === 'l' ? 'l' : ''}">${pg}</div>`).join('');
  document.body.classList.add('printing');
  const done = () => { document.body.classList.remove('printing'); root.innerHTML = ''; window.removeEventListener('afterprint', done); };
  window.addEventListener('afterprint', done);
  setTimeout(() => { window.print(); setTimeout(() => { if (document.body.classList.contains('printing')) done(); }, 1500); }, 100);
}

/* =========================================================
   START
   ========================================================= */
initVoice();
if (DB.active && !P()) DB.active = null;
render();
if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
  window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => { }));
}
/* Für Tests */
window.__srpski = { DB: () => DB, quiz: () => QUIZ, toCyr, toLat, checkTyped, orthodoxEaster, isoWeek, buildTasks, wordsOf, sentsOf, buildWorksheetPages, renderPdfBlob, startQuiz, makeTask };
