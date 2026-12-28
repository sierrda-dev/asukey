/* asukey.com — scripts du site */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function rand(n) {
    try { var a = new Uint32Array(1); crypto.getRandomValues(a); return a[0] % n; }
    catch (e) { return Math.floor(Math.random() * n); }
  }
  function copy(text, btn, label) {
    var done = function () {
      btn.textContent = 'Copié';
      clearTimeout(btn._t);
      btn._t = setTimeout(function () { btn.textContent = label; }, 1400);
    };
    var fail = function () { btn.textContent = 'Échec'; clearTimeout(btn._t); btn._t = setTimeout(function () { btn.textContent = label; }, 1400); };
    try {
      var p = navigator.clipboard && navigator.clipboard.writeText(text);
      if (p && typeof p.then === 'function') p.then(done).catch(fail);
      else done();
    } catch (e) { fail(); }
  }
  var reduced = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Thème */
  var SUN = 'M12 17a5 5 0 1 0 0-10 5 5 0 0 0 0 10zM12 1v2M12 21v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M1 12h2M21 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4';
  var MOON = 'M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z';
  function paintTheme() {
    var b = $('theme'); if (!b) return;
    var dark = document.documentElement.getAttribute('data-theme') === 'dark';
    $('theme-icon').setAttribute('d', dark ? SUN : MOON);
    b.setAttribute('aria-label', dark ? 'Passer au thème clair' : 'Passer au thème sombre');
  }
  if ($('theme')) {
    $('theme').addEventListener('click', function () {
      var next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      try { localStorage.setItem('asukey-theme', next); } catch (e) {}
      paintTheme();
    });
    paintTheme();
  }

  /* En-tête : filet au défilement */
  var hdr = $('hdr');
  if (hdr) {
    var onScroll = function () { hdr.classList.toggle('scrolled', window.scrollY > 8); };
    window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
  }

  /* Menu mobile (hamburger) */
  var mbtn = $('menu-btn'), menu = $('menu');
  if (mbtn && menu) {
    var setMenu = function (open, focusBtn) {
      mbtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      mbtn.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
      menu.hidden = !open;
      menu.classList.toggle('open', open);
      if (hdr) hdr.classList.toggle('menu-open', open);
      if (open) { var first = menu.querySelector('a'); if (first) first.focus(); }
      else if (focusBtn) mbtn.focus();
    };
    mbtn.addEventListener('click', function () { setMenu(menu.hidden); });
    menu.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !menu.hidden) setMenu(false, true); });
    document.addEventListener('click', function (e) { if (!menu.hidden && !e.target.closest('#hdr')) setMenu(false); });
    var mq = window.matchMedia('(min-width: 761px)');
    var onMq = function () { if (mq.matches && !menu.hidden) setMenu(false); };
    if (mq.addEventListener) mq.addEventListener('change', onMq); else if (mq.addListener) mq.addListener(onMq);
  }

  /* Démo du coffre */
  if ($('list')) {
    var items = [
      { i: 'B', name: 'Banque', user: 'erc.martin', pw: 'v7#Qm-L2x!pR9zT4', kind: 'Identifiant avec code 2FA', c: 1, health: 'Robuste, aucune fuite connue', warn: false },
      { i: 'M', name: 'Messagerie', user: 'erc@exemple.fr', pw: 'Lagune-Opale-Renard-42', kind: 'Identifiant avec passkey', c: 2, health: 'Passkey active', warn: false },
      { i: 'W', name: 'Wi-Fi maison', user: 'Box-5G', pw: 'maison2019', kind: 'Réseau Wi-Fi', c: 3, health: 'Sentinelle : mot de passe faible', warn: true },
      { i: 'S', name: 'Serveur', user: 'deploy', pw: 'ssh-ed25519 AAAAC3Nz…', kind: 'Clé SSH', c: 4, health: 'Clé ed25519', warn: false },
      { i: 'C', name: 'Codes de secours', user: 'Note sécurisée', pw: '8 codes enregistrés', kind: 'Note sécurisée', c: 5, health: 'Chiffrée sur l’appareil', warn: false }
    ];
    var sel = 0, reveal = false, seed = 482913, step = -1;
    var renderList = function () {
      var q = $('q').value.trim().toLowerCase(), html = '';
      items.forEach(function (it, k) {
        if (q && (it.name + ' ' + it.user).toLowerCase().indexOf(q) === -1) return;
        html += '<button type="button" class="item' + (k === sel ? ' on' : '') + '" data-k="' + k + '" aria-pressed="' + (k === sel) + '">' +
          '<span class="av av--' + it.c + '">' + esc(it.i) + '</span>' +
          '<span><b>' + esc(it.name) + '</b><small>' + esc(it.user) + '</small></span></button>';
      });
      $('list').innerHTML = html || '<p class="empty">Aucun résultat.</p>';
    };
    var tick = function () {
      var now = Date.now(), s = Math.floor(now / 30000);
      if (s !== step) { if (step !== -1) seed = rand(1000000); step = s; }
      var code = String((seed + sel * 137911) % 1000000);
      while (code.length < 6) code = '0' + code;
      $('totp').textContent = code.slice(0, 3) + ' ' + code.slice(3);
      $('secs').textContent = (30 - Math.floor(now / 1000) % 30) + ' s';
    };
    var renderDetail = function () {
      var it = items[sel];
      $('d-av').textContent = it.i; $('d-av').className = 'av av--' + it.c;
      $('d-name').textContent = it.name; $('d-kind').textContent = it.kind;
      $('d-user').textContent = it.user;
      $('d-pw').textContent = reveal ? it.pw : '••••••••••••••';
      $('reveal').textContent = reveal ? 'Masquer' : 'Afficher';
      var tag = $('d-tag');
      tag.textContent = it.health;
      tag.className = 'tag ' + (it.warn ? 'tag--out' : 'tag--in');
      tick();
    };
    $('list').addEventListener('click', function (e) {
      var b = e.target.closest('.item'); if (!b) return;
      sel = +b.getAttribute('data-k'); reveal = false; renderList(); renderDetail();
    });
    $('q').addEventListener('input', renderList);
    $('reveal').addEventListener('click', function () { reveal = !reveal; renderDetail(); });
    $('copy-pw').addEventListener('click', function () { copy(items[sel].pw, this, 'Copier'); });
    $('copy-user').addEventListener('click', function () { copy(items[sel].user, this, 'Copier'); });
    document.addEventListener('keydown', function (e) {
      if ((e.ctrlKey || e.metaKey) && e.key && e.key.toLowerCase() === 'k') { e.preventDefault(); $('q').focus(); }
    });
    setInterval(tick, 1000);
    renderList(); renderDetail();
  }

  /* Générateur */
  if ($('gen')) {
    var WORDS = ('abeille abricot acajou agrume aiguille albatros alcôve amande ancre anis antenne arbre ardoise argile armoire artichaut astre atelier aubade aurore avalanche avoine azur badiane baleine balcon bambou banquise baobab barque basilic bateau berceau bergamote bijou biscuit blizzard bocage boréal bosquet boussole brindille brioche brume buisson cactus cadran caillou calanque camélia canard cannelle canopée capuche caramel carillon cascade castor cèdre cerise chalet chamois chardon châtaigne chouette citadelle citron clairière clémentine clocher cobalt colibri comète compas copeau corail cormoran coton coquelicot crayon crépuscule cristal cumulus cyprès dahlia dauphin dentelle désert diamant dolmen domino dune écharpe éclair écume édredon églantine élan émeraude encre épice érable escargot estuaire étoile falaise fanal farandole faucon fenouil fjord flamant flocon fontaine forêt fougère fourmi framboise frégate fusain galaxie galet gazelle gingembre girafe givre glacier glycine gondole goéland granit grenade grillon grimoire grotte guépard harpe hérisson héron hibou horizon houblon hublot igloo îlot indigo iris ivoire jacinthe jade jardin jasmin jonquille kayak kiwi lagune lampion lanterne lavande lézard libellule lichen lilas limonade lin loutre lucarne luciole lune lynx magnolia manège mandarine mangue marmotte marron mascotte mélèze menthe mésange météore meunier miel mimosa mirabelle moineau montagne mosaïque mouette muscade myrtille narval nénuphar noisette nuage oasis obsidienne océan olive ombelle opale orage orchidée origami ortie oursin pagode palmier pampa panda papillon paravent pastèque pélican pépite perle phare pinson pivoine plume poivre polaire pomme prairie primevère prisme quartz quenouille radeau raisin récif renard réglisse rivière romarin roseau rubis sable sablier safran saphir sapin sardine saule sauge savane séquoia sirocco sorbet source sureau tamaris tambour tanière thym tilleul tonnerre topaze torrent toucan toundra tourbillon tulipe turquoise vague vallon vanille velours verger vigne violon volcan voilier zénith zeste').split(' ');
    var g = { mode: 'pw', len: 20, words: 6, upper: true, digits: true, symbols: true, sep: true, value: '' };
    var TICK = '<svg width="10" height="10" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M2.5 6.5l2.5 2.5 4.5-5"></path></svg>';
    var make = function () {
      if (g.mode === 'phrase') {
        var out = [];
        for (var i = 0; i < g.words; i++) { var w = WORDS[rand(WORDS.length)]; if (g.upper) w = w.charAt(0).toUpperCase() + w.slice(1); out.push(w); }
        if (g.digits) out.push(String(rand(90) + 10));
        return out.join(g.sep ? '-' : ' ');
      }
      var pool = 'abcdefghijkmnopqrstuvwxyz';
      if (g.upper) pool += 'ABCDEFGHJKLMNPQRSTUVWXYZ';
      if (g.digits) pool += '23456789';
      if (g.symbols) pool += '!#$%&*+-=?@^_~';
      var p = '';
      for (var j = 0; j < g.len; j++) p += pool.charAt(rand(pool.length));
      return p;
    };
    var renderGen = function (regenerate) {
      var ph = g.mode === 'phrase';
      if (regenerate) g.value = make();
      $('gen').textContent = g.value;
      $('mode-pw').setAttribute('aria-pressed', String(!ph));
      $('mode-ph').setAttribute('aria-pressed', String(ph));
      $('len-name').textContent = ph ? 'Nombre de mots' : 'Longueur';
      var r = $('len'); r.min = ph ? 3 : 8; r.max = ph ? 10 : 64; r.value = ph ? g.words : g.len;
      $('len-val').textContent = r.value;
      var opts = ph ? [['upper', 'Majuscules'], ['digits', 'Nombre'], ['sep', 'Tirets']] : [['upper', 'Majuscules'], ['digits', 'Chiffres'], ['symbols', 'Symboles']];
      $('checks').innerHTML = opts.map(function (o) {
        return '<button type="button" class="check" data-key="' + o[0] + '" aria-pressed="' + (g[o[0]] ? 'true' : 'false') + '"><i>' + TICK + '</i>' + o[1] + '</button>';
      }).join('');
      var bits = ph ? g.words * Math.log2(WORDS.length) + (g.digits ? 6.5 : 0)
        : g.len * Math.log2(25 + (g.upper ? 24 : 0) + (g.digits ? 8 : 0) + (g.symbols ? 14 : 0));
      var lvl = bits < 45 ? ['faible', 'str--low'] : bits < 60 ? ['correcte', 'str--low'] : bits < 90 ? ['forte', 'str--ok'] : ['excellente', 'str--high'];
      $('str').textContent = lvl[0] + ' (' + Math.round(bits) + ' bits)';
      $('str').className = lvl[1];
    };
    $('mode-pw').addEventListener('click', function () { g.mode = 'pw'; renderGen(true); });
    $('mode-ph').addEventListener('click', function () { g.mode = 'phrase'; renderGen(true); });
    $('len').addEventListener('input', function () { if (g.mode === 'phrase') g.words = +this.value; else g.len = +this.value; renderGen(true); });
    $('checks').addEventListener('click', function (e) {
      var b = e.target.closest('.check'); if (!b) return;
      var k = b.getAttribute('data-key'); g[k] = !g[k]; renderGen(true);
    });
    $('regen').addEventListener('click', function () { renderGen(true); });
    $('copy-gen').addEventListener('click', function () { copy(g.value, this, 'Copier'); });
    renderGen(true);
  }

  /* Feuille de route : barres de progression */
  var STAGES = ['Conception', 'Développement', 'Tests', 'Bêta', 'Disponible'];
  var tracks = document.querySelectorAll('.track');
  function paintTrack(t) {
    var stage = Math.max(1, Math.min(5, +t.getAttribute('data-stage') || 1));
    var pct = Math.max(0, Math.min(100, +t.getAttribute('data-progress') || 0));
    if (pct >= 100) t.classList.add('done');
    t.querySelector('.stages').innerHTML = STAGES.map(function (s, i) {
      var cls = i + 1 < stage ? 'reached' : i + 1 === stage ? 'reached current' : '';
      return '<span class="' + cls + '">' + s + '</span>';
    }).join('');
    var meter = t.querySelector('.meter');
    meter.setAttribute('aria-valuetext', pct + ' %, étape ' + stage + ' sur 5 : ' + STAGES[stage - 1]);
    if (!meter.querySelector('.tick')) {
      for (var k = 1; k < 5; k++) {
        var tk = document.createElement('span'); tk.className = 'tick'; tk.style.left = (k * 20) + '%'; meter.appendChild(tk);
      }
    }
    t._pct = pct;
    t.style.setProperty('--p', pct / 100);
    meter.setAttribute('aria-valuenow', pct);
    t.querySelector('.pct').textContent = pct + ' %';
  }
  Array.prototype.forEach.call(tracks, paintTrack);
  function play(t) {
    if (t._played) return; t._played = true;
    var fill = t.querySelector('.fill'), out = t.querySelector('.pct');
    t.style.setProperty('--p', t._pct / 100); t.classList.add('played');
    if (reduced) { out.textContent = t._pct + ' %'; return; }
    var start = null, dur = 1600;
    var stepf = function (ts) {
      if (start === null) start = ts;
      var k = Math.min(1, (ts - start) / dur), e = 1 - Math.pow(1 - k, 3);
      out.textContent = Math.round(t._pct * e) + ' %';
      if (k < 1) requestAnimationFrame(stepf);
    };
    requestAnimationFrame(stepf);
  }
  if ('IntersectionObserver' in window && !reduced) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en, i) {
        if (en.isIntersecting) { setTimeout(function () { play(en.target); }, i * 140); io.unobserve(en.target); }
      });
    }, { threshold: 0.4 });
    Array.prototype.forEach.call(tracks, function (t) { io.observe(t); });
  } else {
    Array.prototype.forEach.call(tracks, play);
  }

  /* Version Mac : affichée seulement quand version.json annonce le dmg de cette version. */
  function each(root, sel, fn) { Array.prototype.forEach.call(root.querySelectorAll(sel), fn); }
  function macRelease(info) {
    if (!info || typeof info.version !== 'string' || !/^\d+(\.\d+)+$/.test(info.version)) return null;
    var file = 'asukey-' + info.version + '-mac.dmg';
    var url = 'https://github.com/sierrda-dev/asukey/releases/download/v' + info.version + '/' + file;
    var sum = info.sha256 && info.sha256[file];
    if (info.mac !== url || typeof sum !== 'string' || !/^[0-9a-f]{64}$/i.test(sum)) return null;
    return { url: url, file: file };
  }
  function showMac(mac) {
    each(document, '[data-mac-pending]', function (el) { el.parentNode.removeChild(el); });
    each(document, 'template[data-mac-ready]', function (tpl) {
      var part = tpl.content.cloneNode(true);
      each(part, '[data-mac-link]', function (a) { a.setAttribute('href', mac.url); });
      each(part, '[data-mac-file]', function (el) { el.textContent = mac.file; });
      tpl.parentNode.replaceChild(part, tpl);
    });
    var road = $('road-mac');
    if (road) {
      road.setAttribute('data-stage', '5');
      road.setAttribute('data-progress', '100');
      road.querySelector('.note').textContent = 'Application native, à télécharger sur GitHub.';
      paintTrack(road);
    }
    var ld = document.querySelector('script[type="application/ld+json"]');
    if (ld) {
      try {
        var data = JSON.parse(ld.textContent);
        (data['@graph'] || []).forEach(function (node) {
          if (node['@type'] === 'SoftwareApplication') node.operatingSystem = 'Windows 11, macOS 13 ou plus récent';
          (node.mainEntity || []).forEach(function (q) {
            if (q.name === 'asukey est-il disponible sur Mac ou iPhone ?') {
              q.acceptedAnswer.text = 'Oui sur Mac, avec macOS 13 ou plus récent : asukey pour Mac se télécharge sur GitHub. La version iPhone est en test et n’est pas encore publiée.';
            }
          });
        });
        ld.textContent = JSON.stringify(data);
      } catch (e) {}
    }
  }
  if (window.fetch && document.querySelector('template[data-mac-ready]')) {
    fetch('version.json', { cache: 'no-cache' })
      .then(function (res) { return res.ok ? res.json() : null; })
      .then(function (info) { var mac = macRelease(info); if (mac) showMac(mac); })
      .catch(function () {});
  }

  /* Apparition des sections */
  var reveals = document.querySelectorAll('.reveal');
  if (reveals.length) {
    if ('IntersectionObserver' in window && !reduced) {
      var rio = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) {
            en.target.classList.add('is-in');
            rio.unobserve(en.target);
          }
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
      Array.prototype.forEach.call(reveals, function (el) { rio.observe(el); });
    } else {
      Array.prototype.forEach.call(reveals, function (el) { el.classList.add('is-in'); });
    }
  }
})();
