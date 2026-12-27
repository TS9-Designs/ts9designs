/**
 * Sitewide cookie-consent banner + gate.
 *
 * This tag must be the first <script> in <head> on every page (before any
 * tracker snippets), so window.TS9_CONSENT exists by the time they run.
 *
 * Opt-out model (US-style): trackers (GA, Meta Pixel, Clarity, Mailchimp)
 * load on arrival unless the visitor has declined, or their browser sends the
 * Global Privacy Control signal (navigator.globalPrivacyControl), which always
 * counts as a decline. The notice stays up until the visitor clicks OK or
 * Decline. Each tracker snippet registers a callback instead of running
 * immediately:
 *
 *   window.TS9_CONSENT.onDecision(function (granted) {
 *     if (!granted) return;
 *     // ...original tracker init code...
 *   });
 *
 * onDecision() fires the callback right away (the decision is known as soon
 * as this script runs).
 *
 * Any element with data-cookie-settings (the footer's "Cookie settings")
 * reopens the notice, as does TS9_CONSENT.open(). Declining saves the choice,
 * removes the tracker cookies and reloads the page so trackers stay off;
 * turning them back on also reloads.
 *
 * On phones (480px wide or less) the notice is a slim bar along the bottom
 * edge with a shorter message, so it never hides the first screen; wider
 * screens get the card.
 */
