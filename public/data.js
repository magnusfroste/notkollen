/* data.js – Notkollen. Notläsning, musik åk 4–6 (Lgr22 MU.4-6.2.5).
   Allt innehåll ritas i kod (SVG) – inga bildfiler. Källor: Skolverket (Lgr22),
   läroböcker i musik åk 4–6. Notvärden, tonnamn på G-klavens notsystem och att fylla en takt. */

(function () {
  'use strict';

  var INK = '#3A322A';
  var LINJE = '#6E6758';
  var LINE_Y = [180, 220, 260, 300, 340]; /* 5 notlinjer, överst till underst */

  /* ---------- notsystemet ---------- */
  function notsystem() {
    var s = '<rect x="0" y="0" width="1000" height="520" fill="#FFFDF7"/>';
    for (var i = 0; i < LINE_Y.length; i++) {
      s += '<line x1="200" y1="' + LINE_Y[i] + '" x2="800" y2="' + LINE_Y[i] +
        '" stroke="' + LINJE + '" stroke-width="3"/>';
    }
    /* G-klav: ritad som en klav – spiralen slingrar sig runt G-linjen (2:a linjen underifrån) */
    s += '<path d="M252 314 Q228 316 230 294 Q234 270 262 272 Q292 276 290 306 Q286 342 248 344 ' +
      'Q200 344 200 300 Q202 260 236 228 Q270 196 270 158 Q270 122 256 120 Q240 122 240 160 L256 400 ' +
      'Q258 424 238 424 Q222 422 224 406" fill="none" stroke="' + INK + '" stroke-width="9" ' +
      'stroke-linecap="round" stroke-linejoin="round"/>';
    s += '<circle cx="232" cy="404" r="11" fill="' + INK + '"/>';
    return s;
  }

  /* ---------- en not ---------- */
  /* y = nothuvudets mitt, typ: 'hel'|'halv'|'fjardedel'|'attondel'|'prickadHalv' */
  function not(y, typ, x) {
    x = x || 500;
    var oppen = (typ === 'hel' || typ === 'halv' || typ === 'prickadHalv');
    var stam = (typ !== 'hel');
    var flagga = (typ === 'attondel');
    var prick = (typ === 'prickadHalv');
    var s = '<g>';
    s += '<ellipse cx="' + x + '" cy="' + y + '" rx="30" ry="21" transform="rotate(-18 ' + x + ' ' + y + ')" ' +
      'fill="' + (oppen ? '#FFFDF7' : INK) + '" stroke="' + INK + '" stroke-width="5"/>';
    if (stam) {
      var sx = x + 27, sy1 = y - 6, sy2 = y - 158;
      s += '<line x1="' + sx + '" y1="' + sy1 + '" x2="' + sx + '" y2="' + sy2 +
        '" stroke="' + INK + '" stroke-width="5" stroke-linecap="round"/>';
      if (flagga) {
        s += '<path d="M' + sx + ' ' + sy2 + ' q46 22 30 66 q-8 -34 -30 -40 z" fill="' + INK + '"/>';
      }
    }
    if (prick) s += '<circle cx="' + (x + 52) + '" cy="' + y + '" r="7" fill="' + INK + '"/>';
    s += '</g>';
    return s;
  }

  /* taktlinjer + taktart 4/4 */
  function taktram() {
    var s = '';
    for (var i = 0; i < LINE_Y.length; i++) {
      s += '<line x1="200" y1="' + LINE_Y[i] + '" x2="800" y2="' + LINE_Y[i] + '" stroke="' + LINJE + '" stroke-width="3"/>';
    }
    s += '<line x1="252" y1="180" x2="252" y2="340" stroke="' + INK + '" stroke-width="6"/>';
    s += '<line x1="748" y1="180" x2="748" y2="340" stroke="' + INK + '" stroke-width="6"/>';
    s += '<line x1="740" y1="180" x2="740" y2="340" stroke="' + INK + '" stroke-width="3"/>';
    s += '<text x="300" y="258" text-anchor="middle" font-size="62" font-weight="700" fill="' + INK + '">4</text>';
    s += '<text x="300" y="322" text-anchor="middle" font-size="62" font-weight="700" fill="' + INK + '">4</text>';
    return s;
  }

  /* ---------- scener ---------- */
  var SCENER = {
    /* Nivå 1 – notvärden */
    fjardedel: function () { return notsystem() + not(260, 'fjardedel'); },
    halv: function () { return notsystem() + not(260, 'halv'); },
    hel: function () { return notsystem() + not(260, 'hel'); },
    attondel: function () { return notsystem() + not(260, 'attondel'); },
    prickadHalv: function () { return notsystem() + not(260, 'prickadHalv'); },

    /* Nivå 2 – tonnamn på notsystemet (E4 G4 A4 H4 C5) */
    tonE: function () { return notsystem() + not(340, 'fjardedel'); },
    tonG: function () { return notsystem() + not(300, 'fjardedel'); },
    tonA: function () { return notsystem() + not(280, 'fjardedel'); },
    tonH: function () { return notsystem() + not(260, 'fjardedel'); },
    tonC: function () { return notsystem() + not(240, 'fjardedel'); },

    /* Nivå 3 – fyll takten (4/4) */
    taktEtt: function () { return taktram() + not(260, 'fjardedel', 430); },
    taktTvaHalv: function () { return taktram() + not(260, 'halv', 430); },
    taktTvaFjardedel: function () { return taktram() + not(260, 'fjardedel', 400) + not(260, 'fjardedel', 540); },
    taktHalvOchFjardedel: function () { return taktram() + not(260, 'halv', 400) + not(260, 'fjardedel', 560); },
    taktHel: function () { return taktram() + not(260, 'hel', 500); }
  };

  /* ---------- uppgifter ---------- */
  var UPPGIFTER = [
    /* Nivå 1 – hur många slag får noten? */
    { niva: 1, scen: 'fjardedel', fraga: 'Hur många slag får den här noten?',
      ratt: 'Ett slag – fjärdedelsnot', fel: ['Två slag – halvnot', 'Halvt slag – åttondelsnot'],
      forkl: 'Fjärdedelsnoten är en fylld not med stjälk. Den får ett slag och är grunden i takten.' },
    { niva: 1, scen: 'halv', fraga: 'Hur många slag får den här noten?',
      ratt: 'Två slag – halvnot', fel: ['Ett slag – fjärdedelsnot', 'Fyra slag – helnot'],
      forkl: 'Halvnoten har ett tomt huvud med stjälk. Den får två slag, alltså dubbelt så lång som fjärdedelsnoten.' },
    { niva: 1, scen: 'hel', fraga: 'Hur många slag får den här noten?',
      ratt: 'Fyra slag – helnot', fel: ['Två slag – halvnot', 'Ett slag – fjärdedelsnot'],
      forkl: 'Helnoten har ett tomt huvud utan stjälk. Den får fyra slag och fyller en hel 4/4-takt.' },
    { niva: 1, scen: 'attondel', fraga: 'Hur många slag får den här noten?',
      ratt: 'Halvt slag – åttondelsnot', fel: ['Ett slag – fjärdedelsnot', 'Två slag – halvnot'],
      forkl: 'Åttondelsnoten är en fylld not med stjälk och en flik. Den får ett halvt slag – två åttondelar blir ett slag.' },
    { niva: 1, scen: 'prickadHalv', fraga: 'Hur många slag får noten med pricken?',
      ratt: 'Tre slag – prickad halvnot', fel: ['Två slag – halvnot', 'Fyra slag – helnot'],
      forkl: 'Pricken förlänger noten med hälften. En halvnot (två slag) med prick blir tre slag.' },

    /* Nivå 2 – vilken ton är det? (G-klav) */
    { niva: 2, scen: 'tonE', fraga: 'Vilken ton står det här?',
      ratt: 'E', fel: ['G', 'C'], frekvens: 329.63,
      forkl: 'Noten ligger på den nedersta linjen i G-klaven. Där ligger tonen E.' },
    { niva: 2, scen: 'tonG', fraga: 'Vilken ton står det här?',
      ratt: 'G', fel: ['E', 'A'], frekvens: 392.0,
      forkl: 'Noten ligger på den näst nedersta linjen. Det är G-linjen, tonen G.' },
    { niva: 2, scen: 'tonA', fraga: 'Vilken ton står det här?',
      ratt: 'A', fel: ['G', 'H'], frekvens: 440.0,
      forkl: 'Noten ligger i mellanrummet mellan G- och H-linjerna. Där ligger tonen A.' },
    { niva: 2, scen: 'tonH', fraga: 'Vilken ton står det här?',
      ratt: 'H', fel: ['A', 'C'], frekvens: 493.88,
      forkl: 'Noten ligger på den mittersta linjen. Där ligger tonen H.' },
    { niva: 2, scen: 'tonC', fraga: 'Vilken ton står det här?',
      ratt: 'C', fel: ['H', 'E'], frekvens: 523.25,
      forkl: 'Noten ligger i mellanrummet ovanför H-linjen. Där ligger tonen C.' },

    /* Nivå 3 – fyll takten (4/4) */
    { niva: 3, scen: 'taktEtt', fraga: 'En fjärdedelsnot står i takten. Hur många slag fattas för att fylla 4/4?',
      ratt: 'Tre slag fattas', fel: ['Ett slag fattas', 'Två slag fattas'],
      forkl: 'En 4/4-takt rymmer fyra slag. En fjärdedelsnot tar ett slag, så tre slag fattas.' },
    { niva: 3, scen: 'taktTvaHalv', fraga: 'En halvnot står i takten. Hur många slag fattas för att fylla 4/4?',
      ratt: 'Två slag fattas', fel: ['Ett slag fattas', 'Tre slag fattas'],
      forkl: 'Halvnoten tar två slag. Kvar till fyra slag fattas två slag.' },
    { niva: 3, scen: 'taktTvaFjardedel', fraga: 'Två fjärdedelsnoter står i takten. Hur många slag fattas?',
      ratt: 'Två slag fattas', fel: ['Ett slag fattas', 'Fyra slag fattas'],
      forkl: 'Två fjärdedelsnoter tar två slag. Då fattas två slag till fyra.' },
    { niva: 3, scen: 'taktHalvOchFjardedel', fraga: 'En halvnot och en fjärdedelsnot står i takten. Hur många slag fattas?',
      ratt: 'Ett slag fattas', fel: ['Två slag fattas', 'Tre slag fattas'],
      forkl: 'Halvnoten (två slag) och fjärdedelsnoten (ett slag) blir tre slag tillsammans. Ett slag fattas.' },
    { niva: 3, scen: 'taktHel', fraga: 'En helnot står i takten. Hur många slag fattas för att fylla 4/4?',
      ratt: 'Inget slag – takten är full', fel: ['Ett slag fattas', 'Två slag fattas'],
      forkl: 'Helnoten tar fyra slag och fyller hela 4/4-takten. Inget slag fattas.' }
  ];

  /* ---------- fraser appen säger ---------- */
  var FRASER = {
    niva: [
      'Nivå ett. Notvärden. Titta på noten och välj hur många slag den får.',
      'Nivå två. Tonnamn. Noten står på ett notsystem med G-klav. Vilken ton är det?',
      'Nivå tre. Fyll takten. Hur många slag fattas för att takten ska bli full?'
    ],
    fel1: 'Inte riktigt. Titta på noten en gång till och försök igen.',
    fel2: 'Titta på kortet som pulserar. Där står svaret.',
    klarniva: 'Nivån är klar. Bra jobbat!',
    klar: 'Alla nivåer är klara. Vilken notläsare du är!',
    start: 'Notkollen. Notläsning. Titta på noten och tryck på det som stämmer.'
  };

  function ritaScen(u) {
    var f = SCENER[u.scen];
    return f ? f() : notsystem();
  }

  /* Alla repliker appen säger, exakt som app.js säger dem. */
  function allaMeningar() {
    var ut = [], sedda = {};
    function l(f) { if (f && !sedda[f]) { sedda[f] = 1; ut.push({ text: f, röst: 'sv' }); } }
    l(FRASER.start);
    FRASER.niva.forEach(l);
    UPPGIFTER.forEach(function (u) { l(u.fraga); l(u.forkl); });
    l(FRASER.fel1); l(FRASER.fel2); l(FRASER.klarniva); l(FRASER.klar);
    return ut;
  }

  window.DL = {
    UPPGIFTER: UPPGIFTER, FRASER: FRASER, ritaScen: ritaScen,
    allaMeningar: allaMeningar, SCENER: SCENER,
    antalUppgifter: UPPGIFTER.length
  };
})();
