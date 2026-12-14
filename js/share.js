/* MonTirSportif – bouton « Partager » (e-mail, réseaux sociaux, copie du lien) */
(function () {
  var css = '' +
    '.share-wrap{position:relative;display:inline-block;margin-left:.5rem;vertical-align:middle}' +
    '.share-btn{border:1px solid var(--line,#d5dbe3);background:var(--card,#fff);color:var(--txt,#1b2430);border-radius:99px;padding:.35rem .85rem;font:inherit;font-size:.85rem;cursor:pointer}' +
    '.share-btn:hover{border-color:var(--acc,#e5473d)}' +
    '.share-menu{position:absolute;z-index:50;top:calc(100% + .35rem);left:0;min-width:210px;background:var(--card,#fff);border:1px solid var(--line,#d5dbe3);border-radius:12px;box-shadow:0 8px 24px rgba(27,36,48,.14);padding:.35rem;display:flex;flex-direction:column}' +
    '.share-menu[hidden]{display:none}' +
    '.share-menu a,.share-menu button{display:flex;align-items:center;gap:.55rem;padding:.45rem .6rem;border:0;background:none;border-radius:8px;font:inherit;font-size:.88rem;color:var(--txt,#1b2430);text-decoration:none;text-align:left;cursor:pointer;white-space:nowrap}' +
    '.share-menu a:hover,.share-menu button:hover{background:rgba(127,140,155,.12)}' +
    '.share-menu i{font-style:normal;width:1.3rem;display:inline-flex;justify-content:center}.share-menu i .ico{margin:0}' +
    '.share-badge{display:inline-grid;place-items:center;width:1.15rem;height:1.15rem;border-radius:5px;color:#fff;font-size:.62rem;font-weight:800;font-family:Inter,Arial,sans-serif}' +
    '.share-ok{color:#3d8f2a;font-size:.8rem;padding:.2rem .6rem}' +
    '.share-home{margin:.8rem 0 0}.share-home .share-wrap{margin-left:0}' +
    '@media print{.share-wrap{display:none!important}}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  var P = {
    share: '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.6" y1="13.5" x2="15.4" y2="17.5"/><line x1="15.4" y1="6.5" x2="8.6" y2="10.5"/>',
    mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><polyline points="22,6 12,13 2,6"/>',
    sms: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
    copy: '<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
    device: '<path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><polyline points="16 6 12 2 8 6"/><line x1="12" y1="2" x2="12" y2="15"/>'
  };
  function ico(n) { return '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true">' + P[n] + '</svg>'; }
  function badge(txt, col) { return '<b class="share-badge" style="background:' + col + '">' + txt + '</b>'; }

  function build() {
    var url = location.href.split('#')[0];
    if (location.protocol === 'file:') url = 'https://rifle.montirsportif.com/';
    var title = document.title || 'MonTirSportif';
    var u = encodeURIComponent(url), t = encodeURIComponent(title);
    var links = [
      [ico('mail'), 'E-mail', 'mailto:?subject=' + t + '&body=' + encodeURIComponent(title + '\n' + url)],
      [badge('f', '#1877f2'), 'Facebook', 'https://www.facebook.com/sharer/sharer.php?u=' + u],
      [badge('W', '#25d366'), 'WhatsApp', 'https://wa.me/?text=' + encodeURIComponent(title + ' ' + url)],
      [badge('X', '#111'), 'X (Twitter)', 'https://twitter.com/intent/tweet?url=' + u + '&text=' + t],
      [badge('in', '#0a66c2'), 'LinkedIn', 'https://www.linkedin.com/sharing/share-offsite/?url=' + u],
      [badge('T', '#229ed9'), 'Telegram', 'https://t.me/share/url?url=' + u + '&text=' + t],
      [badge('B', '#1185fe'), 'Bluesky', 'https://bsky.app/intent/compose?text=' + encodeURIComponent(title + ' ' + url)],
      [ico('sms'), 'SMS', 'sms:?&body=' + encodeURIComponent(title + ' ' + url)]
    ];
    var wrap = document.createElement('span'); wrap.className = 'share-wrap';
    var btn = document.createElement('button');
    btn.type = 'button'; btn.className = 'share-btn'; btn.innerHTML = ico('share') + 'Partager';
    btn.setAttribute('aria-haspopup', 'true'); btn.setAttribute('aria-expanded', 'false');
    btn.title = 'Partager cette page par e-mail ou sur les réseaux sociaux';
    var menu = document.createElement('div'); menu.className = 'share-menu'; menu.hidden = true; menu.setAttribute('role', 'menu');
    if (navigator.share) {
      var n = document.createElement('button'); n.type = 'button'; n.innerHTML = '<i>' + ico('device') + '</i>Partager via l’appareil…';
      n.addEventListener('click', function () { navigator.share({ title: title, url: url }).catch(function () {}); close(); });
      menu.appendChild(n);
    }
    links.forEach(function (l) {
      var a = document.createElement('a'); a.href = l[2]; a.setAttribute('role', 'menuitem');
      if (!/^(mailto|sms):/.test(l[2])) { a.target = '_blank'; a.rel = 'noopener'; }
      a.innerHTML = '<i>' + l[0] + '</i>' + l[1];
      a.addEventListener('click', close);
      menu.appendChild(a);
    });
    var cp = document.createElement('button'); cp.type = 'button'; cp.innerHTML = '<i>' + ico('copy') + '</i>Copier le lien';
    var ok = document.createElement('div'); ok.className = 'share-ok'; ok.hidden = true; ok.textContent = 'Lien copié ✓';
    cp.addEventListener('click', function () {
      var done = function () { ok.hidden = false; setTimeout(function () { ok.hidden = true; close(); }, 1200); };
      if (navigator.clipboard) navigator.clipboard.writeText(url).then(done, function () { prompt('Copiez ce lien :', url); });
      else prompt('Copiez ce lien :', url);
    });
    menu.appendChild(cp); menu.appendChild(ok);
    function close() { menu.hidden = true; btn.setAttribute('aria-expanded', 'false'); }
    btn.addEventListener('click', function (e) {
      e.stopPropagation(); menu.hidden = !menu.hidden; btn.setAttribute('aria-expanded', String(!menu.hidden));
    });
    document.addEventListener('click', function (e) { if (!wrap.contains(e.target)) close(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
    wrap.appendChild(btn); wrap.appendChild(menu);
    return wrap;
  }

  /* le bouton « Imprimer » de la page passe dans le menu « Partager » */
  function addPrint(wrap, pb) {
    var menu = wrap.querySelector('.share-menu'), btn = wrap.querySelector('.share-btn');
    var pr = document.createElement('button'); pr.type = 'button'; pr.setAttribute('role', 'menuitem');
    pr.innerHTML = '<i><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9V2h12v7"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/></svg></i>Imprimer / PDF';
    pr.addEventListener('click', function () { menu.hidden = true; btn.setAttribute('aria-expanded', 'false'); setTimeout(function () { pb.click(); }, 50); });
    menu.insertBefore(pr, menu.firstChild);
    pb.hidden = true; pb.style.display = 'none';
  }
  function init() {
    var pbs = document.querySelectorAll('.print-btn'), pp = null;
    for (var i = 0; i < pbs.length; i++) { if (/print\(/.test(pbs[i].getAttribute('onclick') || '')) { pp = pbs[i]; break; } }
    if (pp) { var w = build(); addPrint(w, pp); pp.parentNode.insertBefore(w, pp.nextSibling); return; }
    var pb = document.querySelector('.print-btn');
    if (pb) { pb.parentNode.insertBefore(build(), pb.nextSibling); return; }
    var bk = document.querySelector('.theme-head .back');
    if (bk) { bk.parentNode.insertBefore(build(), bk.nextSibling); return; }
    var pills = document.querySelector('.hero .pills');
    if (pills) { var d = document.createElement('div'); d.className = 'share-home'; d.appendChild(build()); pills.parentNode.insertBefore(d, pills); }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();

/* MonTirSportif – en-tête (logo) et pied de page (liste des sites) des impressions et PDF */
(function () {
  var me = document.currentScript, base = me ? me.src.replace(/js\/share\.js(\?.*)?$/, '') : '';
  var S = [['pistol', 'Pistolet'], ['rifle', 'Carabine'], ['edt', 'École de tir'], ['handi', 'Handi'], ['juge', 'Juge'], ['qcm', 'QCM'], ['club', 'Club'], ['iau', 'Arbalète'], ['prov', 'Prov'], ['sq', 'SQ'], ['tar', 'TAR'], ['thot', 'Thot'], ['actu', 'Actu']];
  var host = location.hostname, cur = S.filter(function (s) { return host.indexOf(s[0] + '.') === 0; })[0];
  var head = '<div class="mts-ph"><img src="' + base + 'img/logo.png" alt="MonTirSportif" width="700" height="449"><span>' + (cur ? 'Site ' + cur[1] + ' · ' + cur[0] + '.montirsportif.com' : 'montirsportif.com') + '</span></div>';
  var foot = '<div class="mts-pf"><b>Les sites MonTirSportif</b> : ' + S.map(function (s) { return s[1] + ' ' + s[0] + '.montirsportif.com'; }).join(' · ') + '</div>';
  window.MTS_PRINT = { head: head, foot: foot };
  var st = document.createElement('style');
  st.textContent = '.mts-ph,.mts-pf{display:none}' +
    '@media print{.mts-ph{display:flex!important;align-items:center;justify-content:space-between;gap:6mm;border-bottom:1px solid #999;padding-bottom:3mm;margin-bottom:5mm}' +
    '.mts-ph img{height:14mm;width:auto!important}.mts-ph span{font-size:9pt;color:#444}' +
    '.mts-pf{display:block!important;break-inside:avoid;border-top:1px solid #999;margin-top:6mm;padding-top:2.5mm;font-size:8pt;line-height:1.45;color:#444}}';
  document.head.appendChild(st);
  function add() {
    if (document.querySelector('.mts-ph')) return;
    var h = document.createElement('div'); h.innerHTML = head; document.body.insertBefore(h.firstChild, document.body.firstChild);
    var f = document.createElement('div'); f.innerHTML = foot; document.body.appendChild(f.firstChild);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', add); else add();
})();
