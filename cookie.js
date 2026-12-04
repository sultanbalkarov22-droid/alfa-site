(() => {
  'use strict';
  const notice = document.getElementById('cookie-notice');
  const settings = document.getElementById('cookie-settings');
  const ack = document.getElementById('cookie-ack');
  const dismiss = document.getElementById('cookie-dismiss');
  const title = document.getElementById('cookie-title');
  if (!notice || !settings || !ack || !dismiss || !title) return;
  const KEY = 'alfa_privacy_notice_v1';
  const TTL = 180 * 24 * 60 * 60 * 1000;
  let fromSettings = false;
  function remembered() {
    try {
      const now = Date.now(), value = Number(localStorage.getItem(KEY));
      if (Number.isFinite(value) && value > now && value <= now + TTL) return true;
      localStorage.removeItem(KEY);
    } catch { /* Storage may be disabled. */ }
    return false;
  }
  function show(explicit = false) {
    fromSettings = explicit;
    notice.hidden = false;
    settings.setAttribute('aria-expanded', 'true');
    if (explicit) title.focus();
  }
  function close(remember) {
    try {
      if (remember) localStorage.setItem(KEY, String(Date.now() + TTL));
      else localStorage.removeItem(KEY);
    } catch { /* Never block if storage is unavailable. */ }
    const restore = fromSettings || notice.contains(document.activeElement);
    notice.hidden = true;
    settings.setAttribute('aria-expanded', 'false');
    if (restore) settings.focus({ preventScroll: true });
    fromSettings = false;
  }
  settings.hidden = false;
  settings.setAttribute('aria-expanded', 'false');
  if (!remembered()) show();
  settings.addEventListener('click', () => show(true));
  ack.addEventListener('click', () => close(true));
  dismiss.addEventListener('click', () => close(false));
})();
