/* AutopilAds — consentement cookies (façon Tarte au citron, natif sans dépendance).
   Google Analytics 4 (G-4SFKBZC02Z) n'est chargé qu'après acceptation explicite. */
(function () {
  'use strict';

  var GA_ID = 'G-4SFKBZC02Z';
  var STORE = 'autopilads-consent';
  var VERSION = 1;
  var MAX_AGE = 183 * 24 * 3600 * 1000; /* 6 mois (CNIL) */

  function readConsent() {
    try {
      var raw = localStorage.getItem(STORE);
      if (!raw) return null;
      var o = JSON.parse(raw);
      if (!o || o.v !== VERSION || typeof o.analytics !== 'boolean') return null;
      if (!o.ts || Date.now() - o.ts > MAX_AGE) {
        try { localStorage.removeItem(STORE); } catch (e) {}
        return null;
      }
      return o;
    } catch (e) { return null; }
  }
  function writeConsent(analytics) {
    try {
      localStorage.setItem(STORE, JSON.stringify({ v: VERSION, analytics: !!analytics, ts: Date.now() }));
    } catch (e) {}
  }

  /* ---------- Google Analytics 4 (chargé uniquement si accepté) ---------- */
  function loadGA() {
    if (window.__autopilGA) return;
    window.__autopilGA = true;
    window['ga-disable-' + GA_ID] = false;
    window.dataLayer = window.dataLayer || [];
    if (!window.gtag) {
      window.gtag = function () { window.dataLayer.push(arguments); };
    }
    window.gtag('js', new Date());
    window.gtag('config', GA_ID);
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
    document.head.appendChild(s);
  }
  function clearGaCookies() {
    var host = location.hostname;
    var domains = ['', host, '.' + host];
    (document.cookie ? document.cookie.split(';') : []).forEach(function (pair) {
      var name = pair.split('=')[0].trim();
      if (!/^(_ga|_gid|_gat)/.test(name)) return;
      domains.forEach(function (d) {
        document.cookie = name + '=; Max-Age=0; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/' + (d ? '; domain=' + d : '');
      });
    });
  }
  function disableGA() {
    window['ga-disable-' + GA_ID] = true;
    clearGaCookies();
  }
  function apply(analytics) {
    if (analytics) loadGA(); else disableGA();
  }

  /* ---------- Interface ---------- */
  var banner = null, modal = null, toggle = null, lastFocus = null, gateObserver = null;

  function buildUI() {
    var wrap = document.createElement('div');
    wrap.innerHTML = [
      '<div class="consent-banner" id="consent-banner" hidden>',
      '  <div class="consent-overlay" aria-hidden="true"></div>',
      '  <div class="consent-card" role="dialog" aria-modal="true" aria-labelledby="consent-card-title" aria-describedby="consent-card-desc">',
      '    <div class="consent-copy">',
      '      <p class="consent-eyebrow"><span class="status-dot" aria-hidden="true"></span> Confidentialité · Cookies</p>',
      '      <p class="consent-title" id="consent-card-title">Vous gardez le contrôle.</p>',
      '      <p class="consent-text" id="consent-card-desc">Google Analytics 4 nous sert uniquement à mesurer l’audience du site — si vous l’acceptez. Aucune publicité, aucun profilage.</p>',
      '    </div>',
      '    <div class="consent-actions">',
      '      <button type="button" class="button button-primary" data-consent-accept>Tout accepter</button>',
      '      <button type="button" class="button button-secondary" data-consent-deny>Continuer sans accepter</button>',
      '      <button type="button" class="consent-more" data-consent-customize>Personnaliser</button>',
      '    </div>',
      '  </div>',
      '</div>',
      '<div class="consent-modal" id="consent-modal" hidden>',
      '  <div class="consent-overlay" data-consent-close></div>',
      '  <div class="consent-panel" role="dialog" aria-modal="true" aria-labelledby="consent-title" aria-describedby="consent-desc">',
      '    <button type="button" class="consent-close" data-consent-close aria-label="Fermer les préférences cookies">✕</button>',
      '    <p class="eyebrow"><span class="status-dot" aria-hidden="true"></span> Préférences cookies</p>',
      '    <h2 id="consent-title">Choisissez ce que vous autorisez.</h2>',
      '    <p class="consent-intro" id="consent-desc">Vos préférences sont enregistrées sur cet appareil. Les cookies strictement nécessaires restent toujours actifs ; vous pouvez modifier votre choix à tout moment via « Gérer les cookies » en bas de page.</p>',
      '    <ul class="consent-list">',
      '      <li class="consent-item">',
      '        <div><strong>Nécessaires</strong><p>Mémorisation de votre espace (agence ou annonceur) et de vos préférences cookies. Aucun suivi, aucune donnée partagée.</p></div>',
      '        <span class="consent-locked">Toujours actifs</span>',
      '      </li>',
      '      <li class="consent-item">',
      '        <div><strong>Mesure d’audience<small>Google Analytics 4 · G-4SFKBZC02Z</small></strong><p>Statistiques de fréquentation (pages vues, provenance, appareil) pour améliorer le site. Données traitées par Google LLC, susceptibles d’être transférées hors UE. Aucune publicité.</p></div>',
      '        <label class="switch"><input type="checkbox" id="consent-analytics"><span class="switch-ui" aria-hidden="true"></span><span class="sr-only">Autoriser la mesure d’audience</span></label>',
      '      </li>',
      '    </ul>',
      '    <div class="consent-panel-actions">',
      '      <button type="button" class="button button-primary" data-consent-save>Enregistrer mes choix</button>',
      '      <button type="button" class="button button-secondary" data-consent-all>Tout accepter</button>',
      '      <button type="button" class="consent-refuse" data-consent-none>Tout refuser</button>',
      '    </div>',
      '    <p class="consent-note">Sans consentement, aucun cookie de mesure n’est déposé. <a href="https://policies.google.com/privacy" target="_blank" rel="noopener">Politique de confidentialité de Google ↗</a></p>',
      '  </div>',
      '</div>'
    ].join('\n');
    while (wrap.firstChild) document.body.appendChild(wrap.firstChild);
    banner = document.getElementById('consent-banner');
    modal = document.getElementById('consent-modal');
    toggle = document.getElementById('consent-analytics');
  }

  function watchGate() {
    if (gateObserver || typeof MutationObserver === 'undefined') return;
    gateObserver = new MutationObserver(function () {
      if (!document.body.classList.contains('gate-open')) {
        gateObserver.disconnect();
        gateObserver = null;
        setTimeout(showBanner, 420);
      }
    });
    gateObserver.observe(document.body, { attributes: true, attributeFilter: ['class'] });
  }
  function showBanner() {
    if (!banner || readConsent()) return;
    if (document.body.classList.contains('gate-open')) { watchGate(); return; }
    banner.hidden = false;
    document.body.classList.add('consent-lock');
    setTimeout(function () {
      var f = banner.querySelector('[data-consent-accept]');
      if (f) f.focus({ preventScroll: true });
    }, 60);
  }
  function hideBanner() {
    if (banner) banner.hidden = true;
    if (!modal || modal.hidden) document.body.classList.remove('consent-lock');
  }

  function restoreFocus() {
    if (lastFocus && typeof lastFocus.focus === 'function') {
      try { lastFocus.focus({ preventScroll: true }); } catch (e) {}
    }
    lastFocus = null;
  }
  function openModal() {
    if (!modal) return;
    lastFocus = document.activeElement;
    var c = readConsent();
    if (toggle) toggle.checked = !!(c && c.analytics);
    hideBanner();
    modal.hidden = false;
    document.body.classList.add('consent-modal-open');
    setTimeout(function () {
      var f = modal.querySelector('[data-consent-save]') || modal.querySelector('button');
      if (f) f.focus({ preventScroll: true });
    }, 40);
  }
  function closeModal() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.classList.remove('consent-modal-open');
    if (!readConsent()) showBanner();
    restoreFocus();
  }
  function decide(analytics) {
    writeConsent(analytics);
    apply(analytics);
    hideBanner();
    if (modal && !modal.hidden) {
      modal.hidden = true;
      document.body.classList.remove('consent-modal-open');
    }
    restoreFocus();
  }

  document.addEventListener('click', function (e) {
    var t = e.target && e.target.closest ? e.target.closest(
      '[data-consent-accept],[data-consent-deny],[data-consent-customize],[data-consent-save],[data-consent-all],[data-consent-none],[data-consent-close],[data-consent-open]'
    ) : null;
    if (!t) return;
    if (t.hasAttribute('data-consent-accept') || t.hasAttribute('data-consent-all')) { decide(true); }
    else if (t.hasAttribute('data-consent-deny') || t.hasAttribute('data-consent-none')) { decide(false); }
    else if (t.hasAttribute('data-consent-save')) { decide(!!(toggle && toggle.checked)); }
    else if (t.hasAttribute('data-consent-customize') || t.hasAttribute('data-consent-open')) { e.preventDefault(); openModal(); }
    else if (t.hasAttribute('data-consent-close')) { closeModal(); }
  });

  document.addEventListener('keydown', function (e) {
    var layer = null;
    if (modal && !modal.hidden) {
      if (e.key === 'Escape') { e.preventDefault(); closeModal(); return; }
      layer = modal;
    } else if (banner && !banner.hidden) {
      if (e.key === 'Escape') { e.preventDefault(); return; }
      layer = banner;
    }
    if (!layer || e.key !== 'Tab') return;
    var items = Array.prototype.slice.call(layer.querySelectorAll('button, [href], input:not([disabled])')).filter(function (el) {
      return el.offsetParent !== null;
    });
    if (!items.length) return;
    var first = items[0], last = items[items.length - 1];
    if (e.shiftKey && (document.activeElement === first || !layer.contains(document.activeElement))) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });

  function init() {
    buildUI();
    var c = readConsent();
    if (c) { if (c.analytics) loadGA(); }
    else { showBanner(); }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();

  window.AutopilConsent = {
    open: function () { if (!modal && document.body) buildUI(); openModal(); },
    get: function () { var c = readConsent(); return c ? { analytics: c.analytics, ts: c.ts } : null; },
    version: VERSION
  };
})();
