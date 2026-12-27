/**
 * Site analytics, one file on every page. Unless the visitor has declined
 * cookies or sends Global Privacy Control (cookie-consent.js), this loads the Google tag, Microsoft Clarity, the Meta Pixel and Mailchimp's
 * site script (which shows the Mailchimp popup sign-up form). The pop-up stays
 * off the estimator and contact pages (NO_POPUP), so it never covers someone
 * who is already asking for a price or writing to us.
 *
 * The Google tag (AW-11480937225) is the combined tag Google Analytics gives
 * for this site's web stream (Admin > Data streams > View tag instructions).
 * It carries its own destinations, the GA4 stream G-5EF8FS2WDW among them,
 * so the page loads the tag and Google applies its configuration.
 *
 * Nothing is measured on a local copy of the site (localhost, 127.0.0.1) or on
 * a device the team has marked as its own, so testing and the team's own visits
 * stay out of the numbers. Visit any page with ?ts9_internal=1 once on a device
 * to mark it, or ?ts9_internal=0 to unmark it.
 *
 * It also records the actions that matter, in both GA and Meta:
 *   - a contact or estimate request sent  GA generate_lead   Meta Lead
 *   - a newsletter sign-up                GA sign_up         Meta NewsletterSignup
 *   - a "Book A Call" (Cal.com) click     GA book_call_click Meta BookCallClick
 *   - a plan checkout started             GA begin_checkout  Meta InitiateCheckout
 *
 * Form sends are picked up by watching window.TS9_sendMail (ts9-mailer.js),
 * so the forms themselves need no analytics code. Other code can call
 * window.TS9_track(name, params) with one of the names in EVENTS.
 */
