/* MonTirSportif – navigation : menu ☰ sur mobile, fil d'Ariane, bouton « haut de page » */
(function () {
  var me = document.currentScript || document.querySelector('script[src$="js/nav.js"]');
  var base = me ? me.src.replace(/js\/nav\.js(\?.*)?$/, '') : '';
  var here = location.href.split('#')[0].split('?')[0];
  var key = base && here.indexOf(base) === 0 ? here.slice(base.length) : '';
  if (key === '' || /\/$/.test(key)) key += 'index.html';
  function rel(p) { return base + p; }

  var P = {
    menu: '<line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/>',
    close: '<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>',
    home: '<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>',
    compass: '<circle cx="12" cy="12" r="10"/><polygon points="16.2 7.8 14.1 14.1 7.8 16.2 9.9 9.9 16.2 7.8"/>',
    play: '<polygon points="6 3 20 12 6 21 6 3"/>',
    star: '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>',
    map: '<polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6"/><line x1="8" y1="2" x2="8" y2="18"/><line x1="16" y1="6" x2="16" y2="22"/>'
  };
  function ico(k) { return '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true">' + P[k] + '</svg>'; }

  var T = {
    'index.html': ['Accueil', null],
    'epreuves.html': ['Les épreuves', 'index.html'],
    'epreuves/830-armes-recentes.html': ['830 · Armes récentes', 'epreuves.html'],
    'epreuves/831-vitesse-reglementaire.html': ['831 · Vitesse réglementaire', 'epreuves.html'],
    'epreuves/832-armes-authentiques.html': ['832 · Armes authentiques', 'epreuves.html'],
    'epreuves/820-carabine-initiation.html': ['820 · Carabine d’initiation', 'epreuves.html'],
    'epreuves/822-carabine-assis.html': ['822 · Carabine assis', 'epreuves.html'],
    'epreuves/823-carabine-match.html': ['823 · Carabine de match', 'epreuves.html'],
    'epreuves/821-carabine-semi-auto.html': ['821 · Carabine semi-auto', 'epreuves.html'],
    'epreuves/810-fusil-repetition.html': ['810 · Fusil à répétition', 'epreuves.html'],
    'epreuves/811-fusil-modifie-gc.html': ['811 · Fusil modifié GC', 'epreuves.html'],
    'epreuves/812-fusil-modifie-pc.html': ['812 · Fusil modifié PC', 'epreuves.html'],
    'epreuves/813-fusil-assis.html': ['813 · Fusil assis', 'epreuves.html'],
    'epreuves/815-fusil-semi-auto-gc.html': ['815 · Fusil semi-auto GC', 'epreuves.html'],
    'epreuves/816-fusil-semi-auto-pc.html': ['816 · Fusil semi-auto PC', 'epreuves.html'],
    'deroulement.html': ['Le déroulement d’une épreuve', 'index.html'],
    'decouvrir-tar.html': ['Découvrir le TAR', 'index.html'],
    'reglement-documents.html': ['Le règlement et les documents', 'index.html'],
    'questions-frequentes.html': ['Questions fréquentes', 'index.html'],
    'ras-le-cut-2026.html': ['Le ras le cut 2026', 'reglement-documents.html'],
    'securite-pas-de-tir.html': ['Sécurité et gestion du pas de tir', 'progresser-encadrer.html'],
    'moniteur-tar.html': ['Devenir moniteur TAR', 'progresser-encadrer.html'],
    'progresser-encadrer.html': ['Progresser et encadrer', 'index.html'],
    'technique.html': ['La technique de base', 'progresser-encadrer.html'],
    'techniques-tar.html': ['Les techniques propres au TAR', 'progresser-encadrer.html'],
    'encadrer.html': ['Accueillir et encadrer une séance', 'moniteur-tar.html'],
    'le-club.html': ['Le moniteur dans son club', 'moniteur-tar.html'],
    'c-est-nouveau.html': ["C'est nouveau", 'index.html'],
    'navigation.html': ['Naviguer dans le site', 'index.html'],
    'annonce.html': ['Mon annonce', 'index.html'],
    'plan-du-site.html': ['Plan du site', 'index.html'],
    'outils.html': ['Mes outils', 'index.html'],
    'sequenceur.html': ['Le timer de match', 'outils.html'],
    'mes-scores.html': ['Mes scores et le ras le cut', 'outils.html'],
    'reglages.html': ['Mes réglages par arme', 'outils.html'],
    'controle-avant-match.html': ['Le contrôle avant match', 'outils.html'],
    'commandements.html': ['Les commandements', 'outils.html'],
    'suivi-moniteur.html': ['Mon parcours de moniteur TAR', 'outils.html'],
    'seance-initiation.html': ['La fiche de séance d’initiation', 'outils.html']
  };
  window.MTS_T = T; window.MTS_KEY = key; window.MTS_BASE = base;

  var css = '' +
    /* fil d'Ariane */
    '.crumbs{font-size:.82rem;color:var(--mut,#667);margin:0 0 .7rem;line-height:1.5}' +
    '.crumbs a{color:var(--mut,#667);text-decoration:none}.crumbs a:hover{color:var(--acc);text-decoration:underline}' +
    '.crumbs .sep{margin:0 .35rem;opacity:.6}.crumbs [aria-current]{color:var(--txt,#1b2430);font-weight:600}' +
    '.site-sw{display:inline-flex;align-items:stretch;border:1px solid var(--line,#d5dbe3);border-radius:99px;overflow:hidden;vertical-align:middle;background:var(--card,#fff);margin-right:.1rem}' +
    '.site-sw>*{padding:.1rem .6rem;line-height:1.5;display:inline-flex;align-items:center;gap:.35rem}' +
    '.site-sw .sw-ico{width:16px;height:16px;border-radius:50%}.site-sw .on .sw-ico{background:#fff}' +
    '.crumbs .site-sw .on{background:var(--txt,#1b2430);color:#fff;font-weight:600}' +
    '.crumbs .site-sw a{color:var(--mut,#667);text-decoration:none;font-weight:500}.crumbs .site-sw a:hover{color:var(--acc);background:var(--bg2,#f4f6f8);text-decoration:none}' +
    '@media(max-width:600px){.site-sw{display:flex;flex-wrap:wrap;width:fit-content;max-width:100%;border-radius:12px;margin-bottom:.25rem}}' +
    /* fil d'Ariane */
    '.crumbs{font-size:.82rem;color:var(--mut,#667);margin:0 0 .7rem;line-height:1.5}' +
    '.crumbs a{color:var(--mut,#667);text-decoration:none}.crumbs a:hover{color:var(--acc);text-decoration:underline}' +
    '.crumbs .sep{margin:0 .35rem;opacity:.6}.crumbs [aria-current]{color:var(--txt,#1b2430);font-weight:600}' +
    /* menu ☰ */
    '.burger{display:none;border:1px solid var(--line,#d5dbe3);background:var(--card,#fff);color:var(--txt,#1b2430);border-radius:99px;height:38px;padding:0 .8rem;font:inherit;font-size:.9rem;font-weight:600;cursor:pointer;align-items:center;gap:0;margin-left:auto}' +
    '.mnav{position:fixed;left:0;right:0;bottom:0;z-index:60;background:var(--bg,#e9ecf0);overflow-y:auto;padding:.6rem 1rem 2rem;border-top:1px solid var(--line,#d5dbe3)}' +
    '.mnav[hidden]{display:none}' +
    '.mnav a{display:flex;align-items:center;gap:.6rem;padding:.7rem .8rem;margin:.15rem 0;border-radius:10px;background:var(--card,#fff);color:var(--txt,#1b2430);text-decoration:none;font-size:1rem}' +
    '.mnav a.cur{outline:2px solid var(--acc);font-weight:600}' +
    '.mnav a .ico{margin-right:0;width:1.2rem;height:1.2rem}.mnav a span{display:inline-grid;place-items:center;width:1.5rem;height:1.5rem;border-radius:6px;color:#fff;font-size:.8rem;font-weight:700}' +
    '.mnav a.sub{margin-left:1.2rem;font-size:.92rem}' +
    '.mnav h4{margin:1rem 0 .3rem;font-size:.72rem;text-transform:uppercase;letter-spacing:.08em;color:var(--mut,#667)}' +
    '@media (max-width:1000px){header #nav{display:none!important}.burger{display:inline-flex}}' +
    'body.mnav-open{overflow:hidden}' +
    '@media print{.crumbs,.burger,.mnav,.totop{display:none!important}}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  /* ---------- Fil d'Ariane + bouton Retour vers la page parente ---------- */
  function crumbs() {
    var back = document.querySelector('.back');
    var hero = !back && key === 'index.html' ? document.querySelector('.hero > div') : null;
    if ((!back && !hero) || !T[key]) return;
    var chain = [], k = key, guard = 0;
    while (k && T[k] && guard++ < 8) { chain.unshift(k); k = T[k][1]; }
    var d = document.createElement('div');
    d.className = 'crumbs'; d.setAttribute('role', 'navigation'); d.setAttribute('aria-label', "Fil d'Ariane");
    /* site où l'on est + changement de site */
    var sw = document.createElement('span'); sw.className = 'site-sw'; sw.setAttribute('role', 'group'); sw.setAttribute('aria-label', 'Changer de site');
    sw.innerHTML = '<a href="' + 'https://guide.montirsportif.com/' + ((document.documentElement.lang || 'fr').slice(0, 2) === 'fr' ? '' : (document.documentElement.lang || 'fr').slice(0, 2) + '/') + '" title="' + ({ fr: 'Le guide', en: 'The guide', de: 'Wegweiser', es: 'La guía', it: 'La guida', pt: 'O guia' }[(document.documentElement.lang || 'fr').slice(0, 2)] || 'Le guide') + '"><img class="sw-ico" src="https://guide.montirsportif.com/img/coeur.png" alt="">' + ({ fr: 'Le guide', en: 'The guide', de: 'Wegweiser', es: 'La guía', it: 'La guida', pt: 'O guia' }[(document.documentElement.lang || 'fr').slice(0, 2)] || 'Le guide') + '</a><span class="on" aria-current="true" title="Vous êtes sur le site TAR"><img class="sw-ico" src="' + rel('img/picto-tar-fftir.png') + '" alt="">Site TAR</span><a href="https://pistol.montirsportif.com/" title="Aller sur le site Pistolet"><img class="sw-ico" src="' + rel('img/picto-pistolet-fftir.png') + '" alt="">Pistolet</a><a href="https://prep.montirsportif.com/" title="Aller sur le site Préparation du tireur"><img class="sw-ico" src="' + rel('img/picto-prep.png') + '" alt="">Préparation</a><a href="https://rifle.montirsportif.com/" title="Aller sur le site Carabine"><img class="sw-ico" src="' + rel('img/picto-carabine-fftir.png') + '" alt="">Carabine</a><a href="https://edt.montirsportif.com/" title="Aller sur le site École de tir"><img class="sw-ico" src="' + rel('img/fftir-ecole-de-tir.png') + '" alt="">École de tir</a><a href="https://sq.montirsportif.com/" title="Aller sur SQ (cible électronique Sport Quantum)"><img class="sw-ico" src="' + rel('img/picto-sq.png') + '" alt="">SQ</a><a href="https://thot.montirsportif.com/" title="Aller sur le site Thot"><img class="sw-ico" src="' + rel('img/picto-thot.png') + '" alt="">Thot</a><a href="https://handi.montirsportif.com/" title="Aller sur le site Handi (handi-tir et para-tir)"><img class="sw-ico" src="' + rel('img/picto-handy.png') + '" alt="">Handi</a><a href="https://club.montirsportif.com/" title="Aller sur le site Club (la vie du club)"><img class="sw-ico" src="' + rel('img/picto-club.png') + '" alt="">Club</a><a href="https://iau.montirsportif.com/" title="Aller sur le site Arbalète (l’arbalète IAU)"><img class="sw-ico" src="' + rel('img/picto-arbalete.png') + '" alt="">Arbalète</a><a href="https://prov.montirsportif.com/" title="Aller sur le site Prov (les matchs en Provence)"><img class="sw-ico" src="' + rel('img/picto-prov.png') + '" alt="">Prov</a><a href="https://actu.montirsportif.com/" title="Aller sur le site Actu (l’actualité du tir sportif)"><img class="sw-ico" src="' + rel('img/picto-actu.png') + '" alt="">Actu</a>';
    d.appendChild(sw);
    var s0 = document.createElement('span'); s0.className = 'sep'; s0.textContent = '›'; d.appendChild(s0);
    chain.forEach(function (c, i) {
      if (i) { var s = document.createElement('span'); s.className = 'sep'; s.textContent = '›'; d.appendChild(s); }
      if (i === chain.length - 1) {
        var cur = document.createElement('span'); cur.setAttribute('aria-current', 'page'); cur.textContent = T[c][0]; d.appendChild(cur);
      } else {
        var a = document.createElement('a'); a.href = rel(c); a.textContent = T[c][0]; d.appendChild(a);
      }
    });
    if (hero) { hero.insertBefore(d, hero.firstChild); return; }
    back.parentNode.insertBefore(d, back);
    var parent = T[key][1];
    if (parent) { back.href = rel(parent); back.title = 'Retour : ' + T[parent][0]; }
  }

  /* ---------- Menu ☰ (téléphone et tablette) ---------- */
  function burger() {
    var bar = document.querySelector('header .bar'), nav = document.getElementById('nav');
    if (!bar || !nav) return;
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'burger'; b.setAttribute('aria-expanded', 'false'); b.setAttribute('aria-controls', 'mnav');
    b.innerHTML = ico('menu') + '<span class="bl">Menu</span>';
    bar.appendChild(b);

    var m = document.createElement('div'); m.className = 'mnav'; m.id = 'mnav'; m.hidden = true;
    function add(href, html, cls) {
      var a = document.createElement('a'); a.href = href; a.innerHTML = html; if (cls) a.className = cls;
      var k = a.href.split('#')[0]; if (k === here && !/#/.test(href)) a.classList.add('cur');
      m.appendChild(a); return a;
    }
    function h(t) { var e = document.createElement('h4'); e.textContent = t; m.appendChild(e); }
    add(rel('index.html'), ico('home') + 'Accueil');
    Array.prototype.forEach.call(nav.children, function (el) {
      if (el.tagName === 'A') {
        if (el.textContent.trim() === 'Accueil' || /^https?:/.test(el.getAttribute('href'))) return;
        add(el.getAttribute('href'), el.innerHTML);
      } else if (el.tagName === 'BUTTON' && el.getAttribute('aria-controls')) {
        var mm = document.getElementById(el.getAttribute('aria-controls')); if (!mm) return;
        h(el.textContent.replace('▾', '').trim());
        Array.prototype.forEach.call(mm.querySelectorAll('a'), function (a) {
          var x = add(a.getAttribute('href'), a.innerHTML, a.classList.contains('sub') ? 'sub' : '');
          if (a.target) { x.target = a.target; x.rel = 'noopener'; }
        });
      }
    });
    h('Se repérer');
    add(rel('c-est-nouveau.html'), ico('star') + "C'est nouveau");
    add(rel('navigation.html'), ico('compass') + 'Naviguer dans le site');
    add(rel('plan-du-site.html'), ico('map') + 'Plan du site');
    h('Aussi chez MonTirSportif');
    [['https://guide.montirsportif.com/' + ((document.documentElement.lang || 'fr').slice(0, 2) === 'fr' ? '' : (document.documentElement.lang || 'fr').slice(0, 2) + '/'), ({ fr: 'Le guide', en: 'The guide', de: 'Wegweiser', es: 'La guía', it: 'La guida', pt: 'O guia' }[(document.documentElement.lang || 'fr').slice(0, 2)] || 'Le guide') + ' ↗'], ['https://pistol.montirsportif.com/', 'Le site Pistolet ↗'], ['https://rifle.montirsportif.com/', 'Le site Carabine ↗'], ['https://edt.montirsportif.com/', 'Le site École de tir ↗'], ['https://sq.montirsportif.com/', 'SQ ↗'], ['https://thot.montirsportif.com/', 'Le site Thot ↗'], ['https://club.montirsportif.com/', 'Le site Club ↗'], ['https://iau.montirsportif.com/', 'Le site Arbalète ↗'], ['https://prov.montirsportif.com/', 'Le site Prov ↗'], ['https://actu.montirsportif.com/', 'Le site Actu ↗']].forEach(function (x) { var l = add(x[0], x[1]); l.target = '_blank'; l.rel = 'noopener'; });
    document.body.appendChild(m);

    function place() { var r = document.querySelector('header').getBoundingClientRect(); m.style.top = Math.max(0, r.bottom) + 'px'; }
    function open(o) {
      m.hidden = !o; b.setAttribute('aria-expanded', String(o));
      b.innerHTML = o ? ico('close') + '<span class="bl">Fermer</span>' : ico('menu') + '<span class="bl">Menu</span>';
      document.body.classList.toggle('mnav-open', o); if (o) place();
    }
    b.addEventListener('click', function (e) { e.stopPropagation(); open(m.hidden); });
    m.addEventListener('click', function (e) { if (e.target.closest('a')) open(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') open(false); });
    window.addEventListener('resize', function () { if (window.innerWidth > 1000) open(false); else if (!m.hidden) place(); });
  }

  /* ---------- Bouton « haut de page » ---------- */
  function totop() {
    var t = document.querySelector('.totop');
    if (!t) {
      t = document.createElement('button'); t.type = 'button'; t.className = 'totop';
      t.setAttribute('aria-label', 'Revenir en haut de la page'); t.title = 'Haut de page'; t.textContent = '↑';
      document.body.appendChild(t);
    }
    t.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });
    function upd() { t.classList.toggle('on', window.scrollY > 600); }
    window.addEventListener('scroll', upd, { passive: true }); upd();
  }

  /* ---------- Sommaires : 3 premières entrées + « Voir plus » ---------- */
  function sommMore() {
    if (!document.getElementById('somm-more-css')) {
      var st = document.createElement('style'); st.id = 'somm-more-css';
      st.textContent = '.somm li.somm-hide{display:none}.somm.somm-open li.somm-hide{display:list-item}.somm.somm-more:not(.somm-open) ul,.somm.somm-more:not(.somm-open) .somm-cols{columns:auto}' +
        '.somm-btn{margin:.45rem 0 0;font:inherit;font-size:.82rem;font-weight:600;color:var(--acc);background:none;border:1px solid var(--line,#d5dbe3);border-radius:99px;padding:.25rem .8rem;cursor:pointer}' +
        '.somm-btn:hover{border-color:var(--acc)}@media print{.somm li.somm-hide{display:list-item!important}.somm-btn{display:none!important}}';
      document.head.appendChild(st);
    }
    Array.prototype.forEach.call(document.querySelectorAll('.somm'), function (s) {
      if (s.dataset.more) return; s.dataset.more = '1';
      var items = Array.prototype.filter.call(s.querySelectorAll('li'), function (li) {
        var p = li.parentElement && li.parentElement.closest('li'); return !(p && s.contains(p));
      });
      if (items.length <= 3) return;
      s.classList.add('somm-more');
      items.forEach(function (li, i) { if (i >= 3) li.classList.add('somm-hide'); });
      var b = document.createElement('button'); b.type = 'button'; b.className = 'somm-btn';
      var n = items.length - 3;
      var lab = function () { b.textContent = s.classList.contains('somm-open') ? 'Voir moins ▲' : 'Voir plus (' + n + ') ▼'; b.setAttribute('aria-expanded', s.classList.contains('somm-open') ? 'true' : 'false'); };
      b.addEventListener('click', function () { s.classList.toggle('somm-open'); lab(); });
      lab(); s.appendChild(b);
    });
  }
  function init() { crumbs(); burger(); totop(); sommMore(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();

/* MonTirSportif – « Grand affichage » pour les personnes qui voient mal (texte, boutons et contrastes agrandis) */
(function () {
  var K = 'mts-big';
  function get() { try { return localStorage.getItem(K) === '1'; } catch (e) { return false; } }
  function put(v) { try { localStorage.setItem(K, v ? '1' : '0'); } catch (e) {} }
  if (!document.getElementById('mts-big-css')) {
    var st = document.createElement('style'); st.id = 'mts-big-css';
    st.textContent =
      '.big-btn{display:inline-flex;align-items:center;gap:.35rem;flex:none;margin-left:auto;border:1px solid var(--line,#d3d9e1);background:var(--card,#fff);color:var(--txt,#1b2430);border-radius:99px;height:38px;padding:0 .8rem;font:inherit;font-size:.88rem;font-weight:600;cursor:pointer}' +
      '.big-btn:hover{border-color:var(--mut,#5a6676)}.big-btn b{font-family:Georgia,serif;font-size:1.15em;line-height:1}' +
      '.big-btn[aria-pressed="true"]{background:var(--txt,#1b2430);color:var(--card,#fff);border-color:var(--txt,#1b2430)}' +
      '.big-btn+.burger,.big-btn+.srch-btn{margin-left:.4rem}' +
      '@media(max-width:1240px){.big-btn span{display:none}.big-btn{padding:0 .7rem}}' +
      'html.mts-big{font-size:125%;--mut:#2b3644;--line:#9aa5b4}' +
      'html.mts-big body{font-size:20px;line-height:1.7}' +
      'html.mts-big nav a{font-size:1rem;color:var(--txt)}' +
      'html.mts-big .muted,html.mts-big small,html.mts-big figcaption{color:var(--txt)}' +
      'html.mts-big a:focus-visible,html.mts-big button:focus-visible,html.mts-big select:focus-visible,html.mts-big input:focus-visible{outline:3px solid var(--acc,#e0601f);outline-offset:2px}' +
      'html.mts-big .grid3{grid-template-columns:repeat(2,minmax(0,1fr))}' +
      '@media(max-width:900px){html.mts-big .grid2,html.mts-big .grid3{grid-template-columns:minmax(0,1fr)}}' +
      'html.mts-big header .big-btn,html.mts-big header .burger,html.mts-big header .srch-btn{height:46px;font-size:1rem}' +
      '@media print{.big-btn{display:none!important}html.mts-big{font-size:100%}}';
    document.head.appendChild(st);
  }
  function apply(v) {
    document.documentElement.classList.toggle('mts-big', v);
    Array.prototype.forEach.call(document.querySelectorAll('.big-btn'), function (b) {
      b.setAttribute('aria-pressed', v ? 'true' : 'false');
      b.title = v ? 'Revenir à l’affichage normal' : 'Grand affichage : texte et boutons plus grands';
      b.querySelector('span').textContent = v ? 'Affichage normal' : 'Grand affichage';
    });
    try { document.dispatchEvent(new CustomEvent('mts-big', { detail: v })); } catch (e) {}
  }
  window.mtsBig = { get: get, set: function (v) { put(v); apply(v); } };
  apply(get());
  window.addEventListener('storage', function (e) { if (e.key === K) apply(get()); });
  function btn() {
    var bar = document.querySelector('header .bar');
    if (!bar || bar.querySelector('.big-btn')) return;
    var b = document.createElement('button'); b.type = 'button'; b.className = 'big-btn';
    b.innerHTML = '<b aria-hidden="true">A+</b><span>Grand affichage</span>';
    b.addEventListener('click', function () { window.mtsBig.set(!get()); });
    bar.insertBefore(b, bar.querySelector('.burger') || bar.querySelector('.srch-btn') || null);
    apply(get());
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', btn); else btn();
})();

/* MonTirSportif – fil d'Ariane : liste déroulante pour changer de site */
(function () {
  var me = document.currentScript || document.querySelector('script[src*="js/nav.js"]');
  var base = me ? me.src.replace(/js\/nav\.js(\?.*)?$/, '') : '';
  var GL = (document.documentElement.lang || 'fr').slice(0, 2);
  var S = [
    ['guide', ({ fr: 'Le guide', en: 'The guide', de: 'Wegweiser', es: 'La guía', it: 'La guida', pt: 'O guia' })[GL] || 'Le guide', ({ fr: 'Toutes les pages de tous les sites', en: 'All the pages of all the sites', de: 'Alle Seiten aller Websites', es: 'Todas las páginas de todos los sitios', it: 'Tutte le pagine di tutti i siti', pt: 'Todas as páginas de todos os sites' })[GL] || 'Toutes les pages de tous les sites', 'picto-guide.png'],
    ['pistol', 'Pistolet', 'Pistolet ISSF', 'picto-pistolet-fftir.png'],
    ['prep', 'Préparation', 'La préparation du tireur', 'picto-prep.png'],
    ['rifle', 'Carabine', 'Carabine ISSF', 'picto-carabine-fftir.png'],
    ['edt', 'École de tir', 'Les jeunes de 7 à 14 ans', 'fftir-ecole-de-tir.png'],
    ['sq', 'SQ', 'Cible électronique Sport Quantum', 'picto-sq.png'],
    ['tar', 'TAR', 'Tir aux armes réglementaires', 'picto-tar-fftir.png'],
    ['handi', 'Handi', 'Handi-tir et para-tir', 'picto-handy.png'],
    ['juge', 'Juge', 'Le juge-arbitre', 'picto-juge.png'],
    ['qcm', 'QCM', 'Les QCM du tir sportif', 'picto-qcm.png'],
    ['secu', 'Sécurité', 'Les règles de sécurité', 'picto-secu.png'],
    ['club', 'Club', 'La vie du club', 'picto-club.png'], ['iau', 'Arbalète', 'L’arbalète IAU : match et field', 'picto-arbalete.png'], ['mlaic', 'Armes anciennes', 'Le tir aux armes anciennes (MLAIC)', 'picto-mlaic.png'], ['prov', 'Prov', 'Les matchs en Provence', 'picto-prov.png'],
    ['thot', 'Thot', 'Le dieu égyptien de l’écriture', 'picto-thot.png'],
    ['actu', 'Actu', 'L’actualité du tir sportif', 'picto-actu.png']
  ];
  if (!document.getElementById('mts-sitesw-css')) {
    var st = document.createElement('style'); st.id = 'mts-sitesw-css';
    st.textContent =
      '.site-dd{position:relative;display:inline-block;vertical-align:middle;margin-right:.1rem}' +
      '.site-dd>button{display:inline-flex;align-items:center;gap:.4rem;font:inherit;font-size:inherit;font-weight:600;color:#fff;background:var(--txt,#1b2430);border:1px solid var(--txt,#1b2430);border-radius:99px;padding:.15rem .7rem .15rem .35rem;cursor:pointer;line-height:1.5}' +
      '.site-dd>button:hover,.site-dd>button[aria-expanded="true"]{background:var(--acc,#e0601f);border-color:var(--acc,#e0601f)}' +
      '.site-dd .sw-ico{width:18px;height:18px;border-radius:50%;background:#fff;flex:none}' +
      '.site-dd .caret{font-size:.75em;opacity:.85}' +
      '.site-dd ul{position:absolute;z-index:40;top:calc(100% + 6px);left:0;min-width:260px;margin:0;padding:6px;list-style:none;background:var(--card,#fff);border:1px solid var(--line,#d5dbe3);border-radius:12px;box-shadow:0 10px 30px rgba(27,36,48,.18)}' +
      '.site-dd ul[hidden]{display:none}' +
      '.site-dd li a,.site-dd li span.cur{display:flex;align-items:center;gap:.6rem;padding:.45rem .6rem;border-radius:8px;color:var(--txt,#1b2430);text-decoration:none;line-height:1.25}' +
      '.site-dd li a:hover,.site-dd li a:focus{background:var(--bg2,#f4f6f8);outline:none}' +
      '.site-dd li span.cur{background:var(--bg2,#f4f6f8);font-weight:700}' +
      '.site-dd li small{display:block;color:var(--mut,#5a6676);font-size:.8em;font-weight:400}' +
      '.site-dd li .sw-ico{width:26px;height:26px;background:#fff;border:1px solid var(--line,#d5dbe3)}' +
      '.site-dd li .ok{margin-left:auto;color:var(--acc,#e0601f)}' +
      '@media print{.site-dd ul{display:none!important}}';
    document.head.appendChild(st);
  }
  function current(sw) {
    var h = (location.hostname || '').split('.')[0];
    for (var i = 0; i < S.length; i++) if (S[i][0] === h) return S[i][0];
    var t = (sw.querySelector('.on') || sw).textContent || '';
    for (var j = 0; j < S.length; j++) if (t.indexOf(S[j][1]) >= 0) return S[j][0];
    var m = location.pathname.match(/\/(pistol|prep|rifle|edt|sq|thot|tar|handi|juge|qcm|secu|club|iau|prov|actu)\//); return m ? m[1] : 'pistol';
  }
  function build() {
    var sw = document.querySelector('.crumbs .site-sw');
    if (!sw || sw.dataset.dd) return;
    var cur = current(sw), c = S.filter(function (s) { return s[0] === cur; })[0] || S[0];
    var dd = document.createElement('span'); dd.className = 'site-dd';
    var id = 'site-dd-list';
    var h = '<button type="button" aria-haspopup="true" aria-expanded="false" aria-controls="' + id + '" title="Changer de site MonTirSportif">' +
      '<img class="sw-ico" src="' + base + 'img/' + c[3] + '" alt="">Site ' + c[1] + '<span class="caret" aria-hidden="true">▾</span></button><ul id="' + id + '" hidden aria-label="Les sites MonTirSportif">';
    S.forEach(function (s) {
      var inner = '<img class="sw-ico" src="' + base + 'img/' + s[3] + '" alt=""><span>' + s[1] + '<small>' + s[2] + '</small></span>';
      h += s[0] === cur ? '<li><span class="cur" aria-current="true">' + inner + '<span class="ok" aria-hidden="true">✓</span></span></li>'
                        : '<li><a href="' + (s[0] === 'guide' ? 'https://guide.montirsportif.com/' + (GL === 'fr' ? '' : GL + '/') : 'https://' + s[0] + '.montirsportif.com/') + '">' + inner + '</a></li>';
    });
    dd.innerHTML = h + '</ul>';
    sw.dataset.dd = '1'; sw.parentNode.replaceChild(dd, sw);
    var b = dd.querySelector('button'), ul = dd.querySelector('ul');
    function open(v, focus) { ul.hidden = !v; b.setAttribute('aria-expanded', v ? 'true' : 'false'); if (v && focus) { var f = ul.querySelector('a'); if (f) f.focus(); } }
    b.addEventListener('click', function (e) { e.stopPropagation(); open(ul.hidden, false); });
    b.addEventListener('keydown', function (e) { if (e.key === 'ArrowDown') { e.preventDefault(); open(true, true); } });
    ul.addEventListener('keydown', function (e) {
      var l = Array.prototype.slice.call(ul.querySelectorAll('a')), i = l.indexOf(document.activeElement);
      if (e.key === 'ArrowDown') { e.preventDefault(); (l[i + 1] || l[0]).focus(); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); (l[i - 1] || l[l.length - 1]).focus(); }
      else if (e.key === 'Escape') { open(false); b.focus(); }
    });
    document.addEventListener('click', function (e) { if (!dd.contains(e.target)) open(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !ul.hidden) { open(false); b.focus(); } });
  }
  window.mtsSiteDD = build;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(build, 0); }); else setTimeout(build, 0);
})();

/* MonTirSportif – navigation+ : pages voisines, Mes pages (favoris), barre d'onglets de l'appli, repères hors connexion */
(function () {
  var T = window.MTS_T || {}, key = window.MTS_KEY || '', base = window.MTS_BASE || '';
  var standalone = (window.matchMedia && matchMedia('(display-mode: standalone)').matches) || navigator.standalone === true;
  var FK = 'mts-fav';
  var SKIP = /^(plan-du-site|c-est-nouveau|navigation|mentions-legales|confidentialite|installer-appli|offline|404)\.html$/;

  var st = document.createElement('style'); st.id = 'mts-navplus-css';
  st.textContent =
    '.mts-pn{display:flex;justify-content:space-between;gap:1rem;margin:2.5rem 0 1rem;padding-top:1.2rem;border-top:1px solid var(--line,#d5dbe3)}' +
    '.mts-pn a{display:flex;flex-direction:column;max-width:48%;text-decoration:none;color:var(--txt,#1b2430);border:1px solid var(--line,#d5dbe3);background:var(--card,#fff);border-radius:12px;padding:.6rem .9rem}' +
    '.mts-pn a:hover{border-color:var(--acc,#e0601f)}.mts-pn small{color:var(--mut,#5a6676);font-size:.78rem}.mts-pn b{font-weight:600}.mts-pn .nx{margin-left:auto;text-align:right}' +
    '.fav-btn{border:1px solid var(--line,#d5dbe3);background:var(--card,#fff);color:var(--txt,#1b2430);border-radius:99px;padding:.35rem .85rem;font:inherit;font-size:.85rem;cursor:pointer;display:inline-flex;align-items:center;gap:.35rem;margin-left:.4rem}' +
    '.fav-btn:hover{border-color:var(--acc,#e0601f)}.fav-btn[aria-pressed="true"]{border-color:var(--acc,#e0601f);color:var(--acc,#e0601f)}' +
    '#mts-fav-pan{position:fixed;inset:0;z-index:9998;background:rgba(15,20,28,.55);display:flex;align-items:flex-end;justify-content:center;padding:1rem}#mts-fav-pan[hidden]{display:none}' +
    '#mts-fav-pan .fp{position:relative;background:var(--card,#fff);color:var(--txt,#1b2430);border-radius:16px;max-width:30rem;width:100%;max-height:75vh;overflow:auto;padding:1.2rem 1.2rem 1rem;box-shadow:0 10px 40px rgba(0,0,0,.25)}' +
    '#mts-fav-pan h2{font-size:1.25rem;margin:0 2rem .6rem 0}#mts-fav-pan ul{list-style:none;padding:0;margin:0}#mts-fav-pan li{display:flex;align-items:center;gap:.5rem;border-bottom:1px solid var(--line,#d5dbe3)}' +
    '#mts-fav-pan li a{flex:1;padding:.65rem 0;color:var(--txt,#1b2430);text-decoration:none;font-weight:500}#mts-fav-pan li button{border:0;background:none;font-size:1.3rem;color:var(--mut,#5a6676);cursor:pointer;padding:.2rem .4rem}' +
    '#mts-fav-pan .fp-x{position:absolute;top:.5rem;right:.6rem;border:0;background:none;font-size:1.8rem;line-height:1;cursor:pointer;color:inherit}#mts-fav-pan .fp-n{color:var(--mut,#5a6676);font-size:.92rem;margin:.6rem 0 0}' +
    '.mts-tabs{display:none}' +
    '@media(max-width:900px){html.mts-app .mts-tabs{display:flex;position:fixed;left:0;right:0;bottom:0;z-index:9000;background:var(--card,#fff);border-top:1px solid var(--line,#d5dbe3);padding:.25rem .3rem calc(.25rem + env(safe-area-inset-bottom))}' +
    'html.mts-app body{padding-bottom:calc(64px + env(safe-area-inset-bottom))}html.mts-app .totop{bottom:calc(76px + env(safe-area-inset-bottom))!important}}' +
    '.mts-tabs a,.mts-tabs button{flex:1;display:flex;flex-direction:column;align-items:center;gap:.1rem;border:0;background:none;font:inherit;font-size:.72rem;color:var(--mut,#5a6676);text-decoration:none;padding:.35rem 0;cursor:pointer}' +
    '.mts-tabs svg{width:22px;height:22px}.mts-tabs .on{color:var(--acc,#e0601f)}' +
    '#mts-offline{position:fixed;left:50%;transform:translateX(-50%);bottom:1rem;z-index:9001;background:#1b2430;color:#fff;border-radius:99px;padding:.5rem 1rem;font-size:.85rem;box-shadow:0 4px 16px rgba(0,0,0,.25);max-width:calc(100% - 2rem);text-align:center}' +
    '@media(max-width:900px){html.mts-app #mts-offline{bottom:calc(76px + env(safe-area-inset-bottom))}}#mts-offline[hidden]{display:none}' +
    '.mts-off-ok::after{content:" ✓";color:#1f7a3d;font-weight:700}.mts-off-legend{font-size:.9rem;color:var(--mut,#5a6676)}' +
    '@media print{.mts-pn,.fav-btn,.mts-tabs,#mts-offline,#mts-fav-pan{display:none!important}}';
  document.head.appendChild(st);
  if (standalone) document.documentElement.classList.add('mts-app');

  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function title() {
    var h = document.querySelector('main h1');
    var t = h ? h.textContent : document.title.split(' – ')[0];
    return (T[key] && T[key][0]) || t.replace(/\s+/g, ' ').trim();
  }

  /* ---------- Pages voisines (précédente / suivante) ---------- */
  function pn() {
    var main = document.querySelector('main'); if (!main || !T[key] || document.querySelector('.nextnav') || SKIP.test(key) || key === 'index.html') return;
    var par = T[key][1]; if (par === null || par === undefined) return;
    var sib = Object.keys(T).filter(function (k) { return T[k][1] === par && k.indexOf('#') < 0 && !SKIP.test(k); });
    var i = sib.indexOf(key); if (i < 0 || sib.length < 2) return;
    var p = sib[i - 1], n = sib[i + 1]; if (!p && !n) return;
    var nav = document.createElement('nav'); nav.className = 'mts-pn'; nav.setAttribute('aria-label', 'Pages voisines');
    nav.innerHTML = (p ? '<a class="pv" href="' + base + p + '"><small>← Page précédente</small><b>' + esc(T[p][0]) + '</b></a>' : '') +
      (n ? '<a class="nx" href="' + base + n + '"><small>Page suivante →</small><b>' + esc(T[n][0]) + '</b></a>' : '');
    var ps = main.querySelector('.print-src'); main.insertBefore(nav, ps || null);
  }

  /* ---------- Mes pages (favoris, enregistrés sur l'appareil) ---------- */
  function favs() { try { return JSON.parse(localStorage.getItem(FK) || '[]'); } catch (e) { return []; } }
  function save(l) { try { localStorage.setItem(FK, JSON.stringify(l)); } catch (e) {} }
  function isFav() { return favs().some(function (f) { return f.u === key; }); }
  function syncBtn() {
    var b = document.querySelector('.fav-btn'); if (!b) return; var on = isFav();
    b.setAttribute('aria-pressed', on ? 'true' : 'false');
    b.innerHTML = (on ? '★' : '☆') + '<span>' + (on ? 'Dans mes pages' : 'Mes pages') + '</span>';
    b.title = on ? 'Retirer cette page de « Mes pages »' : 'Ajouter cette page à « Mes pages » (enregistré sur cet appareil)';
  }
  function toggle() {
    var l = favs(), i = -1; l.forEach(function (f, j) { if (f.u === key) i = j; });
    if (i >= 0) l.splice(i, 1); else l.unshift({ u: key, t: title() });
    save(l); syncBtn(); render();
  }
  var pan = null;
  function render() {
    if (!pan) return; var l = favs(), ul = pan.querySelector('ul'), n = pan.querySelector('.fp-n');
    ul.innerHTML = l.map(function (f, j) { return '<li><a href="' + base + f.u + '">★ ' + esc(f.t) + '</a><button type="button" data-i="' + j + '" aria-label="Retirer ' + esc(f.t) + '">×</button></li>'; }).join('');
    n.textContent = l.length ? 'Enregistré sur cet appareil, pour ce site.' : 'Aucune page pour l’instant. Touchez ☆ Mes pages en haut d’une page pour l’ajouter ici.';
  }
  function openPan() {
    if (!pan) {
      pan = document.createElement('div'); pan.id = 'mts-fav-pan'; pan.setAttribute('role', 'dialog'); pan.setAttribute('aria-modal', 'true'); pan.setAttribute('aria-label', 'Mes pages');
      pan.innerHTML = '<div class="fp"><button type="button" class="fp-x" aria-label="Fermer">×</button><h2>★ Mes pages</h2><ul></ul><p class="fp-n"></p></div>';
      pan.addEventListener('click', function (e) {
        var rm = e.target.closest('li button');
        if (rm) { var l = favs(); l.splice(+rm.dataset.i, 1); save(l); render(); syncBtn(); return; }
        if (e.target === pan || e.target.closest('.fp-x') || e.target.closest('li a')) pan.hidden = true;
      });
      document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && pan) pan.hidden = true; });
      document.body.appendChild(pan);
    }
    render(); pan.hidden = false; var x = pan.querySelector('.fp-x'); if (x) x.focus();
  }
  window.mtsFav = { open: openPan };
  function favUi() {
    if (document.querySelector('.theme-head') && !document.getElementById('introuvable') && key !== 'index.html' && !SKIP.test(key) && !document.querySelector('.fav-btn')) {
      var ref = document.querySelector('.theme-head .lis-btn') || document.querySelector('.theme-head .share-wrap') || document.querySelector('.theme-head .back');
      if (ref) {
        var b = document.createElement('button'); b.type = 'button'; b.className = 'fav-btn';
        b.addEventListener('click', toggle);
        ref.parentNode.insertBefore(b, ref.nextSibling); syncBtn();
      }
    }
    var fl = document.querySelector('footer .foot-links');
    if (fl && !fl.querySelector('.fav-open')) {
      var a = document.createElement('a'); a.href = '#'; a.className = 'fav-open'; a.textContent = '★ Mes pages';
      a.addEventListener('click', function (e) { e.preventDefault(); openPan(); });
      fl.appendChild(document.createTextNode(' · ')); fl.appendChild(a);
    }
  }

  /* ---------- Barre d'onglets (appli installée, sur téléphone) ---------- */
  function ico(p) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + p + '</svg>'; }
  function tabs() {
    if (!standalone || document.querySelector('.mts-tabs')) return;
    var t = document.createElement('nav'); t.className = 'mts-tabs'; t.setAttribute('aria-label', 'Navigation de l’appli');
    t.innerHTML =
      '<a href="' + base + '"' + (key === 'index.html' ? ' class="on" aria-current="page"' : '') + '>' + ico('<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>') + 'Accueil</a>' +
      '<button type="button" data-t="s">' + ico('<circle cx="10.5" cy="10.5" r="6.5"/><line x1="15.5" y1="15.5" x2="21" y2="21"/>') + 'Rechercher</button>' +
      '<button type="button" data-t="f">' + ico('<polygon points="12 2 15.1 8.3 22 9.3 17 14.1 18.2 21 12 17.8 5.8 21 7 14.1 2 9.3 8.9 8.3 12 2"/>') + 'Mes pages</button>' +
      '<button type="button" data-t="m">' + ico('<line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/>') + 'Menu</button>';
    t.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      if (b.dataset.t === 's') { if (window.mtsSearch) window.mtsSearch(); else { var sb = document.getElementById('srch-btn'); if (sb) sb.click(); } }
      else if (b.dataset.t === 'f') openPan();
      else if (b.dataset.t === 'm') { var bg = document.querySelector('header .burger'); if (bg) { window.scrollTo({ top: 0 }); bg.click(); } else location.href = base + 'plan-du-site.html'; }
    });
    document.body.appendChild(t);
  }

  /* ---------- Repères hors connexion ---------- */
  function offline() {
    var d = document.getElementById('mts-offline');
    if (!d) { d = document.createElement('div'); d.id = 'mts-offline'; d.setAttribute('role', 'status'); d.hidden = true; d.textContent = 'Hors connexion : les pages déjà enregistrées restent disponibles.'; document.body.appendChild(d); }
    d.hidden = navigator.onLine !== false;
  }
  function planMarks() {
    if (key !== 'plan-du-site.html' || !('caches' in window) || !navigator.serviceWorker || !navigator.serviceWorker.controller) return;
    var links = [].slice.call(document.querySelectorAll('main a[href]')).filter(function (a) { return a.origin === location.origin && /\.html$|\/$/.test(a.pathname); });
    var any = 0, n = links.length; if (!n) return;
    links.forEach(function (a) {
      caches.match(a.href.split('#')[0], { ignoreSearch: true }).then(function (r) {
        if (r) { a.classList.add('mts-off-ok'); a.title = 'Disponible hors connexion sur cet appareil'; any++; }
        if (--n === 0 && any) {
          var h = document.querySelector('main h1');
          if (h && !document.querySelector('.mts-off-legend')) { var p = document.createElement('p'); p.className = 'mts-off-legend'; p.innerHTML = '<span style="color:#1f7a3d;font-weight:700">✓</span> = page disponible hors connexion sur cet appareil.'; var hd = h.closest('.theme-head') || h.parentNode; hd.appendChild(p); }
        }
      });
    });
  }

  function init() { pn(); tabs(); offline(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
  window.addEventListener('load', function () { favUi(); setTimeout(planMarks, 300); });
  window.addEventListener('online', offline); window.addEventListener('offline', offline);
})();
/* fin navigation+ */

/* MonTirSportif – application installable et fonctionnement hors connexion (voir sw.js) + bouton « Installer » */
(function () {
  var s = document.currentScript;
  var base = s && s.src ? s.src.replace(/js\/nav\.js(\?.*)?$/, '') : '';
  if ('serviceWorker' in navigator && base && (location.protocol === 'https:' || location.hostname === 'localhost')) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register(base + 'sw.js', { scope: base }).catch(function () {});
    });
  }

  var GUIDE = 'https://pistol.montirsportif.com/installer-appli.html';
  var standalone = (window.matchMedia && matchMedia('(display-mode: standalone)').matches) || navigator.standalone === true;
  /* Dans une appli installée : les liens vers un AUTRE site MonTirSportif s'ouvrent toujours dans le navigateur,
     pour garder l'appli intacte et avoir un comportement prévisible. */
  if (standalone) {
    document.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('a[href]');
      if (!a) return;
      var h = a.hostname || '';
      if (h !== location.hostname && /(^|\.)montirsportif\.(com|fr)$/i.test(h)) {
        a.target = '_blank'; a.rel = 'noopener';
      }
    }, true);
    return;
  }
  var ios = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  var evt = null;

  if (!document.getElementById('mts-inst-css')) {
    var st = document.createElement('style'); st.id = 'mts-inst-css';
    st.textContent =
      '.inst-btn{display:inline-flex;align-items:center;gap:.35rem;flex:none;margin-left:auto;border:1px solid var(--acc,#e0601f);background:var(--acc,#e0601f);color:#fff;border-radius:99px;height:38px;padding:0 .8rem;font:inherit;font-size:.88rem;font-weight:600;cursor:pointer}' +
      '.inst-btn[hidden]{display:none}.inst-btn:hover{filter:brightness(.92)}.inst-btn svg{width:1.05rem;height:1.05rem}' +
      '.inst-btn:not([hidden])+.big-btn{margin-left:.4rem}' +
      '@media(max-width:1240px){.inst-btn span{display:none}.inst-btn{padding:0;width:38px;justify-content:center}}' +
      'header.mts-compact .inst-btn span,header.mts-compact .big-btn span,header.mts-compact .srch-btn span{display:none}header.mts-compact .inst-btn{padding:0;width:38px;justify-content:center}header.mts-compact .srch-btn{padding:.45rem}' +
      'html.mts-big header .inst-btn{height:46px;font-size:1rem}' +
      '#mts-inst-aide{position:fixed;inset:0;z-index:9999;background:rgba(15,20,28,.55);display:flex;align-items:flex-end;justify-content:center;padding:1rem}' +
      '#mts-inst-aide[hidden]{display:none}' +
      '#mts-inst-aide .ia-box{position:relative;background:var(--card,#fff);color:var(--txt,#1b2430);border-radius:16px;max-width:26rem;width:100%;padding:1.3rem 1.3rem 1rem;box-shadow:0 10px 40px rgba(0,0,0,.25);font-size:1rem;line-height:1.5}' +
      '#mts-inst-aide h2{font-size:1.25rem;margin:0 2rem .7rem 0}#mts-inst-aide ol{margin:0 0 .6rem;padding-left:1.3rem}#mts-inst-aide li{margin-bottom:.5rem}' +
      '#mts-inst-aide .ia-n{margin:.3rem 0 0;font-size:.9rem;color:var(--mut,#5a6676)}#mts-inst-aide .ia-n a{color:var(--acc,#e0601f)}' +
      '#mts-inst-aide .ia-x{position:absolute;top:.5rem;right:.6rem;border:0;background:none;font-size:1.8rem;line-height:1;cursor:pointer;color:inherit}' +
      '@media print{.inst-btn,#mts-inst-aide{display:none!important}}';
    document.head.appendChild(st);
  }

  /* Sur iPhone/iPad, Safari ne permet pas l'installation en un clic : on explique les étapes sur place, pour CE site */
  function aide() {
    var old = document.getElementById('mts-inst-aide'); if (old) { old.hidden = false; return; }
    var m = document.querySelector('meta[name="apple-mobile-web-app-title"]');
    var nom = m ? m.content : 'MonTirSportif';
    var share = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-label="Partager" style="vertical-align:-4px"><path d="M12 15V3"/><path d="M8 7l4-4 4 4"/><path d="M5 11v9a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-9"/></svg>';
    var d = document.createElement('div'); d.id = 'mts-inst-aide';
    d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true'); d.setAttribute('aria-labelledby', 'mts-inst-t');
    d.innerHTML = '<div class="ia-box"><button type="button" class="ia-x" aria-label="Fermer">×</button>' +
      '<h2 id="mts-inst-t">Installer l’appli ' + nom + '</h2>' +
      '<ol><li>Touchez le bouton <b>Partager</b> ' + share + ' de Safari (en bas de l’écran sur iPhone, en haut sur iPad).</li>' +
      '<li>Faites défiler et touchez <b>Sur l’écran d’accueil</b>.</li>' +
      '<li>Touchez <b>Ajouter</b> : l’icône <b>' + nom + '</b> apparaît sur votre écran d’accueil.</li></ol>' +
      '<p class="ia-n">Pas de bouton Partager ? Ouvrez cette page dans Safari.</p>' +
      '<p class="ia-n"><a href="' + GUIDE + '#iphone" target="_blank" rel="noopener">Mode d’emploi complet ↗</a></p></div>';
    function close() { d.hidden = true; }
    d.addEventListener('click', function (e) { if (e.target === d || e.target.closest('.ia-x')) close(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
    document.body.appendChild(d);
    d.querySelector('.ia-x').focus();
  }

  var b = null;
  /* Si le menu du haut déborde (écran d'ordinateur), on ne garde que les icônes des boutons de droite */
  function fit() {
    var h = document.querySelector('header'), n = document.getElementById('nav'); if (!h || !n) return;
    h.classList.remove('mts-compact');
    if (n.scrollWidth > n.clientWidth + 1) h.classList.add('mts-compact');
  }
  window.addEventListener('resize', fit); window.addEventListener('load', fit);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
  function show() { if (b) b.hidden = !(evt || ios); fit(); }
  function btn() {
    var bar = document.querySelector('header .bar');
    if (!bar || bar.querySelector('.inst-btn')) return;
    b = document.createElement('button'); b.type = 'button'; b.className = 'inst-btn'; b.hidden = true;
    b.title = 'Installer ce site comme une appli sur votre appareil (utilisable même sans réseau)';
    b.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12"/><path d="M7 10l5 5 5-5"/><path d="M5 21h14"/></svg><span>Installer l’appli</span>';
    b.setAttribute('aria-label', 'Installer l’appli');
    b.addEventListener('click', function () {
      if (evt) {
        evt.prompt();
        evt.userChoice.then(function (c) { if (c.outcome === 'accepted') b.hidden = true; evt = null; show(); });
      } else {
        aide();
      }
    });
    bar.insertBefore(b, bar.querySelector('.big-btn') || bar.querySelector('.burger') || bar.querySelector('.srch-btn') || null);
    show();
  }
  window.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); evt = e; show(); });
  window.addEventListener('appinstalled', function () { evt = null; if (b) b.hidden = true; });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', btn); else btn();
})();

