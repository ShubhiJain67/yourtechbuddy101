/* Applies the saved (or system) colour theme before the page paints, so there's no flash.
   Load this in <head> on every page. The toggle button itself lives in ytb.js. */
(function () {
  var t = null;
  try { t = localStorage.getItem('ytb:theme'); } catch (e) {}
  if (t !== 'light' && t !== 'dark') {
    t = window.matchMedia && matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  }
  document.documentElement.setAttribute('data-theme', t);
  // collapsed sidebar (set by the toggle in ytb.js)
  try { if (localStorage.getItem('ytb:side-mini') === '1') document.documentElement.classList.add('side-mini'); } catch (e) {}
  // course topic pages put their topic list inside the sidebar (ytb.js placeTopics); set the wider layout before the first paint so nothing jumps
  try { if (!document.documentElement.classList.contains('side-mini') && /^\/(dsa|lld|hld)\/[^/]+\/?$/.test(location.pathname) && matchMedia('(min-width: 901px)').matches) document.documentElement.classList.add('side-tree'); } catch (e) {}
  // a track's overview (/dsa/, /lld/, /hld/): don't paint the empty topic layout the page also holds; the page script
  // lifts this the moment it knows what to show (and it lifts itself after 4 s, so a script error never leaves a blank page)
  try {
    if (/^\/(dsa|lld|hld)\/$/.test(location.pathname) && !location.search) {
      document.documentElement.classList.add('ov-first');
      setTimeout(function () { document.documentElement.classList.remove('ov-first'); }, 4000);
    }
  } catch (e) {}
  // Sign-in wall: every page except those marked <html data-public> needs a signed-in visitor.
  // Hide the page before it paints; ytb.js then shows the sign-in screen (or lifts this if logins aren't set up).
  var root = document.documentElement, signedIn = false;
  try {
    var sess = JSON.parse(localStorage.getItem('ytb:session'));
    var body = sess && sess.token && sess.token.split('.')[1];
    var exp = body ? JSON.parse(atob(body.replace(/-/g, '+').replace(/_/g, '/'))).exp : 0;
    signedIn = !!exp && exp * 1000 > Date.now();
  } catch (e) {}
  if (!signedIn && !root.hasAttribute('data-public')) {
    root.classList.add('ytb-locked');
    var st = document.createElement('style');
    st.textContent = 'html.ytb-locked body > :not(header):not(#ytb-gate):not(.tabbar):not(.sn-edge):not(script){display:none!important}';
    document.head.appendChild(st);
  }
})();

/* Topic pages (/dsa/<topic>/, /lld/<topic>/, /hld/<topic>/, and old ?t=… links) carry a plain copy of the topic for
   search engines; the page script then draws the real thing (after the access check for signed-in visitors). Keep the
   content hidden until that first draw so nothing jumps: shown when #pl is no longer "loading", or after 2.5 s whatever
   happens (then the plain copy is what you see). */
(function () {
  var p = location.pathname;
  if (!(/\/(dsa|lld|hld)\/[^/]+\/?$/.test(p) && !/index\.html$/.test(p)) && !(/\/(dsa|lld|hld)\/(index\.html)?$/.test(p) && /[?&][tpc]=/.test(location.search))) return;
  var root = document.documentElement, st = document.createElement('style');
  st.textContent = 'html.ytb-boot main.page,html.ytb-boot body>footer{visibility:hidden}';
  document.head.appendChild(st);
  root.classList.add('ytb-boot');
  var done = false, show = function () { if (done) return; done = true; root.classList.remove('ytb-boot'); };
  setTimeout(show, 2500);
  document.addEventListener('DOMContentLoaded', function () {
    var pl = document.getElementById('pl');
    if (!pl || !pl.classList.contains('loading')) return requestAnimationFrame(show);
    new MutationObserver(function () { if (!pl.classList.contains('loading')) requestAnimationFrame(show); }).observe(pl, { attributes: true, attributeFilter: ['class'] });
  });
})();