(function () {
  var GOOGLE_TAG_ID = 'AW-11480937225';
  var CLARITY_ID = 'offy18fm86';
  var PIXEL_ID = '716800377403198';
  var MAILCHIMP_SRC = 'https://chimpstatic.com/mcjs-connected/js/users/917b146be904b4721308c650a/538b9484670cd508dfdf2b5de.js';

  // Pages where Mailchimp's script, and so its pop-up, never loads. Paths are
  // compared without ".html" or a trailing slash.
  var NO_POPUP = ['/permit-estimate', '/contact'];

  // How long after the page has loaded the measuring scripts start.
  var AFTER_LOAD_MS = 2000;

  var EVENTS = {
    lead: { ga: 'generate_lead', meta: 'Lead' },
    newsletter: { ga: 'sign_up', metaCustom: 'NewsletterSignup' },
    book_call: { ga: 'book_call_click', metaCustom: 'BookCallClick' },
    checkout: { ga: 'begin_checkout', meta: 'InitiateCheckout' }
  };

  var state = 'waiting'; // waiting | on | off
  var pending = [];

  // Local copies of the site and devices the team has marked as its own.
  var INTERNAL_KEY = 'ts9_internal';
  function isInternal() {
    try {
      var flag = new URLSearchParams(location.search).get(INTERNAL_KEY);
      if (flag === '1') localStorage.setItem(INTERNAL_KEY, '1');
      else if (flag === '0') localStorage.removeItem(INTERNAL_KEY);
      if (localStorage.getItem(INTERNAL_KEY) === '1') return true;
    } catch (e) { /* storage blocked: fall through to the address check */ }
    var h = location.hostname;
    return h === 'localhost' || h === '127.0.0.1' || h === '[::1]' || h === '::1' || /\.localhost$/.test(h);
  }
  // Read once, as the page loads, so a ?ts9_internal link sets or clears the mark even if cookies are declined.
  var internal = isInternal();

  // Each tool has a small queue that exists right away, so nothing recorded
  // before its script arrives is lost; the scripts themselves load later, one
  // at a time (see start()). The loaders return the script element.
  function addScript(src) {
    var s = document.createElement('script');
    s.async = true;
    s.src = src;
    document.head.appendChild(s);
    return s;
  }

  function queueGoogle() {
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
  }
  function loadGoogle() { return addScript('https://www.googletagmanager.com/gtm.js?id=' + GOOGLE_TAG_ID); }

  function queueMeta() {
    if (window.fbq) return;
    var n = window.fbq = function () {
      n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
    };
    if (!window._fbq) window._fbq = n;
    n.push = n; n.loaded = true; n.version = '2.0'; n.queue = [];
    window.fbq('init', PIXEL_ID);
    window.fbq('track', 'PageView');
  }
  function loadMeta() { return addScript('https://connect.facebook.net/en_US/fbevents.js'); }

  function queueClarity() {
    window.clarity = window.clarity || function () { (window.clarity.q = window.clarity.q || []).push(arguments); };
  }
  function loadClarity() { return addScript('https://www.clarity.ms/tag/' + CLARITY_ID); }

  // Mailchimp's connected-site script: shows the "Sitewide Email & SMS
  // Capture" popup form and records page visits for subscribers.
  function loadMailchimp() {
    if (document.getElementById('mcjs')) return null;
    var s = addScript(MAILCHIMP_SRC);
    s.id = 'mcjs';
    return s;
  }
  function popupAllowed() {
    var path = location.pathname.toLowerCase().replace(/\.html$/, '').replace(/\/+$/, '');
    return NO_POPUP.indexOf(path) === -1;
  }

  function whenIdle(fn) {
    if (window.requestIdleCallback) window.requestIdleCallback(fn, { timeout: 2000 });
    else setTimeout(fn, 200);
  }

  // Loads scripts one after another, each in an idle moment once the one
  // before has loaded (or failed), so they never pile up on the page.
  var line = [], busy = false;
  function enqueue(loaders) { line = line.concat(loaders); next(); }
  function next() {
    if (busy || !line.length) return;
    busy = true;
    whenIdle(function () {
      var s = null, done = false, load = line.shift();
      function finish() { if (done) return; done = true; busy = false; next(); }
      try { s = load(); } catch (e) {}
      if (!s) { finish(); return; }
      s.onload = s.onerror = finish;
      setTimeout(finish, 5000);
    });
  }

  // Google, Meta and Clarity start a moment after the page has finished, or
  // at the visitor's first scroll, tap or key press if that comes sooner.
  // Mailchimp waits for that first action, and skips the NO_POPUP pages.
  function start() {
    var begun = false, TOUCHES = ['scroll', 'pointerdown', 'touchstart', 'keydown', 'wheel'];
    function measure() {
      if (begun) return;
      begun = true;
      enqueue([loadGoogle, loadMeta, loadClarity]);
    }
    function touched(e) {
      // The page itself scrolling, not a carousel moving inside it.
      if (e.type === 'scroll' && e.target !== document) return;
      TOUCHES.forEach(function (t) { window.removeEventListener(t, touched, true); });
      measure();
      if (popupAllowed()) enqueue([loadMailchimp]);
    }
    TOUCHES.forEach(function (t) { window.addEventListener(t, touched, { capture: true, passive: true }); });
    function afterLoad() { setTimeout(measure, AFTER_LOAD_MS); }
    if (document.readyState === 'complete') afterLoad();
    else window.addEventListener('load', afterLoad);
  }

  function send(name, params, eventId) {
    var ev = EVENTS[name];
    if (!ev) return;
    params = params || {};
    if (window.gtag) window.gtag('event', ev.ga, params);
    if (window.fbq) {
      // eventID lets Meta de-duplicate this against the server-side copy.
      var opts = eventId ? { eventID: eventId } : undefined;
      if (ev.meta) window.fbq('track', ev.meta, params, opts);
      else window.fbq('trackCustom', ev.metaCustom, params, opts);
    }
  }

  window.TS9_track = function (name, params, eventId) {
    if (state === 'on') send(name, params, eventId);
    else if (state === 'waiting') pending.push([name, params, eventId]);
  };

  function cookie(name) {
    var m = document.cookie.match('(?:^|; )' + name + '=([^;]*)');
    return m ? decodeURIComponent(m[1]) : '';
  }

  function newEventId() {
    return (window.crypto && crypto.randomUUID) ? crypto.randomUUID()
      : String(Date.now()) + '-' + Math.random().toString(36).slice(2);
  }

  window.TS9_CONSENT.onDecision(function (granted) {
    if (!granted || internal) { state = 'off'; pending = []; return; }
    state = 'on';
    queueGoogle();
    queueMeta();
    queueClarity();
    start();
    pending.forEach(function (p) { send(p[0], p[1], p[2]); });
    pending = [];
  });

  // Form sends: wrap the mailer once every deferred script has run.
  function watchMailer() {
    var sendMail = window.TS9_sendMail;
    if (typeof sendMail !== 'function' || sendMail.ts9Tracked) return;
    var wrapped = function (formType, fields, opts) {
      // Only when cookies are allowed: share the browser's event id and Meta cookies so
      // the Worker can send the matching server-side event.
      var eventId = '';
      var args = Array.prototype.slice.call(arguments);
      if (state === 'on') {
        eventId = newEventId();
        args[2] = Object.assign({}, opts, {
          meta: { eventId: eventId, fbp: cookie('_fbp'), fbc: cookie('_fbc') }
        });
      }
      var result = sendMail.apply(this, args);
      Promise.resolve(result).then(function () {
        if (formType === 'newsletter') {
          window.TS9_track('newsletter', { page_path: location.pathname }, eventId);
          return;
        }
        var params = { form_type: formType, page_path: location.pathname };
        var low = fields && Number(fields.estimateLow);
        if (formType === 'estimate' && low > 0) { params.value = low; params.currency = 'USD'; }
        window.TS9_track('lead', params, eventId);
      }, function () { /* failed sends are not leads */ });
      return result;
    };
    wrapped.ts9Tracked = true;
    window.TS9_sendMail = wrapped;
  }
  // This file is deferred, so it runs before the mailer script (also deferred)
  // has defined itself. DOMContentLoaded fires after every deferred script;
  // the load event is a fallback. Wrapping twice is prevented by ts9Tracked.
  document.addEventListener('DOMContentLoaded', watchMailer);
  window.addEventListener('load', watchMailer);

  // "Book A Call" links anywhere on the page (they all go to Cal.com).
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href*="cal.com/"]');
    if (!a) return;
    window.TS9_track('book_call', { link_url: a.href, page_path: location.pathname });
  });
})();
