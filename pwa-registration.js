/* APM Stage 4 — page script, injected into index.html after Firebase modules. */
(() => {
  'use strict';
  if (!('serviceWorker' in navigator) || !/^https?:$/.test(location.protocol)) return;
  // The live GitHub Pages URL is HTTPS. Localhost HTTP also supports SW testing.
  let askedToReload = false;
  let banner;
  let latestRegistration;
  const showUpdate = (registration) => {
    if (!registration.waiting || !navigator.serviceWorker.controller) return;
    latestRegistration = registration;
    if (banner) return;
    banner = document.createElement('div');
    banner.id = 'apmSafeUpdateBanner';
    banner.setAttribute('role', 'status');
    banner.setAttribute('aria-live', 'polite');
    banner.style.cssText = 'position:fixed;z-index:2147483646;left:12px;right:12px;bottom:calc(82px + env(safe-area-inset-bottom));background:#fff;border:2px solid #087b5f;border-radius:14px;padding:12px;box-shadow:0 8px 28px #0003;color:#12392f;font:600 14px system-ui,sans-serif;display:flex;align-items:center;justify-content:space-between;gap:10px;max-width:560px;margin-inline:auto';
    const message = document.createElement('span');
    message.textContent = 'A newer APM version is ready.';
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = 'Update now';
    button.style.cssText = 'background:#087b5f;color:#fff;border:0;border-radius:10px;padding:9px 12px;font:600 13px system-ui,sans-serif;white-space:nowrap;cursor:pointer';
    button.addEventListener('click', () => {
      if (!latestRegistration || !latestRegistration.waiting) return;
      askedToReload = true;
      button.disabled = true;
      button.textContent = 'Updating…';
      latestRegistration.waiting.postMessage({type:'APM_ACTIVATE_UPDATE'});
    });
    const dismiss = document.createElement('button');
    dismiss.type='button';
    dismiss.textContent='×';
    dismiss.setAttribute('aria-label','Dismiss update notice');
    dismiss.style.cssText='background:transparent;border:0;font-size:24px;color:#314b45;cursor:pointer';
    dismiss.addEventListener('click',()=>{banner?.remove();banner=null;});
    banner.append(message,button,dismiss);
    document.body.append(banner);
  };
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (askedToReload) {askedToReload=false;location.reload();}
  });
  window.addEventListener('load', async () => {
    try {
      const registration = await navigator.serviceWorker.register('./sw.js', {scope:'./', updateViaCache:'none'});
      if (registration.waiting) showUpdate(registration);
      registration.addEventListener('updatefound', () => {
        const worker = registration.installing;
        if (!worker) return;
        worker.addEventListener('statechange', () => {
          if (worker.state === 'installed') showUpdate(registration);
        });
      });
      // Recheck an older installed app when the tab becomes visible again.
      let lastCheck = Date.now();
      document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'visible' && Date.now() - lastCheck > 60 * 60 * 1000) {
          lastCheck=Date.now();registration.update().catch(()=>{});
        }
      });
    } catch (error) { console.warn('APM offline-shell registration unavailable:', error.message || error); }
  }, {once:true});
})();
