// Lightweight page-view tracking (no cookies, no IP stored by us).
(function () {
  try {
    var S = window.ATL_SB; if (!S) return;
    var ls = null; try { ls = window.localStorage; } catch (e) {}
    var vid = ls && ls.getItem('atl_vid');
    if (!vid) {
      vid = (window.crypto && crypto.randomUUID) ? crypto.randomUUID() : String(Math.random()).slice(2) + Date.now();
      if (ls) ls.setItem('atl_vid', vid);
    }
    window.ATL_VID = vid;
    if (ls && ls.getItem('atl_admin') === '1') return;            // do not count the admin's own visits
    var ua = navigator.userAgent || '';
    if (/bot|crawl|spider|slurp|headless|lighthouse|preview/i.test(ua)) return;
    var device = /ipad|tablet|(android(?!.*mobile))/i.test(ua) ? 'Tablet' : /mobi|android|iphone/i.test(ua) ? 'Mobile' : 'Desktop';
    var browser = /edg\//i.test(ua) ? 'Edge' : /opr\/|opera/i.test(ua) ? 'Opera' : /chrome|crios/i.test(ua) ? 'Chrome' :
                  /firefox|fxios/i.test(ua) ? 'Firefox' : /safari/i.test(ua) ? 'Safari' : 'Other';
    var ref = '';
    try { if (document.referrer) { var u = new URL(document.referrer); if (u.host !== location.host) ref = u.host + u.pathname; } } catch (e) {}
    var tz = ''; try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) {}
    fetch(S.url + '/rest/v1/page_views', {
      method: 'POST', keepalive: true,
      headers: { apikey: S.key, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
      body: JSON.stringify({
        visitor_id: vid, path: location.pathname, referrer: ref.slice(0, 480),
        device: device, browser: browser, timezone: tz, language: (navigator.language || '').slice(0, 20)
      })
    }).catch(function () {});
  } catch (e) {}
})();
