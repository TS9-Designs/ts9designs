/**
 * Shared client for the mail-sending Worker (replaces the EmailJS SDK).
 * Every form on the site (newsletter, contact, homepage contact, permit
 * estimate) posts through this one function. Bot checks (honeypot, fill
 * time) run again server-side in the Worker — the client-side ones here are
 * just to skip a network round trip for obvious bots.
 */
function TS9_sendMail(formType, fields, opts) {
  opts = opts || {};
  const endpoint = window.TS9_MAILER_ENDPOINT;
  if (!endpoint) {
    return Promise.reject(new Error('Mailer is not configured yet. Set TS9_MAILER_ENDPOINT in assets/js/mailer-config.js.'));
  }

  const payload = {
    formType: formType,
    fields: fields,
    hp: opts.honeypot || '',
    renderedAt: opts.renderedAt || Date.now(),
    sourcePage: window.location.href
  };
  // Set by analytics.js only when the visitor accepted cookies: lets the
  // Worker report the same event to Meta server-side (Conversions API).
  if (opts.meta) payload.meta = opts.meta;
  // How the visitor reached the site, for the lead tracker (see below).
  if (TS9_cameFrom) payload.cameFrom = { first: TS9_cameFrom.first, last: TS9_cameFrom.last };

  return TS9_turnstileToken(formType).then(function (token) {
    if (token) payload.turnstileToken = token;
    return fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
  }).then(function (res) {
    if (!res.ok) {
      return res.json().catch(function () { return {}; }).then(function (data) {
        throw new Error(data.error || 'Unable to send right now.');
      });
    }
    return res.json().catch(function () { return { ok: true }; });
  });
}

// Turnstile: a fresh single-use token per send. The script loads when someone
// first uses a form, and the check stays invisible unless Cloudflare wants a
// click, in which case it appears at the bottom of the screen.
var TS9_turnstileScript = null;

function TS9_loadTurnstile() {
  if (TS9_turnstileScript) return TS9_turnstileScript;
  TS9_turnstileScript = new Promise(function (resolve, reject) {
    var s = document.createElement('script');
    s.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
    s.async = true;
    s.onload = function () { if (window.turnstile) resolve(window.turnstile); else fail(); };
    s.onerror = fail;
    // A later attempt starts over instead of reusing a failed load.
    function fail() { TS9_turnstileScript = null; s.remove(); reject(new Error('Turnstile did not load')); }
    document.head.appendChild(s);
  });
  return TS9_turnstileScript;
}

function TS9_turnstileToken(action) {
  var sitekey = window.TS9_TURNSTILE_SITEKEY;
  if (!sitekey) return Promise.resolve('');
  var box = null, id = null, timer = null, over = false;
  function cleanup() {
    over = true;
    clearTimeout(timer);
    if (id !== null && window.turnstile) window.turnstile.remove(id);
    if (box) box.remove();
  }
  return new Promise(function (resolve, reject) {
    function wait(ms) { clearTimeout(timer); timer = setTimeout(function () { reject(new Error('Turnstile timed out')); }, ms); }
    wait(20000);
    TS9_loadTurnstile().then(function (turnstile) {
      if (over) return; // loaded after we gave up
      box = document.createElement('div');
      box.style.cssText = 'position:fixed;left:0;right:0;bottom:24px;z-index:1100;display:flex;justify-content:center;pointer-events:none';
      var slot = document.createElement('div');
      slot.style.pointerEvents = 'auto';
      box.appendChild(slot);
      document.body.appendChild(box);
      id = turnstile.render(slot, {
        sitekey: sitekey,
        action: action,
        appearance: 'interaction-only',
        theme: 'light',
        callback: resolve,
        'before-interactive-callback': function () { wait(120000); },
        'error-callback': function (code) { reject(new Error('Turnstile error ' + code)); return true; },
        'timeout-callback': function () { reject(new Error('Turnstile timed out')); }
      });
    }).catch(reject);
  }).then(function (token) { cleanup(); return token; }, function (err) {
    cleanup();
    console.error(err);
    throw new Error('The security check did not go through. Please try again, or email info@ts9designs.com.');
  });
}

document.addEventListener('focusin', function (e) {
  if (window.TS9_TURNSTILE_SITEKEY && e.target.closest && e.target.closest('form')) TS9_loadTurnstile().catch(function () {});
});

/**
 * How this visitor reached the site, sent with each form so the lead tracker
 * can say where a lead came from. Each arrival from outside the site is noted:
 * the referring site's host name only (no path), the page they landed on (no
 * query string), any utm_ campaign tags on the link, and the name (never the
 * value) of an ad or email click id. "first" is the first arrival; "last" is
 * the latest one that came through a link, so a later visit by typed address
 * or bookmark keeps the link that brought them.
 *
 * Kept in this browser only, until 90 days pass with no visit, and sent only
 * with a form the visitor sends. Like the trackers in analytics.js, nothing is
 * noted for visitors who decline cookies or send Global Privacy Control, and
 * declining clears what was kept.
 */
var TS9_CAME_FROM_KEY = 'ts9_came_from';
var TS9_CAME_FROM_KEEP_MS = 90 * 24 * 60 * 60 * 1000;
var TS9_CLICK_IDS = ['gclid', 'gbraid', 'wbraid', 'dclid', 'msclkid', 'fbclid', 'ttclid', 'li_fat_id', 'twclid', 'mc_cid'];
var TS9_cameFrom = null;

function TS9_noteArrival() {
  var now = Date.now();
  var saved = null;
  try {
    saved = JSON.parse(localStorage.getItem(TS9_CAME_FROM_KEY));
    var usable = saved && saved.first && saved.last && typeof saved.seen === 'number' && now - saved.seen < TS9_CAME_FROM_KEEP_MS;
    if (!usable) saved = null;
  } catch (e) { saved = null; }

  var ref = '';
  try { if (document.referrer) ref = new URL(document.referrer).hostname.toLowerCase(); } catch (e) {}
  var ownSite = ref === location.hostname || ref === 'ts9designs.com' || /\.ts9designs\.com$/.test(ref);
  if (ownSite) ref = '';

  var params = new URLSearchParams(location.search);
  var utm = {};
  ['source', 'medium', 'campaign', 'term', 'content'].forEach(function (k) {
    var v = (params.get('utm_' + k) || '').trim();
    if (v) utm[k] = v.slice(0, 100);
  });
  var click = '';
  TS9_CLICK_IDS.forEach(function (name) { if (!click && params.has(name)) click = name; });
  var tagged = !!click || Object.keys(utm).length > 0;

  // Moving from one page of the site to another is not an arrival.
  if (ownSite && !tagged) return saved;

  var touch = { ref: ref.slice(0, 100), page: location.pathname.slice(0, 200), at: now };
  if (Object.keys(utm).length) touch.utm = utm;
  if (click) touch.click = click;

  var record = saved;
  if (!record) record = { first: touch, last: touch, seen: now };
  else {
    if (ref || tagged) record.last = touch;
    record.seen = now;
  }
  try { localStorage.setItem(TS9_CAME_FROM_KEY, JSON.stringify(record)); } catch (e) {}
  return record;
}

if (window.TS9_CONSENT) {
  window.TS9_CONSENT.onDecision(function (granted) {
    if (granted) {
      TS9_cameFrom = TS9_noteArrival();
    } else {
      TS9_cameFrom = null;
      try { localStorage.removeItem(TS9_CAME_FROM_KEY); } catch (e) {}
    }
  });
}

window.TS9_sendMail = TS9_sendMail;