/* ---------- Drapeau sur les liens qui changent de langue (MonTirSportif) ---------- */
(function () {
  'use strict';
  if (window.MTS_LF) return; window.MTS_LF = 1;
  var F = {
    fr: '<svg viewBox="0 0 3 2" aria-hidden="true"><rect width="1" height="2" fill="#002654"/><rect x="1" width="1" height="2" fill="#fff"/><rect x="2" width="1" height="2" fill="#ce1126"/></svg>',
    en: '<svg viewBox="0 0 60 40" preserveAspectRatio="none" aria-hidden="true"><clipPath id="mts-lf-gb"><path d="M30,20 h30 v20 z v20 h-30 z h-30 v-20 z v-20 h30 z"/></clipPath><path d="M0,0 v40 h60 v-40 z" fill="#012169"/><path d="M0,0 L60,40 M60,0 L0,40" stroke="#fff" stroke-width="8"/><path d="M0,0 L60,40 M60,0 L0,40" clip-path="url(#mts-lf-gb)" stroke="#C8102E" stroke-width="5"/><path d="M30,0 v40 M0,20 h60" stroke="#fff" stroke-width="12"/><path d="M30,0 v40 M0,20 h60" stroke="#C8102E" stroke-width="7"/></svg>',
    es: '<svg viewBox="0 0 3 2" aria-hidden="true"><rect width="3" height="2" fill="#AA151B"/><rect y=".5" width="3" height="1" fill="#F1BF00"/></svg>',
    it: '<svg viewBox="0 0 3 2" aria-hidden="true"><rect width="1" height="2" fill="#009246"/><rect x="1" width="1" height="2" fill="#fff"/><rect x="2" width="1" height="2" fill="#CE2B37"/></svg>',
    de: '<svg viewBox="0 0 5 3" preserveAspectRatio="none" aria-hidden="true"><rect width="5" height="1" fill="#000"/><rect y="1" width="5" height="1" fill="#DD0000"/><rect y="2" width="5" height="1" fill="#FFCE00"/></svg>',
    pt: '<svg viewBox="0 0 3 2" aria-hidden="true"><rect width="3" height="2" fill="#DA291C"/><rect width="1.2" height="2" fill="#046A38"/><circle cx="1.2" cy="1" r=".38" fill="#FFE900"/><circle cx="1.2" cy="1" r=".24" fill="#DA291C"/><circle cx="1.2" cy="1" r=".15" fill="#fff"/></svg>'
  };
  var N = {
    fr: { fr: 'Page en français', en: 'Page en anglais', es: 'Page en espagnol', de: 'Page en allemand', it: 'Page en italien', pt: 'Page en portugais' },
    en: { fr: 'Page in French', en: 'Page in English', es: 'Page in Spanish', de: 'Page in German', it: 'Page in Italian', pt: 'Page in Portuguese' },
    es: { fr: 'Página en francés', en: 'Página en inglés', es: 'Página en español', de: 'Página en alemán', it: 'Página en italiano', pt: 'Página en portugués' },
    de: { fr: 'Seite auf Französisch', en: 'Seite auf Englisch', es: 'Seite auf Spanisch', de: 'Seite auf Deutsch', it: 'Seite auf Italienisch', pt: 'Seite auf Portugiesisch' },
    it: { fr: 'Pagina in francese', en: 'Pagina in inglese', es: 'Pagina in spagnolo', de: 'Pagina in tedesco', it: 'Pagina in italiano', pt: 'Pagina in portoghese' },
    pt: { fr: 'Página em francês', en: 'Página em inglês', es: 'Página em espanhol', de: 'Página em alemão', it: 'Página em italiano', pt: 'Página em português' }
  };
  var cur = ((document.documentElement.getAttribute('lang') || 'fr').slice(0, 2)).toLowerCase();
  if (!F[cur]) cur = 'fr';
  var names = N[cur];
  var css = document.createElement('style');
  css.textContent = '.mts-lf{display:inline-block;width:1.15em;height:.77em;margin:0 0 0 .35em;vertical-align:-.04em;border-radius:2px;overflow:hidden;box-shadow:0 0 0 1px rgba(0,0,0,.22);flex:none;line-height:0}' +
    '.mts-lf svg{width:100%;height:100%;display:block}' +
        '@media print{.mts-lf{box-shadow:none}}';
  document.head.appendChild(css);
  function target(a) {
    var h = a.getAttribute('href');
    if (!h || h.charAt(0) === '#' || /^(mailto|tel|javascript):/i.test(h)) return null;
    var u; try { u = new URL(a.href, location.href); } catch (e) { return null; }
    if (!/(^|\.)montirsportif\.com$/i.test(u.hostname) && u.hostname !== location.hostname) return null;
    /* le guide est multilingue : sa langue est dans ?lang=, pas dans le chemin */
    if (/^guide\./i.test(u.hostname)) { var gl = (u.searchParams.get('lang') || (u.pathname.match(/^\/(en|de|es|it|pt)\//) || [])[1] || '').toLowerCase(); return /^(en|es|de|it|pt)$/.test(gl) ? gl : 'fr'; }
    var p = u.pathname;
    if (/\.[a-z0-9]{2,5}$/i.test(p) && !/\.html?$/i.test(p)) return null;
    var m = p.match(/^\/(en|es|de|it|pt)(\/|$)/);
    return m ? m[1] : 'fr';
  }
  function mark(root) {
    var list = (root && root.querySelectorAll) ? root.querySelectorAll('a[href]') : [];
    for (var i = 0; i < list.length; i++) {
      var a = list[i];
      if (a.hasAttribute('data-lf') || a.hasAttribute('data-noflag') || a.closest('.lang-sw,[data-noflag]')) continue;
      var t = target(a);
      a.setAttribute('data-lf', t || '');
      if (!t || t === cur) continue;
      if (a.querySelector('.mts-lf')) continue;
      var s = document.createElement('span');
      s.className = 'mts-lf'; s.innerHTML = F[t];
      s.setAttribute('role', 'img'); s.setAttribute('aria-label', names[t]); s.title = names[t];
      a.appendChild(s);
      if (!a.hasAttribute('hreflang')) a.setAttribute('hreflang', t);
    }
  }
  function go() {
    mark(document.body);
    if (window.MutationObserver) {
      var pend = null;
      new MutationObserver(function (ms) {
        if (pend) return;
        pend = setTimeout(function () { pend = null; mark(document.body); }, 120);
      }).observe(document.body, { childList: true, subtree: true });
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
})();

/* MonTirSportif – Sommaire en pastilles : section en cours allumée, barre de lecture, barre collante pendant la lecture */
(function () {
  var LG = (document.documentElement.lang || 'fr').slice(0, 2);
  var TX = {
    fr: ['Voir tout (', 'Réduire'], en: ['Show all (', 'Show less'], es: ['Ver todo (', 'Ver menos'],
    de: ['Alle zeigen (', 'Weniger'], pt: ['Ver tudo (', 'Ver menos'], it: ['Vedi tutto (', 'Mostra meno']
  }[LG] || ['Voir tout (', 'Réduire'];
  var MAX = 10;
  function css() {
    if (document.getElementById('somm-pills-css')) return;
    var st = document.createElement('style'); st.id = 'somm-pills-css';
    st.textContent =
      '.somm.sp ul{columns:auto!important;list-style:none;padding:0;margin:0;display:flex;flex-wrap:wrap;gap:.4rem}' +
      '.somm.sp .somm-cols{columns:auto!important}.somm.sp .somm-grp{margin:0 0 .55rem}' +
      '.somm.sp li{margin:0;display:flex}.somm.sp li>span{display:none}' +
      '.somm.sp li a{display:inline-block;padding:.3rem .75rem;border:1px solid var(--line,#d3d9e1);border-radius:99px;background:var(--card,#fff);color:var(--txt,#1b2430);font-weight:600;font-size:.86rem;line-height:1.3;text-decoration:none;transition:background .15s,border-color .15s}' +
      '.somm.sp li a:hover{border-color:var(--acc);color:var(--acc);text-decoration:none}' +
      '.somm.sp li a.on,.sp-bar a.on{background:color-mix(in srgb,var(--acc) 14%,var(--card,#fff));border-color:var(--acc);color:var(--txt,#1b2430)}' +
      '.somm.sp li.sp-hide{display:none}.somm.sp.sp-open li.sp-hide{display:flex}.somm.sp .somm-grp.sp-hide{display:none}.somm.sp.sp-open .somm-grp.sp-hide{display:block}' +
      '.sp-prog{height:4px;border-radius:2px;background:var(--line,#d3d9e1);margin:.6rem 0 0;overflow:hidden}' +
      '.sp-prog i{display:block;height:100%;width:0;background:var(--acc);border-radius:2px;transition:width .15s}' +
      '.sp-bar{position:fixed;left:0;right:0;z-index:9;background:var(--card,#fff);border-bottom:1px solid var(--line,#d3d9e1);transform:translateY(-120%);opacity:0;transition:transform .2s,opacity .2s;pointer-events:none}' +
      '.sp-bar.show{transform:none;opacity:1;pointer-events:auto}' +
      '.sp-row{display:flex;gap:.4rem;overflow-x:auto;padding:.45rem .8rem;scrollbar-width:none;max-width:1100px;margin:0 auto}.sp-row::-webkit-scrollbar{display:none}' +
      '.sp-bar a{flex:none;max-width:16rem;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;padding:.25rem .7rem;border:1px solid var(--line,#d3d9e1);border-radius:99px;color:var(--txt,#1b2430);font-size:.8rem;font-weight:600;text-decoration:none;background:var(--card,#fff)}' +
      '.sp-bar .sp-prog{margin:0;border-radius:0;height:3px}' +
      'html{scroll-padding-top:7.5rem}@media print{.sp-bar,.sp-prog,.somm-btn{display:none!important}.somm.sp li.sp-hide{display:flex!important}.somm.sp .somm-grp.sp-hide{display:block!important}}';
    document.head.appendChild(st);
  }
  function init() {
    var somms = Array.prototype.filter.call(document.querySelectorAll('nav.somm'), function (s) {
      return s.querySelectorAll('li a').length >= 1;
    });
    if (!somms.length) return;
    css();
    var targets = [], seen = {};
    somms.forEach(function (s, k) {
      s.classList.add('sp'); s.classList.remove('somm-more', 'somm-open');
      Array.prototype.forEach.call(s.querySelectorAll('.somm-btn'), function (b) { b.remove(); });
      var lis = Array.prototype.slice.call(s.querySelectorAll('li')), grps = Array.prototype.slice.call(s.querySelectorAll('.somm-grp'));
      lis.forEach(function (li, i) {
        li.classList.remove('somm-hide');
        var a = li.querySelector('a'), sp = li.querySelector(':scope>span');
        if (a && sp && !a.title) a.title = sp.textContent.replace(/^\s*[—–-]\s*/, '');
        if (!grps.length && lis.length > MAX + 2 && i >= MAX) li.classList.add('sp-hide');
      });
      if (lis.length > MAX + 2 && grps.length) { var cnt = 0; grps.forEach(function (g, j) { cnt += g.querySelectorAll('li').length; if (j > 0 && cnt > MAX) g.classList.add('sp-hide'); }); }
      if (lis.length > MAX + 2) {
        var b = document.createElement('button'); b.type = 'button'; b.className = 'somm-btn';
        var lab = function () { var o = s.classList.contains('sp-open'); b.textContent = o ? TX[1] + ' ▲' : TX[0] + lis.length + ') ▼'; b.setAttribute('aria-expanded', o ? 'true' : 'false'); };
        b.addEventListener('click', function () { s.classList.toggle('sp-open'); lab(); });
        lab(); s.appendChild(b);
      }
      Array.prototype.forEach.call(s.querySelectorAll('a[href^="#"]'), function (a) {
        var id = decodeURIComponent(a.getAttribute('href').slice(1)), el = id && document.getElementById(id);
        if (el && !seen[id]) { seen[id] = 1; targets.push({ id: id, el: el, label: a.textContent.trim(), title: a.title }); }
      });
    });
    if (targets.length < 2) return;
    targets.sort(function (x, y) { return x.el.compareDocumentPosition(y.el) & 2 ? 1 : -1; });
    var main = somms[0];
    var p0 = document.createElement('div'); p0.className = 'sp-prog'; p0.setAttribute('aria-hidden', 'true'); p0.innerHTML = '<i></i>'; main.appendChild(p0);
    var bar = document.createElement('div'); bar.className = 'sp-bar';
    bar.setAttribute('role', 'navigation'); bar.setAttribute('aria-label', main.getAttribute('aria-label') || 'Sommaire');
    var row = document.createElement('div'); row.className = 'sp-row';
    targets.forEach(function (t) { var a = document.createElement('a'); a.href = '#' + t.id; a.textContent = t.label; if (t.title) a.title = t.title; row.appendChild(a); });
    bar.appendChild(row);
    var bp = document.createElement('div'); bp.className = 'sp-prog'; bp.innerHTML = '<i></i>'; bar.appendChild(bp);
    var acc = getComputedStyle(main).getPropertyValue('--acc'); if (acc) bar.style.setProperty('--acc', acc.trim());
    document.body.appendChild(bar);
    var hdr = document.querySelector('header'), last = '', tick = false;
    function update() {
      tick = false;
      var top = hdr && getComputedStyle(hdr).position !== 'static' ? hdr.getBoundingClientRect().bottom : 0;
      if (top < 0) top = 0;
      bar.style.top = top + 'px';
      var off = top + bar.offsetHeight + 24, cur = '';
      for (var i = 0; i < targets.length; i++) { if (targets[i].el.getBoundingClientRect().top - off <= 0) cur = targets[i].id; else break; }
      var mb = main.getBoundingClientRect().bottom;
      bar.classList.toggle('show', mb < top);
      var first = targets[0].el.getBoundingClientRect().top + scrollY, lastEl = targets[targets.length - 1].el;
      var end = lastEl.getBoundingClientRect().bottom + scrollY - innerHeight;
      var pct = end > first ? Math.min(100, Math.max(0, (scrollY + off - first) / (end - first + off) * 100)) : 0;
      Array.prototype.forEach.call(document.querySelectorAll('.sp-prog i'), function (i) { i.style.width = pct.toFixed(1) + '%'; });
      if (cur !== last) {
        last = cur;
        Array.prototype.forEach.call(document.querySelectorAll('.somm.sp a.on,.sp-bar a.on'), function (a) { a.classList.remove('on'); a.removeAttribute('aria-current'); });
        if (cur) Array.prototype.forEach.call(document.querySelectorAll('.somm.sp a[href="#' + CSS.escape(cur) + '"],.sp-bar a[href="#' + CSS.escape(cur) + '"]'), function (a) {
          a.classList.add('on'); a.setAttribute('aria-current', 'true');
          if (a.parentNode === row) row.scrollTo({ left: a.offsetLeft - row.clientWidth / 2 + a.offsetWidth / 2, behavior: 'smooth' });
        });
      }
    }
    function req() { if (!tick) { tick = true; requestAnimationFrame(update); } }
    addEventListener('scroll', req, { passive: true }); addEventListener('resize', req); update();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else setTimeout(init, 0);
})();

/* MonTirSportif – stabilité au chargement (commun à tous les sites).
   Tout ce que les scripts ajoutent en haut de la page est placé en une seule fois, avant le premier affichage
   qui suit le chargement de la page, et à une place déjà réservée par la feuille de style (bloc « Stabilité au chargement ») :
   - le fil d'Ariane, sur une ligne de hauteur fixe, avec le sélecteur de site déjà en menu déroulant ;
   - le bouton « ☆ Favori » de la page et le bouton « ★ Mes favoris » de l'en-tête, avec leur état connu
     (copie locale de la liste commune, tenue à jour par https://guide.montirsportif.com/js/favoris-commun.js).
   favoris-commun.js reprend ensuite ces mêmes boutons au lieu d'en créer d'autres. */
(function () {
  if (window.MTS_STAB) return; window.MTS_STAB = true;
  var LANGS = ['fr', 'en', 'de', 'es', 'it', 'pt'];
  var lg = (document.documentElement.getAttribute('lang') || 'fr').slice(0, 2).toLowerCase(), li = LANGS.indexOf(lg); if (li < 0) { li = 0; lg = 'fr'; }
  var T = {
    add: ['Favori', 'Favourite', 'Favorit', 'Favorito', 'Preferito', 'Favorito'],
    on: ['Dans mes favoris', 'In my favourites', 'In meinen Favoriten', 'En mis favoritos', 'Nei miei preferiti', 'Nos meus favoritos'],
    addT: ['Ajouter cette page à mes favoris', 'Add this page to my favourites', 'Diese Seite zu meinen Favoriten hinzufügen', 'Añadir esta página a mis favoritos', 'Aggiungi questa pagina ai miei preferiti', 'Adicionar esta página aos meus favoritos'],
    remT: ['Retirer cette page de mes favoris', 'Remove this page from my favourites', 'Diese Seite aus meinen Favoriten entfernen', 'Quitar esta página de mis favoritos', 'Rimuovi questa pagina dai miei preferiti', 'Retirar esta página dos meus favoritos'],
    mine: ['Mes favoris', 'My favourites', 'Meine Favoriten', 'Mis favoritos', 'I miei preferiti', 'Os meus favoritos'],
    home: ['Accueil', 'Home', 'Startseite', 'Inicio', 'Home', 'Início'],
    fil: ['Fil d’Ariane', 'Breadcrumb', 'Brotkrumennavigation', 'Ruta de navegación', 'Percorso di navigazione', 'Trilho de navegação']
  };
  var SKIP = /\/(plan-du-site|c-est-nouveau|navigation|mentions-legales|confidentialite|installer-appli|offline|404)\.html$/;
  function norm(u) { try { var x = new URL(u, location.href); x.pathname = x.pathname.replace(/\/index\.html$/, '/'); x.search = ''; x.hash = ''; return x.href; } catch (e) { return ''; } }
  var can = document.querySelector('link[rel="canonical"]'), ICI;
  try { ICI = norm(can && can.href && new URL(can.href).hostname === location.hostname ? can.href : location.href); } catch (e) { ICI = norm(location.href); }
  function cache() { try { var c = JSON.parse(localStorage.getItem('mts-favc-cache') || 'null'); return Array.isArray(c) ? c : null; } catch (e) { return null; } }
  /* anciens « Mes pages » du site (si le guide n'a jamais répondu sur cet appareil) */
  var FK = 'mts-fav' + (lg === 'fr' ? '' : '-' + (/^(de|it|pt)$/.test(lg) ? lg : 'en'));
  function locaux() { try { var v = JSON.parse(localStorage.getItem(FK) || '[]'); return Array.isArray(v) ? v : []; } catch (e) { return []; } }
  function cleLocale() { return window.MTS_KEY || ''; }
  function estFavori() {
    var c = cache(); if (c) return c.indexOf(ICI) >= 0;
    var k = cleLocale(); return !!k && locaux().some(function (f) { return f && f.u === k; });
  }
  function libelle(on) {
    return '<b aria-hidden="true">' + (on ? '★' : '☆') + '</b>' +
      (on ? '<span class="fv-long">' + T.on[li] + '</span><span class="fv-short">' + T.add[li] + '</span>' : '<span>' + T.add[li] + '</span>');
  }
  window.MTS_FAV_LIBELLE = libelle;

  /* ---------- fil d'Ariane : une ligne, le chemin peut être abrégé (…), sélecteur de site déjà construit ---------- */
  function fil() {
    var d = document.querySelector('.crumbs');
    var back = document.querySelector('.theme-head > .back');
    if (!d && back) {
      /* page absente de la table du site : fil minimal, pour ne pas laisser vide la place réservée */
      var h1 = document.querySelector('main h1');
      d = document.createElement('div'); d.className = 'crumbs'; d.setAttribute('role', 'navigation'); d.setAttribute('aria-label', T.fil[li]);
      var sw = document.createElement('span'); sw.className = 'site-sw'; d.appendChild(sw);
      var acc = (window.MTS_T && window.MTS_T['index.html'] && window.MTS_T['index.html'][0]) || T.home[li];
      d.insertAdjacentHTML('beforeend', '<span class="sep">›</span><a href="' + (window.MTS_BASE || './') + '">' + acc + '</a><span class="sep">›</span><span aria-current="page"></span>');
      d.lastChild.textContent = h1 ? h1.textContent.replace(/\s+/g, ' ').trim() : document.title.split(/ [–|-] /)[0];
      back.parentNode.insertBefore(d, back);
    }
    if (!d) return;
    if (window.mtsSiteDD) { try { window.mtsSiteDD(); } catch (e) {} }
    if (!d.querySelector('.fil-suite')) {
      var s = document.createElement('span'); s.className = 'fil-suite';
      var first = d.querySelector('.site-dd, .site-sw');
      Array.prototype.slice.call(d.childNodes).forEach(function (n) { if (n !== first) s.appendChild(n); });
      d.appendChild(s);
    }
  }

  /* ---------- bouton « ☆ Favori » de la page ---------- */
  function favori() {
    if (document.querySelector('.fav-btn.mts-favc') || document.getElementById('introuvable') || SKIP.test(location.pathname) || document.querySelector('meta[http-equiv="refresh"]')) return;
    var on = estFavori();
    var b = document.createElement('button'); b.type = 'button'; b.className = 'fav-btn mts-favc';
    b.setAttribute('aria-pressed', on ? 'true' : 'false'); b.title = on ? T.remT[li] : T.addT[li]; b.innerHTML = libelle(on);
    /* tant que le guide n'a pas répondu : favori gardé sur cet appareil (repris ensuite dans la liste commune) */
    b.addEventListener('click', function () {
      if (b.getAttribute('data-favc')) return;
      var k = cleLocale(); if (!k) return;
      var l = locaux(), i = -1; l.forEach(function (f, j) { if (f && f.u === k) i = j; });
      var h = document.querySelector('main h1'), t = h ? h.textContent.replace(/\s+/g, ' ').trim() : document.title;
      if (i >= 0) l.splice(i, 1); else l.unshift({ u: k, t: t });
      try { localStorage.setItem(FK, JSON.stringify(l)); } catch (e) {}
      var o = i < 0; b.setAttribute('aria-pressed', o ? 'true' : 'false'); b.title = o ? T.remT[li] : T.addT[li]; b.innerHTML = libelle(o);
    });
    var vieux = document.querySelector('.fav-btn:not(.mts-favc)');
    if (vieux) { vieux.parentNode.replaceChild(b, vieux); return; }
    var c = document.querySelector('.theme-head') || document.querySelector('.hero > div');
    var ref = c && (c.querySelector('.lis-btn') || c.querySelector('.share-wrap') || c.querySelector('.print-btn') || c.querySelector('.back'));
    if (ref) { ref.parentNode.insertBefore(b, ref.nextSibling); return; }
    var h1 = document.querySelector('main h1') || document.querySelector('h1'); if (!h1) return;
    var p = document.createElement('p'); p.className = 'mts-favc-seul'; p.appendChild(b);
    h1.parentNode.insertBefore(p, h1.nextSibling);
  }

  /* ---------- bouton « ★ Mes favoris » de l'en-tête ---------- */
  function haut() {
    if (document.querySelector('.mts-fh')) return;
    var s = document.getElementById('srch-btn'), bar = document.querySelector('header .bar');
    if (!s && !bar) return;
    var c = cache(), k = c ? c.length : 0;
    var h = document.createElement('button'); h.type = 'button'; h.className = 'srch-btn mts-fh';
    h.innerHTML = '<b class="mts-fh-e" aria-hidden="true">★</b><span>' + T.mine[li] + '</span>' + (k ? '<i>' + k + '</i>' : '');
    h.title = T.mine[li]; h.setAttribute('aria-label', T.mine[li] + (k ? ' (' + k + ')' : ''));
    /* avant la réponse du guide : ouvre la liste dès qu'elle est prête */
    h.addEventListener('click', function () { if (!h.getAttribute('data-favc') && window.mtsFav && window.mtsFav.open) window.mtsFav.open(); });
    if (s) s.parentNode.insertBefore(h, s); else bar.appendChild(h);
  }

  function stab() {
    try { fil(); } catch (e) {} try { haut(); } catch (e) {}
    /* « Écouter » (js/listen.js) se pose juste après : « Favori » prend place à côté de lui, dans la même ligne réservée */
    if (!document.querySelector('.lis-btn') && 'speechSynthesis' in window) setTimeout(function () { try { favori(); } catch (e) {} }, 0);
    else { try { favori(); } catch (e) {} }
  }
  /* écouté sur window : passe après tous les scripts de la page (partager, écouter…), dans la même étape, donc sans affichage intermédiaire */
  /* nav.js peut être chargé avec defer (avant DOMContentLoaded) : on attend quand même la fin des scripts de la page */
  if (document.readyState === 'complete') stab(); else { window.addEventListener('DOMContentLoaded', stab); window.addEventListener('load', stab); }
})();
/* fin stabilité au chargement */

/* MonTirSportif – « ↑ Haut de page » posé directement dans <main> : aligné sur la largeur du contenu (1100 px), pas sur le bord de l'écran */
(function () {
  if (document.getElementById('mts-hp-css')) return;
  var st = document.createElement('style'); st.id = 'mts-hp-css';
  st.textContent = 'main>.haut-page{max-width:1100px;margin-left:auto!important;margin-right:auto!important;padding:0 1rem;box-sizing:border-box}';
  (document.head || document.documentElement).appendChild(st);
})();
