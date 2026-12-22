/* MonTirSportif – le socle commun des timers.
   Charte : https://guide.montirsportif.com/chartes.html#charte-des-timers
   Original : pistol/js/timer-commun.js. COPIE IDENTIQUE dans js/ des sites rifle, iau, tar, mlaic et edt :
   chaque site garde sa copie pour fonctionner au stand sans réseau. Modifier l'original, puis recopier partout.

   Il apporte à chaque timer : son coupé d'un geste (voix + signaux, vibration à la place), plein écran (iPhone compris),
   fond noir (contraste + batterie), feux normalisés toujours écrits, écran allumé seulement pendant la marche,
   raccourcis clavier, et l'indication « marche sans réseau ».

   MTS_TIMER.init({ ecran: sélecteur de l'affichage, temps: sélecteur du temps, cmd: sélecteur du commandement écrit, boutons: sélecteur de la barre de boutons,
     etats: { classe de l'affichage: 'rouge'|'vert'|'jaune'|'bleu'|'eteint' }, attr: attribut lu à la place des classes,
     feux: 0 (l'outil a déjà ses feux), couleurs: 0 (il garde ses couleurs), plein: sélecteur de son bouton plein écran | 0 (il gère tout seul),
     roles: { go, pause, suite, zero, stop: sélecteurs }, cessez: { oui: fonction, non: fonction } (bouton « Cessez le tir ») });
   MTS_TIMER.marche(true|false) : écran allumé ; MTS_TIMER.pause(true|false) : « PAUSE » affiché en grand. */