(function () {
  var STORAGE_KEY = 'ts9_cookie_consent';
  var decided = false;
  var granted = false;

  function getStored() {
    try {
      return localStorage.getItem(STORAGE_KEY);
    } catch (e) {
      return null;
    }
  }

  function setStored(value) {
    try {
      localStorage.setItem(STORAGE_KEY, value);
    } catch (e) {}
  }

  function runQueue() {
    var queue = window.TS9_CONSENT_QUEUE || [];
    window.TS9_CONSENT_QUEUE = [];
    queue.forEach(function (fn) {
      try {
        fn(granted);
      } catch (e) {}
    });
  }

  // Cookies set by Google Analytics, Microsoft Clarity, the Meta Pixel and Mailchimp.
  var TRACKER_COOKIE = /^(_ga|_gid|_gat|_gcl_|_clck|_clsk|CLID|MUID|ANONCHK|_fbp|_fbc|_mcid)/;
  function clearTrackerCookies() {
    var host = location.hostname;
    var domains = ['', host, '.' + host, '.' + host.replace(/^www\./, '')];
    document.cookie.split(';').forEach(function (c) {
      var name = c.split('=')[0].trim();
      if (!TRACKER_COOKIE.test(name)) return;
      domains.forEach(function (d) {
        document.cookie = name + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/' + (d ? '; domain=' + d : '');
      });
    });
  }

  function decide(value) {
    if (decided) {
      // A change of mind from the Cookie settings link.
      var before = granted ? 'granted' : 'denied';
      setStored(value);
      if (value === before) { hideBanner(); return; }
      if (value === 'denied') clearTrackerCookies();
      location.reload();
      return;
    }
    decided = true;
    granted = value === 'granted';
    setStored(value);
    runQueue();
    hideBanner();
  }

  window.TS9_CONSENT = {
    open: function () { showBanner(true); },
    onDecision: function (fn) {
      if (decided) {
        fn(granted);
      } else {
        (window.TS9_CONSENT_QUEUE = window.TS9_CONSENT_QUEUE || []).push(fn);
      }
    }
  };

  var bannerEl = null;

  function hideBanner() {
    if (bannerEl && bannerEl.parentNode) {
      bannerEl.parentNode.removeChild(bannerEl);
    }
    document.documentElement.classList.remove('ts9-cookie-banner-open');
  }

  function injectStyles() {
    var style = document.createElement('style');
    style.textContent = [
      '.ts9-cookie-banner{position:fixed;left:1.25rem;bottom:1.25rem;z-index:999;',
      'width:min(380px, calc(100% - 2.5rem));',
      'background:#ffffff;border:1px solid #e2e8f0;border-radius:18px;',
      'box-shadow:0 20px 45px rgba(15,23,42,0.14);padding:1.35rem;',
      'font-family:"Montserrat","Montserrat Fallback",sans-serif;',
      'opacity:0;transform:translateY(12px);transition:opacity 0.3s ease,transform 0.3s ease;}',
      '.ts9-cookie-banner.is-visible{opacity:1;transform:translateY(0);}',
      '.ts9-cookie-banner__icon{width:38px;height:38px;border-radius:10px;background:#f1f5f9;',
      'display:flex;align-items:center;justify-content:center;color:#0f172a;margin-bottom:0.9rem;}',
      '.ts9-cookie-banner__icon svg{width:20px;height:20px;}',
      '.ts9-cookie-banner__text{font-size:0.85rem;line-height:1.6;color:#334155;margin:0 0 1.1rem;}',
      '.ts9-cookie-banner__text a{color:#0f172a;text-decoration:underline;text-underline-offset:2px;}',
      '.ts9-cookie-banner__actions{display:flex;gap:0.6rem;}',
      '.ts9-cookie-btn{border:none;cursor:pointer;border-radius:15px;padding:0.65rem 1rem;flex:1 1 0;',
      'font-size:0.82rem;font-weight:600;font-family:inherit;',
      'transition:background-color 0.2s ease,border-color 0.2s ease,color 0.2s ease;}',
      '.ts9-cookie-btn--accept{background:#0f172a;color:#ffffff;}',
      '.ts9-cookie-btn--accept:hover{background:#d5a80f;color:#0f172a;}',
      '.ts9-cookie-btn--decline{background:#ffffff;color:#334155;border:1px solid #cbd5e1;}',
      '.ts9-cookie-btn--decline:hover{border-color:#0f172a;color:#0f172a;}',
      '.ts9-cookie-banner__short{display:none;}',
      // Phones: a slim bar along the bottom edge, with the short message.
      '@media (max-width:480px){',
      '.ts9-cookie-banner{left:0;right:0;bottom:0;width:auto;display:flex;align-items:center;gap:12px;',
      'border:0;border-top:1px solid #e2e8f0;border-radius:0;box-shadow:0 -6px 20px rgba(15,23,42,0.06);',
      'padding:10px 16px calc(10px + env(safe-area-inset-bottom, 0px));}',
      '.ts9-cookie-banner__icon{display:none;}',
      '.ts9-cookie-banner__text{flex:1 1 auto;min-width:0;margin:0;font-size:0.8rem;line-height:1.45;}',
      '.ts9-cookie-banner__text a{white-space:nowrap;}',
      '.ts9-cookie-banner__long{display:none;}',
      '.ts9-cookie-banner__short{display:inline;}',
      '.ts9-cookie-banner__actions{flex:0 0 auto;gap:8px;}',
      '.ts9-cookie-btn{flex:0 0 auto;min-height:44px;padding:0 14px;}',
      '}'
    ].join('');
    document.head.appendChild(style);
  }

  var stylesAdded = false;
  function showBanner(fromSettings) {
    if (bannerEl && bannerEl.parentNode) return;
    if (!stylesAdded) { injectStyles(); stylesAdded = true; }

    bannerEl = document.createElement('div');
    bannerEl.className = 'ts9-cookie-banner';
    bannerEl.setAttribute('role', 'region');
    bannerEl.setAttribute('aria-label', 'Cookie notice');
    bannerEl.innerHTML =
      '<div class="ts9-cookie-banner__icon" aria-hidden="true">' +
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
          '<circle cx="12" cy="12" r="9"/>' +
          '<circle cx="9" cy="9" r="0.6" fill="currentColor"/>' +
          '<circle cx="14.5" cy="10.5" r="0.6" fill="currentColor"/>' +
          '<circle cx="10" cy="14" r="0.6" fill="currentColor"/>' +
          '<circle cx="14" cy="15" r="0.6" fill="currentColor"/>' +
        '</svg>' +
      '</div>' +
      '<p class="ts9-cookie-banner__text">' +
        '<span class="ts9-cookie-banner__long">' +
          'We use cookies to understand how visitors use this site and to measure our ads. ' +
          'You can decline at any time. See our <a href="/privacypolicy.html">Privacy Policy</a> for details.' +
        '</span>' +
        '<span class="ts9-cookie-banner__short">' +
          'We use cookies for analytics and ads. <a href="/privacypolicy.html">Privacy Policy</a>' +
        '</span>' +
      '</p>' +
      '<div class="ts9-cookie-banner__actions">' +
        '<button type="button" class="ts9-cookie-btn ts9-cookie-btn--decline" id="ts9CookieDecline">Decline</button>' +
        '<button type="button" class="ts9-cookie-btn ts9-cookie-btn--accept" id="ts9CookieAccept">OK</button>' +
      '</div>';

    document.body.appendChild(bannerEl);
    requestAnimationFrame(function () {
      bannerEl.classList.add('is-visible');
    });

    document.getElementById('ts9CookieAccept').addEventListener('click', function () {
      decide('granted');
    });
    document.getElementById('ts9CookieDecline').addEventListener('click', function () {
      decide('denied');
    });
    // Opened from Cookie settings: put keyboard focus on the choice.
    if (fromSettings === true) {
      document.getElementById(granted ? 'ts9CookieDecline' : 'ts9CookieAccept').focus();
    }
  }

  // "Cookie settings" links reopen the notice (the footer loads later, so listen on the document).
  document.addEventListener('click', function (e) {
    if (e.target.closest && e.target.closest('[data-cookie-settings]')) {
      e.preventDefault();
      showBanner(true);
    }
  });

  var stored = getStored();
  var gpc = navigator.globalPrivacyControl === true;
  decided = true;
  granted = !gpc && stored !== 'denied';
  runQueue();

  // Only first-time visitors (no saved choice, no GPC) see the notice.
  if (gpc || stored === 'granted' || stored === 'denied') return;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', showBanner);
  } else {
    showBanner();
  }
})();
