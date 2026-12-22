/* MonTirSportif – site TAR : enregistrer les données d'un outil dans le compte MonTirSportif.
   Les données sont toujours gardées dans ce navigateur (localStorage). Un cadre invisible du guide
   (https://guide.montirsportif.com/donnees-pont.html, table « donnees_membre ») les enregistre aussi
   dans le compte quand on y est connecté (connexion dans Mon espace du guide).
   La version la plus récente gagne ; la première fois, les données de l'appareil et du compte sont réunies (fonction fusion).

   var p = MTS_PONT({ cle: 'tar:scores', lire: fn() -> objet, ecrire: fn(objet), fusion: fn(local, compte) -> objet,
                      apres: fn() (redessiner), el: 'id de la ligne d’état', quoi: 'Vos scores' });
   p.changer();  // à appeler après chaque modification locale */
(function () {
  'use strict';
  var GUIDE = 'https://guide.montirsportif.com';
  function esc(t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  window.MTS_PONT = function (o) {
    var MK = 'mts-pont-maj:' + o.cle, VU = 'mts-pont-vu:' + o.cle, pont = null, pret = false, nReq = 0, tS = 0, sync = { etat: '', email: '' };
    function majLoc() { try { return localStorage.getItem(MK) || ''; } catch (e) { return ''; } }
    function setMaj(m) { try { localStorage.setItem(MK, m); } catch (e) {} }
    function envoyer() {
      if (!pret || !pont || !pont.contentWindow) return;
      try { pont.contentWindow.postMessage({ mts: 'don', op: 'sync', id: ++nReq, cle: o.cle, v: o.lire(), maj: majLoc() }, GUIDE); } catch (e) {}
    }
    function changer() {
      var t = Math.max(Date.now(), (Date.parse(majLoc()) || 0) + 1);
      setMaj(new Date(t).toISOString()); clearTimeout(tS); tS = setTimeout(envoyer, 400);
    }
    function ligne() {
      var el = o.el && document.getElementById(o.el); if (!el) return;
      var q = o.quoi || 'Vos données', h = q + ' : enregistré sur cet appareil. <a href="' + GUIDE + '/mon-espace.html#me-compte" target="_blank" rel="noopener">Connectez-vous à votre compte MonTirSportif ↗</a> pour les retrouver sur tous vos appareils.';
      if (sync.etat === 'ok') h = '☁ ' + q + ' : enregistré sur cet appareil et dans votre compte MonTirSportif' + (sync.email ? ' (' + esc(sync.email) + ')' : '') + '.';
      else if (sync.etat === 'off' || sync.etat === 'err') h = q + ' : enregistré sur cet appareil. Le compte MonTirSportif n’est pas joignable pour le moment.';
      if (el.innerHTML !== h) el.innerHTML = h;
    }
    function vide(v) { if (!v || typeof v !== 'object') return true; for (var k in v) { var x = v[k]; if (Array.isArray(x) ? x.length : (x && typeof x === 'object' ? Object.keys(x).length : x)) return false; } return true; }
    window.addEventListener('message', function (e) {
      var d = e.data;
      if (e.origin !== GUIDE || !pont || e.source !== pont.contentWindow || !d || d.mts !== 'don') return;
      if (d.op === 'pret') { pret = true; envoyer(); return; }
      if (d.op !== 'rep' || d.cle !== o.cle) return;
      sync.etat = d.etat || ''; sync.email = d.email || '';
      var v = d.v, m = d.maj || '', loc = majLoc();
      var vu = false; try { vu = localStorage.getItem(VU) === '1'; } catch (x) {}
      if (d.etat === 'ok') { try { localStorage.setItem(VU, '1'); } catch (x) {} }
      if (v && typeof v === 'object' && m && m !== loc) {
        if (!vu) {
          /* premier échange de cet appareil avec le compte : on réunit les deux */
          var u = o.fusion(o.lire(), v); o.ecrire(u);
          if (JSON.stringify(u) !== JSON.stringify(v)) changer(); else setMaj(m);
          if (o.apres) o.apres();
        } else if (m > loc) { o.ecrire(v); setMaj(m); if (o.apres) o.apres(); }
      } else if (!vu && !vide(o.lire()) && d.etat === 'ok') changer();
      ligne();
    });
    document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'visible') envoyer(); });
    pont = document.createElement('iframe');
    pont.src = GUIDE + '/donnees-pont.html'; pont.title = 'Données MonTirSportif'; pont.setAttribute('aria-hidden', 'true'); pont.tabIndex = -1;
    pont.style.cssText = 'position:absolute;width:0;height:0;border:0;visibility:hidden';
    document.body.appendChild(pont); ligne();
    return { changer: changer, ligne: ligne };
  };
  /* stockage local simple */
  window.MTS_LS = {
    lire: function (k, d) { try { var v = JSON.parse(localStorage.getItem(k) || 'null'); return v == null ? d : v; } catch (e) { return d; } },
    ecrire: function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } }
  };
  /* union de deux listes d'objets par identifiant (champ id) */
  window.MTS_UNION = function (a, b) {
    var vus = {}, out = [];
    (a || []).concat(b || []).forEach(function (x) { if (!x || typeof x !== 'object') return; var k = x.id || JSON.stringify(x); if (!vus[k]) { vus[k] = 1; out.push(x); } });
    return out;
  };
  window.MTS_ID = function () { return Date.now().toString(36) + Math.random().toString(36).slice(2, 6); };
})();
