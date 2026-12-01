/* app.js – Notkollen. Notläsning, musik åk 4–6 (Lgr22 MU.4-6.2.5).
   En not ritas i kod, frågan skrivs och läses upp, eleven trycker på rätt kort.
   Ingen talsyntes – bara färdiga mp3-filer via window.__rost. */
(function () {
'use strict';
const DL = window.DL;
const UPPGIFTER = DL.UPPGIFTER;
const $ = (s) => document.querySelector(s);

const S = {
  niva: 1,
  upp: [],
  i: 0,
  kort: [],
  fel: 0,
  stjarnor: [0, 0, 0],
  lage: 'spel',
  ljud: true,
  klar: false,
  puls: null,
  last: 0
};

/* ---------- röst: bara färdiga mp3-filer, ingen talsyntes ---------- */
function tala(text) {
  if (!S.ljud || !text) return;
  if (window.__rost && window.__rost(text)) return;
  console.warn('saknar mp3:', text);
}

/* ---------- toner: korta blip med WebAudio (skapas vid första trycket) ---------- */
let AC = null;
function ljudkontext() {
  if (AC) return AC;
  try {
    const C = window.AudioContext || window.webkitAudioContext;
    if (C) AC = new C();
  } catch (e) { AC = null; }
  return AC;
}
function spelTon(frekvens, langd) {
  if (!S.ljud || !frekvens) return;
  const ac = ljudkontext();
  if (!ac) return;
  try {
    if (ac.state === 'suspended') ac.resume();
    const o = ac.createOscillator();
    const g = ac.createGain();
    o.type = 'sine';
    o.frequency.value = frekvens;
    const nu = ac.currentTime;
    const d = langd || 0.6;
    g.gain.setValueAtTime(0.0001, nu);
    g.gain.exponentialRampToValueAtTime(0.22, nu + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, nu + d);
    o.connect(g); g.connect(ac.destination);
    o.start(nu); o.stop(nu + d + 0.02);
  } catch (e) { /* tyst */ }
}

/* ---------- Kotten (egen SVG, fem uttryck) ---------- */
function kotten(uttryck) {
  const mun = { glad: 'M40 62 q20 16 40 0', tanker: 'M44 64 q16 8 32 -2', hejar: 'M38 60 q22 22 44 0', firar: 'M36 58 q24 26 48 0', nyfiken: 'M46 64 a10 10 0 0 0 20 0' }[uttryck] || 'M40 62 q20 16 40 0';
  const blick = uttryck === 'tanker' ? 'translate(-4,-3)' : uttryck === 'nyfiken' ? 'translate(4,2)' : '';
  return `<svg viewBox="0 0 120 120" role="img" aria-label="Kotten">
    <ellipse cx="60" cy="46" rx="30" ry="34" fill="#8A5A33"/>
    <ellipse cx="60" cy="40" rx="24" ry="26" fill="#A97245"/>
    <path d="M30 30 q6 -18 20 -14 q-2 12 -8 18z" fill="#8A5A33"/>
    <path d="M90 30 q-6 -18 -20 -14 q2 12 8 18z" fill="#8A5A33"/>
    <circle cx="60" cy="86" r="20" fill="#8A5A33"/>
    <circle cx="60" cy="84" r="16" fill="#A97245"/>
    <g transform="${blick}">
      <circle cx="48" cy="44" r="9" fill="#fff"/><circle cx="72" cy="44" r="9" fill="#fff"/>
      <circle cx="48" cy="45" r="4.6" fill="#2C2A26"/><circle cx="72" cy="45" r="4.6" fill="#2C2A26"/>
    </g>
    <circle cx="36" cy="58" r="4" fill="#E7A98F" opacity=".7"/>
    <circle cx="84" cy="58" r="4" fill="#E7A98F" opacity=".7"/>
    <path d="${mun}" stroke="#5C3A20" stroke-width="3" fill="none" stroke-linecap="round"/>
  </svg>`;
}

/* ---------- HUD ---------- */
function ritaHud() {
  $('#nivaKnapp').textContent = 'Nivå ' + S.niva;
  $('#stjarnText').textContent = S.stjarnor[S.niva - 1];
  const n = S.upp.length;
  let html = '';
  for (let k = 0; k < n; k++) {
    const cls = k < S.i ? 'gjord' : (k === S.i ? 'nu' : '');
    html += `<i class="${cls}"></i>`;
  }
  $('#prickar').innerHTML = html;
}

function ritaScen() {
  const u = S.upp[S.i];
  $('#scen').innerHTML = `<svg viewBox="0 0 1000 520" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Notbild till uppgiften">${DL.ritaScen(u)}</svg>`;
}

function ritaKort() {
  const puls = S.puls;
  $('#kort').innerHTML = S.kort.map((k) => {
    const cls = ['kort'];
    if (puls === k.id) cls.push('puls');
    if (S.klar && k.ratt) cls.push('ratt');
    return `<button class="${cls.join(' ')}" data-kort="${k.id}" type="button">${k.text}</button>`;
  }).join('');
}

function ritaAllt() { ritaHud(); ritaScen(); ritaKort(); }

/* ---------- spel ---------- */
function startaNivå(n) {
  S.niva = n;
  S.upp = UPPGIFTER.filter((u) => u.niva === n);
  S.i = 0;
  S.stjarnor[n - 1] = 0;
  $('#startskarm').hidden = true;
  $('#hud').hidden = false;
  $('#spel').hidden = false;
  $('#ruta').hidden = true;
  window.skolappar?.event('level', n);
  window.skolappar?.event('round_start');
  tala(DL.FRASER.niva[n - 1]);
  visaUppgift();
}

function blanda(arr) {
  const a = arr.slice();
  for (let k = a.length - 1; k > 0; k--) {
    const j = Math.floor(Math.random() * (k + 1));
    const t = a[k]; a[k] = a[j]; a[j] = t;
  }
  return a;
}

function visaUppgift() {
  const u = S.upp[S.i];
  S.lage = 'spel';
  S.fel = 0;
  S.klar = false;
  S.puls = null;
  const kort = [{ text: u.ratt, ratt: true }].concat(u.fel.map((f) => ({ text: f, ratt: false })));
  S.kort = blanda(kort).map((k, idx) => ({ id: 'k' + idx, text: k.text, ratt: k.ratt }));
  $('#fragText').textContent = u.fraga;
  $('#svarText').textContent = '';
  $('#svarText').className = '';
  $('#nasta').hidden = true;
  tala(u.fraga);
  ritaAllt();
  S.last = performance.now();
}

function valj(id) {
  if (S.lage !== 'spel' || S.klar) return;
  const k = S.kort.find((x) => x.id === id);
  if (!k) return;
  S.last = performance.now();
  if (k.ratt) {
    S.klar = true;
    if (S.fel === 0) S.stjarnor[S.niva - 1]++;
    const u = S.upp[S.i];
    if (u.frekvens) spelTon(u.frekvens, 0.7);
    $('#svarText').textContent = u.forkl;
    $('#svarText').className = 'ratt';
    tala(u.forkl);
    $('#nasta').hidden = false;
    ritaKort(); ritaHud();
  } else {
    S.fel++;
    let text;
    if (S.fel === 1) {
      text = DL.FRASER.fel1;
    } else {
      text = DL.FRASER.fel2;
      S.puls = S.kort.find((x) => x.ratt).id;
      window.skolappar?.event('hint');
    }
    $('#svarText').textContent = text;
    $('#svarText').className = 'fel';
    tala(text);
    ritaKort();
  }
}

function nästa() {
  $('#nasta').hidden = true;
  if (S.i + 1 < S.upp.length) { S.i++; visaUppgift(); return; }
  klarniva();
}

function klarniva() {
  const st = S.stjarnor[S.niva - 1];
  const sista = S.niva >= 3;
  const tot = S.stjarnor.reduce((a, b) => a + b, 0);
  window.skolappar?.event('round_done', Math.round(100 * st / S.upp.length));
  S.lage = 'ruta';
  $('#ruta').hidden = false;
  $('#rutaKotte').innerHTML = kotten(sista ? 'firar' : 'hejar');
  $('#rutaText').textContent = sista ? DL.FRASER.klar : DL.FRASER.klarniva;
  $('#rutaSiffra').textContent = sista
    ? 'Du klarade alla nivåer med ' + tot + ' stjärnor av ' + UPPGIFTER.length + '.'
    : 'Nivå ' + S.niva + ': ' + st + ' av ' + S.upp.length + ' stjärnor.';
  $('#rutaKnapp').textContent = sista ? '↻' : 'Nivå ' + (S.niva + 1);
  $('#rutaKnapp').onclick = () => {
    $('#ruta').hidden = true;
    if (sista) { S.stjarnor = [0, 0, 0]; startaNivå(1); }
    else startaNivå(S.niva + 1);
  };
  tala(sista ? DL.FRASER.klar : DL.FRASER.klarniva);
}

/* ---------- start ---------- */
function init() {
  $('#startkotte').innerHTML = kotten('glad');
  $('#spela').addEventListener('click', () => startaNivå(1));
  $('#nasta').addEventListener('click', nästa);
  $('#nivaKnapp').addEventListener('click', () => startaNivå(S.niva % 3 + 1));
  $('#kort').addEventListener('click', (e) => {
    const b = e.target.closest('button[data-kort]');
    if (b) valj(b.dataset.kort);
  });
  $('#ljud').addEventListener('click', () => {
    S.ljud = !S.ljud;
    $('#ljud').textContent = S.ljud ? '🔊' : '🔇';
    $('#ljud').setAttribute('aria-pressed', String(S.ljud));
    if (!S.ljud) { window.__rostStopp && window.__rostStopp(); window.skolappar?.event('sound_off'); }
  });
  /* tangentbord: 1–3 väljer kort, Enter går vidare */
  document.addEventListener('keydown', (e) => {
    if ($('#spel').hidden) return;
    if (e.key === 'Enter') { if (S.klar) nästa(); e.preventDefault(); return; }
    const n = parseInt(e.key, 10);
    if (n >= 1 && n <= 3 && S.kort[n - 1]) valj(S.kort[n - 1].id);
  });
  /* vägledning: pulsa rätt kort efter 9 s stillhet */
  setInterval(() => {
    if (document.hidden || S.klar || S.lage !== 'spel') return;
    if (S.puls) return;
    if (performance.now() - S.last < 9000) return;
    S.puls = S.kort.find((x) => x.ratt).id;
    ritaKort(); window.skolappar?.event('hint');
    S.last = performance.now();
  }, 1000);
}

/* tyst startpunkt för spelkontroll */
window.__nk = { S, startaNivå, visaUppgift, valj, nästa, ritaAllt, UPPGIFTER, DL };
document.addEventListener('DOMContentLoaded', init);
})();
