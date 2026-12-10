(() => {
  const t = new URLSearchParams(location.hash.slice(1)).get('r');
  const section = document.querySelector('[data-card-receipt]');
  const box = section?.querySelector('input');
  if (!t || !/^[A-Za-z0-9_-]{32}$/.test(t) || !box || !window.crypto?.getRandomValues) return;
  const endpoint = 'https://bgs-holiday26-receipts.mattseg.chatgpt.site/event';
  const token = () => btoa(String.fromCharCode(...crypto.getRandomValues(new Uint8Array(24)))).replace(/\+/g,'-').replace(/\//g,'_');
  let s, enabled = false, seconds = 0, reveals = 0, picks = 0, lastTick = 0, lastInput = 0, lastSent = '';
  function send() {
    if (!enabled) return;
    const body = JSON.stringify({t,s,active:Math.floor(seconds),reveals,picks});
    if (body === lastSent) return;
    lastSent = body;
    fetch(endpoint,{method:'POST',mode:'cors',credentials:'omit',cache:'no-store',keepalive:true,
      referrerPolicy:'no-referrer',headers:{'Content-Type':'text/plain;charset=UTF-8'},body})
      .then(r=>{if(!r.ok && lastSent===body)lastSent='';})
      .catch(()=>{if(lastSent===body)lastSent='';});
  }
  function mark() { if (enabled) lastInput = performance.now(); }
  function tick() {
    if (!enabled) return;
    const now = performance.now();
    if (!document.hidden && document.hasFocus() && now-lastInput < 20000) {
      seconds = Math.min(300,seconds+Math.min((now-lastTick)/1000,1.5));
    }
    lastTick = now;
  }
  section.hidden = false;
  box.checked = false;
  box.addEventListener('change', e => {
    if (!e.isTrusted) return;
    enabled = box.checked;
    if (!enabled) return;
    s = token(); seconds = 0; reveals = 0; picks = 0; lastSent = '';
    lastInput = lastTick = performance.now();
    send();
  });
  document.querySelector('[data-logo-trigger]')?.addEventListener('click', e => {
    if (!enabled || !e.isTrusted || e.currentTarget.getAttribute('aria-disabled')==='true') return;
    mark(); reveals = Math.min(100,reveals+1); send();
  },true);
  document.querySelector('[data-holiday-picker]')?.addEventListener('change', e => {
    if (!enabled || !e.isTrusted) return;
    mark(); picks = Math.min(100,picks+1); send();
  });
  for (const event of ['pointerdown','keydown','touchstart','wheel']) document.addEventListener(event,mark,{passive:true});
  document.addEventListener('visibilitychange',()=>{if(document.hidden)send();else lastTick=performance.now();});
  window.addEventListener('pagehide',send);
  setInterval(tick,1000);
  setInterval(send,10000);
})();
