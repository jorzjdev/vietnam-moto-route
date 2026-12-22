(() => {
  'use strict';
  // Progressive enhancement: all text, photos, map links, and navigation anchors work without JS.
  const toast = document.getElementById('toast');
  let timeout;
  function say(message) {
    toast.textContent=message;toast.classList.add('show');clearTimeout(timeout);
    timeout=setTimeout(()=>toast.classList.remove('show'),2600);
  }
  async function copy(text) {
    if (navigator.clipboard && window.isSecureContext) {
      try { await navigator.clipboard.writeText(text);return true; } catch (_) { /* fallback below */ }
    }
    const input=document.createElement('textarea');input.value=text;input.setAttribute('readonly','');
    input.style.position='fixed';input.style.left='-9999px';document.body.appendChild(input);
    input.select();input.setSelectionRange(0,input.value.length);let ok=false;
    try { ok=document.execCommand('copy'); } catch (_) {}
    input.remove();return ok;
  }
  document.querySelectorAll('button[data-copy]').forEach(btn=>btn.addEventListener('click',async()=>{
    if(await copy(btn.dataset.copy)) { say('Ссылка Guru Maps скопирована');return; }
    // Non-secure file previews or browser permissions may disable clipboard.
    const area=document.createElement('textarea');area.value=btn.dataset.copy;area.readOnly=true;
    area.setAttribute('aria-label','Ссылка Guru Maps, скопируй вручную');
    area.style.cssText='width:100%;min-height:100px;font:inherit;resize:vertical;';
    btn.after(area);area.focus();area.select();say('Выделена ссылка для ручного копирования');
  }));
  const viewer = document.getElementById('viewer');
  if (viewer.showModal) {
    const image = viewer.querySelector('img');
    const zoom = viewer.querySelector('.zoom');
    zoom.addEventListener('click', () => {
      const enlarged = image.classList.toggle('zoomed');
      zoom.setAttribute('aria-pressed', String(enlarged));
    });
    viewer.addEventListener('close', () => {
      image.classList.remove('zoomed');
      zoom.setAttribute('aria-pressed', 'false');
    });
    document.querySelectorAll('.map-preview').forEach(link => {
      link.addEventListener('click', event => {
        if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        image.src = link.href;
        image.alt = link.querySelector('img').alt;
        viewer.showModal();
        viewer.scrollTo(0, 0);
      });
    });
    viewer.addEventListener('click', event => {
      if (event.target === viewer) viewer.close();
    });
  }
  const links=[...document.querySelectorAll('.topbar nav a')];
  const sections=links.map(a=>document.querySelector(a.getAttribute('href')));
  let pending=false;
  function update(){
    pending=false;let idx=0;
    sections.forEach((s,i)=>{if(s && s.getBoundingClientRect().top<=140)idx=i;});
    links.forEach((a,i)=>i===idx?a.setAttribute('aria-current','location'):a.removeAttribute('aria-current'));
  }
  window.addEventListener('resize', update);
  window.addEventListener('scroll',()=>{if(!pending){pending=true;requestAnimationFrame(update);}},{passive:true});update();
})();
