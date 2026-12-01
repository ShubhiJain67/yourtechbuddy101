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