(function () {
  'use strict';
  if (window.MTS_TIMER) return;
  var T = {
    fr: { son: 'Son', muet: 'Son coupé', plein: 'Plein écran', quitter: 'Réduire', noir: 'Fond noir', clair: 'Fond couleur', pause: 'PAUSE', cessez: 'Cessez le tir', reprise: 'Reprise du tir', barre: 'Affichage et son',
      rouge: 'Feu rouge : ne tirez pas', vert: 'Feu vert : tir autorisé', jaune: 'Feu jaune : bientôt la fin', bleu: 'Feu bleu : préparation', eteint: 'Feux éteints', ok: '✓ Ce timer marche aussi sans réseau.', non: 'Avant un stand sans réseau : ouvrez cette page une fois avec du réseau, puis rechargez-la.' },
    en: { son: 'Sound', muet: 'Sound off', plein: 'Full screen', quitter: 'Minimise', noir: 'Black background', clair: 'Colour background', pause: 'PAUSE', cessez: 'Stop shooting', reprise: 'Resume shooting', barre: 'Display and sound',
      rouge: 'Red light: do not shoot', vert: 'Green light: shooting allowed', jaune: 'Yellow light: nearly over', bleu: 'Blue light: preparation', eteint: 'Lights off', ok: '✓ This timer also works without a network.', non: 'Before going to a range without a network: open this page once online, then reload it.' },
    de: { son: 'Ton', muet: 'Ton aus', plein: 'Vollbild', quitter: 'Verkleinern', noir: 'Schwarzer Hintergrund', clair: 'Farbiger Hintergrund', pause: 'PAUSE', cessez: 'Schießen einstellen', reprise: 'Schießen fortsetzen', barre: 'Anzeige und Ton',
      rouge: 'Rotes Licht: nicht schießen', vert: 'Grünes Licht: Schießen erlaubt', jaune: 'Gelbes Licht: bald zu Ende', bleu: 'Blaues Licht: Vorbereitung', eteint: 'Lichter aus', ok: '✓ Dieser Timer funktioniert auch ohne Netz.', non: 'Vor einem Stand ohne Netz: diese Seite einmal mit Netz öffnen und dann neu laden.' },
    es: { son: 'Sonido', muet: 'Sonido apagado', plein: 'Pantalla completa', quitter: 'Reducir', noir: 'Fondo negro', clair: 'Fondo de color', pause: 'PAUSA', cessez: 'Alto el tiro', reprise: 'Reanudar el tiro', barre: 'Pantalla y sonido',
      rouge: 'Luz roja: no tire', vert: 'Luz verde: tiro permitido', jaune: 'Luz amarilla: casi termina', bleu: 'Luz azul: preparación', eteint: 'Luces apagadas', ok: '✓ Este temporizador también funciona sin red.', non: 'Antes de ir a un campo sin red: abra esta página una vez con red y vuelva a cargarla.' },
    it: { son: 'Audio', muet: 'Audio spento', plein: 'Schermo intero', quitter: 'Riduci', noir: 'Sfondo nero', clair: 'Sfondo a colori', pause: 'PAUSA', cessez: 'Cessare il tiro', reprise: 'Riprendere il tiro', barre: 'Schermo e audio',
      rouge: 'Luce rossa: non tirare', vert: 'Luce verde: tiro consentito', jaune: 'Luce gialla: quasi finito', bleu: 'Luce blu: preparazione', eteint: 'Luci spente', ok: '✓ Questo timer funziona anche senza rete.', non: 'Prima di un poligono senza rete: apri questa pagina una volta con la rete, poi ricaricala.' },
    pt: { son: 'Som', muet: 'Som desligado', plein: 'Ecrã inteiro', quitter: 'Reduzir', noir: 'Fundo preto', clair: 'Fundo de cor', pause: 'PAUSA', cessez: 'Cessar o tiro', reprise: 'Retomar o tiro', barre: 'Ecrã e som',
      rouge: 'Luz vermelha: não atire', vert: 'Luz verde: tiro autorizado', jaune: 'Luz amarela: quase no fim', bleu: 'Luz azul: preparação', eteint: 'Luzes apagadas', ok: '✓ Este temporizador também funciona sem rede.', non: 'Antes de uma carreira de tiro sem rede: abra esta página uma vez com rede e depois recarregue-a.' }
  };
  var L = T[(document.documentElement.lang || 'fr').slice(0, 2)] || T.fr, CLE = 'mts-timer-commun', P = {};
  try { P = JSON.parse(localStorage.getItem(CLE) || '{}') || {}; } catch (e) {}
  function garder() { try { localStorage.setItem(CLE, JSON.stringify(P)); } catch (e) {} }
  function $(s, d) { return typeof s === 'string' ? (d || document).querySelector(s) : s || null; }

  /* ---- Son coupé : tout passe par un seul volume (signaux) et par une voix muette qui garde la durée des phrases ---- */
  var volumes = [];
  try {
    var brancher = AudioNode.prototype.connect;
    AudioNode.prototype.connect = function (d) {
      if (typeof AudioDestinationNode !== 'undefined' && d instanceof AudioDestinationNode) {
        var c = this.context;
        if (!c.mtsVolume) { c.mtsVolume = c.createGain(); c.mtsVolume.gain.value = P.muet ? 0 : 1; brancher.call(c.mtsVolume, d); volumes.push(c.mtsVolume); }
        brancher.call(this, c.mtsVolume); return d;
      }
      return brancher.apply(this, arguments);
    };
  } catch (e) {}
  try {
    var parler = speechSynthesis.speak.bind(speechSynthesis);
    speechSynthesis.speak = function (u) {
      if (!P.muet) return parler(u);
      setTimeout(function () { try { u.dispatchEvent(new Event('end')); } catch (e) { if (u.onend) u.onend({}); } }, 300 + 60 * String(u.text || '').length);
    };
  } catch (e) {}
  function couper(on) {
    P.muet = on ? 1 : 0; garder(); volumes.forEach(function (g) { g.gain.value = on ? 0 : 1; });
    if (on) try { speechSynthesis.cancel(); } catch (e) {}
    vueSon();
  }

  /* ---- Écran allumé seulement quand le timer tourne ---- */
  var verrou = null, enMarche = false, enPause = false;
  function veille() {
    var on = enMarche && !enPause;
    try {
      if (on && !verrou && navigator.wakeLock && !document.hidden) navigator.wakeLock.request('screen').then(function (w) {
        if (!(enMarche && !enPause) || verrou) { w.release(); return; }
        verrou = w; w.addEventListener('release', function () { if (verrou === w) verrou = null; });
      }, function () {});
      else if (!on && verrou) { verrou.release(); verrou = null; }
    } catch (e) {}
  }
  document.addEventListener('visibilitychange', function () { if (!document.hidden) veille(); });

  var CSS = '.tc{container-type:inline-size;margin:.8rem 0}.tc [hidden]{display:none!important}' +
    '.tc-e{position:relative;box-sizing:border-box}' +
    '.tc-c .tc-e{background:var(--f)!important;color:var(--t)!important;border:8px solid var(--b)!important;transition:none!important}.tc-c .tc-e :not(.tc-i):not(.tc-i *){color:inherit;opacity:1}' +
    '.tc{--f:#44546a;--t:#fff;--b:#44546a}.tc[data-etat=bleu]{--f:#1d4f91;--b:#1d4f91}.tc[data-etat=rouge]{--f:#b3261e;--b:#b3261e}.tc[data-etat=vert]{--f:#12703f;--b:#12703f}.tc[data-etat=jaune]{--f:#ffd60a;--t:#1b2430;--b:#ffd60a}' +
    '.tc.tc-noir{--f:#000;--t:#fff;--b:#8a96a6}.tc.tc-noir[data-etat=bleu]{--b:#5b9bff}.tc.tc-noir[data-etat=rouge]{--b:#ff4d42}.tc.tc-noir[data-etat=vert]{--b:#34c759}.tc.tc-noir[data-etat=jaune]{--b:#ffd60a;--t:#ffe45c}' +
    '.tc-t{font-size:clamp(4rem,min(calc(150cqw/var(--n,5)),42vh),15rem)!important;line-height:1!important;font-variant-numeric:tabular-nums;white-space:nowrap}' +
    '.tc-feu{display:flex;flex-wrap:wrap;gap:.3rem .5rem;align-items:center;justify-content:center;font-size:1.05rem;font-weight:700;margin:.5rem 0 0}' +
    '.tc-feu i{width:1.5rem;height:1.5rem;border-radius:50%;background:rgba(0,0,0,.35);border:2px solid currentColor;box-sizing:border-box}.tc-feu span{flex-basis:auto}' +
    '.tc[data-etat=rouge] .tc-feu .r{background:#ff3b30}.tc[data-etat=vert] .tc-feu .v{background:#34c759}.tc[data-etat=jaune] .tc-feu .j{background:#ffb300}.tc[data-etat=bleu] .tc-feu .b{background:#5b9bff}' +
    '.tc-feu i.on-{}' +
    '.tc-p{display:none;position:absolute;inset:0;place-items:center;border-radius:inherit;background:rgba(0,0,0,.82);color:#fff!important;font-weight:700;font-size:clamp(2.6rem,14cqw,7rem);letter-spacing:.08em;pointer-events:none}.tc[data-pause] .tc-p{display:grid}.tc[data-arret] .tc-p{display:grid;background:#b3261e;text-align:center;letter-spacing:.02em;text-transform:uppercase;font-size:clamp(2rem,11cqw,6rem)}' +
    '.tc-b{display:flex;flex-wrap:wrap;gap:.5rem;align-items:center;margin:.7rem 0 0}.tc-b button,.tc-o button{min-height:48px}' +
    '.tc-o{display:flex;flex-wrap:wrap;gap:.5rem;margin:.6rem 0 0}.tc-o button{font:inherit;font-weight:600;padding:.5rem 1rem;border-radius:99px;border:1px solid var(--line,#d0d4da);background:var(--card,#fff);color:var(--txt,#1b2430);cursor:pointer}.tc-o button[aria-pressed=true]{background:#1b2430;color:#fff;border-color:#8a96a6}' +
    '.tc .tc-stop{background:#b3261e!important;border:1px solid #b3261e!important;color:#fff!important;font-weight:700;border-radius:99px;padding:.55rem 1.1rem;font-size:inherit;font-family:inherit;cursor:pointer}' +
    '.tc-go::before{content:"▶\\00a0"}.tc-pause::before{content:"⏸\\00a0"}.tc[data-pause] .tc-pause::before{content:"▶\\00a0"}.tc-suite::before{content:"⏭\\00a0"}.tc-zero::before{content:"↺\\00a0"}' +
    '.tc-r{font-size:.9rem;margin:.5rem 0 0;color:var(--mut,#555b66)}' +
    '.tc-plein{position:fixed!important;inset:0;z-index:2147483000;margin:0!important;box-sizing:border-box;width:100%;height:100%;padding:max(.5rem,env(safe-area-inset-top)) max(.5rem,env(safe-area-inset-right)) max(.5rem,env(safe-area-inset-bottom)) max(.5rem,env(safe-area-inset-left));background:#000!important;display:flex;flex-direction:column;gap:.4rem;overflow:auto}' +
    '.tc-plein .tc-e{flex:1 0 auto;margin:0!important;display:flex!important;flex-direction:column;align-items:center;justify-content:center;text-align:center;border-radius:12px}.tc-plein .tc-r{display:none}' +
    '.tc-cmd{font-weight:700!important;font-size:clamp(1.6rem,min(8cqw,9vh),3.4rem)!important;line-height:1.15!important}.tc-plein .tc-cmd{font-size:clamp(1.8rem,min(10cqw,12vh),7rem)!important}' +
    '.tc-plein .tc-b,.tc-plein .tc-o{margin:0;justify-content:center;flex:none}.tc-plein .tc-t{font-size:clamp(4rem,min(calc(150cqw/var(--n,5)),48vh),40rem)!important}.tc-plein .tc-feu{font-size:1.4rem}.tc-plein .tc-feu i{width:2.4rem;height:2.4rem}' +
    '.tc-plein .cm-prog{display:none}.tc-plein .tc-e{padding:.4rem .6rem!important;min-height:0!important}' +
    '@media(max-height:760px) and (orientation:portrait){.tc-plein .tc-b button,.tc-plein .tc-o button{min-height:44px;padding:.3rem .8rem!important;font-size:.95rem!important}}' +
    '@media(max-height:520px) and (orientation:landscape){.tc-plein{display:grid;grid-template-columns:minmax(0,1fr) 15.5rem;grid-template-rows:1fr auto;gap:.3rem .5rem}.tc-plein .tc-e{grid-row:1/3;height:100%}.tc-plein .tc-b,.tc-plein .tc-o{align-content:center;gap:.3rem;margin:0}.tc-plein .tc-b button,.tc-plein .tc-o button{min-height:44px!important;padding:.2rem .4rem!important;font-size:.82rem!important;flex:1 1 40%!important}' +
    '.tc-plein .tc-t{font-size:clamp(3.5rem,min(calc(100cqw/var(--n,5)),44vh),30rem)!important}.tc-plein .tc-cmd{font-size:clamp(1.4rem,min(6cqw,12vh),4rem)!important}.tc-plein .tc-feu{font-size:.95rem;margin:.2rem 0 0}.tc-plein .tc-feu i{width:1.3rem;height:1.3rem}.tc-plein .cm-txt,.tc-plein .cm-info{display:none}.tc-plein .cm-cmd{font-size:clamp(1.2rem,min(5cqw,9vh),4rem)!important}.tc-plein .mt-feux span{width:2rem!important;height:2rem!important}}' +
    'html.tc-fixe,html.tc-fixe body{overflow:hidden!important}@media print{.tc-b,.tc-o,.tc-r{display:none!important}}';
  CSS = CSS.replace('.tc-feu i.on-{}', '');

  var boite, ecran, C = {}, bSon, bPlein, bNoir, etat = '';
  function vueSon() { if (!bSon) return; bSon.textContent = P.muet ? '🔇 ' + L.muet : '🔊 ' + L.son; bSon.setAttribute('aria-pressed', P.muet ? 'true' : 'false'); }
  function vueNoir() { if (!bNoir) return; boite.classList.toggle('tc-noir', !!P.noir); bNoir.textContent = '◐ ' + L.noir; bNoir.setAttribute('aria-pressed', P.noir ? 'true' : 'false'); }
  function plein(on, sansApi) {
    boite.classList.toggle('tc-plein', on); document.documentElement.classList.toggle('tc-fixe', on);
    bPlein.textContent = '⛶ ' + (on ? L.quitter : L.plein); bPlein.setAttribute('aria-pressed', on ? 'true' : 'false');
    if (!sansApi) try {
      var d = document, r = boite.requestFullscreen || boite.webkitRequestFullscreen;
      if (on && r) { var q = r.call(boite); if (q && q.catch) q.catch(function () {}); } /* iPhone : pas de plein écran réel, la page se met en grand quand même */
      else if (!on && (d.fullscreenElement || d.webkitFullscreenElement)) (d.exitFullscreen || d.webkitExitFullscreen).call(d);
    } catch (e) {}
  }
  function lireEtat() {
    if (!ecran || C.plein === 0) return; var n = 'eteint', v = C.attr ? [ecran.getAttribute(C.attr)] : [].slice.call(ecran.classList);
    v.forEach(function (c) { if (c != null && C.etats && C.etats[c]) n = C.etats[c]; });
    if (enPause) n = 'eteint'; if (boite.dataset.arret) n = 'rouge'; /* en pause : feux éteints ; « Cessez le tir » : toujours rouge */
    if (n === etat) return; var avant = etat; etat = n; boite.dataset.etat = n;
    var t = $('.tc-feu span', boite); if (t) t.textContent = L[n];
    if (P.muet && enMarche && avant) try { navigator.vibrate(n === 'vert' ? [300] : n === 'rouge' ? [200, 120, 200] : n === 'jaune' ? [120, 80, 120, 80, 120] : [80]); } catch (e) {}
  }
  function taille() { var t = $(C.temps); if (t) boite.style.setProperty('--n', Math.max(3, t.textContent.trim().length)); }
  function bouton(cls, f) { var b = document.createElement('button'); b.type = 'button'; if (cls) b.className = cls; b.addEventListener('click', f); return b; }

  window.MTS_TIMER = {
    init: function (cfg) {
      C = cfg; ecran = $(C.ecran); if (!ecran || boite) return;
      var s = document.createElement('style'); s.textContent = CSS; document.head.appendChild(s);
      boite = document.createElement('div'); boite.className = 'tc' + (C.couleurs === 0 ? '' : ' tc-c');
      var barre = $(C.boutons), o = document.createElement('div'); o.className = 'tc-o'; o.setAttribute('role', 'group'); o.setAttribute('aria-label', L.barre);
      if (C.plein !== 0) {
        ecran.parentNode.insertBefore(boite, ecran); boite.appendChild(ecran); if (barre) { boite.appendChild(barre); barre.classList.add('tc-b'); }
        ecran.classList.add('tc-e'); var tps = $(C.temps); if (tps) { tps.classList.add('tc-t'); new MutationObserver(taille).observe(tps, { childList: true, characterData: true, subtree: true }); }
        var cm = $(C.cmd); if (cm) cm.classList.add('tc-cmd');
        if (C.feux !== 0) { var f = document.createElement('div'); f.className = 'tc-feu'; f.innerHTML = '<i class="r" aria-hidden="true"></i><i class="j" aria-hidden="true"></i><i class="v" aria-hidden="true"></i><i class="b" aria-hidden="true"></i><span></span>'; ecran.appendChild(f); }
        else { var vf = $(C.lampes); if (vf) vf.classList.add('tc-i'); }
        var p = document.createElement('div'); p.className = 'tc-p'; p.textContent = '⏸ ' + L.pause; ecran.appendChild(p);
        var R = C.roles || {}; Object.keys(R).forEach(function (k) { var b = $(R[k]); if (b && /^[\wÀ-ÿ¿«„]/.test(b.textContent.trim())) b.classList.add('tc-' + k); else if (b && k === 'stop') b.classList.add('tc-stop'); });
        if (C.cessez) { var arret = false, marquer = function () { if (arret) boite.dataset.arret = '1'; else delete boite.dataset.arret; p.textContent = arret ? L.cessez : '⏸ ' + L.pause; lireEtat(); }, bc = bouton('tc-stop', function () { arret = !arret; bc.textContent = (arret ? '▶ ' + L.reprise : '■ ' + L.cessez); marquer(); (arret ? C.cessez.oui : C.cessez.non)(); }); bc.textContent = '■ ' + L.cessez; bc.id = 'tc-cessez'; (barre || o).appendChild(bc); window.MTS_TIMER.finCessez = function () { arret = false; marquer(); bc.textContent = '■ ' + L.cessez; }; }
        /* la classe de l'affichage est réécrite par l'outil : on remet la nôtre et on lit l'état */
        new MutationObserver(function () { if (!ecran.classList.contains('tc-e')) ecran.classList.add('tc-e'); lireEtat(); }).observe(ecran, { attributes: true, attributeFilter: ['class', C.attr || 'class'] });
      } else { (barre || ecran).parentNode.insertBefore(boite, (barre || ecran).nextSibling); }
      bSon = bouton('', function () { couper(!P.muet); }); o.appendChild(bSon); vueSon();
      if (C.plein !== 0) {
        var vieux = $(C.plein); if (vieux) vieux.remove();
        bPlein = bouton('', function () { plein(!boite.classList.contains('tc-plein')); }); o.appendChild(bPlein); plein(false, true);
        ['fullscreenchange', 'webkitfullscreenchange'].forEach(function (e) { document.addEventListener(e, function () { if (!(document.fullscreenElement || document.webkitFullscreenElement)) plein(false, true); }); });
        if (C.couleurs !== 0) { bNoir = bouton('', function () { P.noir = P.noir ? 0 : 1; garder(); vueNoir(); }); o.appendChild(bNoir); vueNoir(); }
        lireEtat(); taille();
      }
      boite.appendChild(o);
      if (C.reseau !== 0 && window.caches) {
        var r = document.createElement('p'); r.className = 'tc-r'; boite.appendChild(r);
        var voir = function () { caches.match(location.pathname, { ignoreSearch: true }).then(function (x) { r.textContent = x ? L.ok : L.non; }, function () { r.remove(); }); };
        voir(); setTimeout(voir, 6000);
      }
      document.addEventListener('keydown', function (e) {
        if (e.ctrlKey || e.metaKey || e.altKey || !e.target.closest || e.target.closest('input,select,textarea,[contenteditable]')) return;
        var k = e.key.toLowerCase();
        if (k === 'escape' && boite.classList.contains('tc-plein')) plein(false);
        else if (k === 'm') bSon.click(); else if (k === 'f' && bPlein) bPlein.click();
        else if (k === 'p') { var b = $((C.roles || {}).pause); if (b && !b.disabled && !b.hidden) b.click(); }
      });
    },
    marche: function (on) { enMarche = !!on; if (!on) this.pause(false); veille(); },
    pause: function (on) { enPause = !!on; if (boite) { if (on) boite.dataset.pause = '1'; else delete boite.dataset.pause; lireEtat(); } veille(); },
    muet: function () { return !!P.muet; }
  };
  document.dispatchEvent(new Event('mts-timer'));
})();
