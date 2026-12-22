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
  const links=[...document.querySelectorAll('.topbar nav a')];
  const sections=links.map(a=>document.querySelector(a.getAttribute('href')));
  let pending=false;
  function update(){
    pending=false;let idx=0;
    sections.forEach((s,i)=>{if(s && s.getBoundingClientRect().top<=140)idx=i;});
    links.forEach((a,i)=>i===idx?a.setAttribute('aria-current','location'):a.removeAttribute('aria-current'));
  }
  window.addEventListener('scroll',()=>{if(!pending){pending=true;requestAnimationFrame(update);}},{passive:true});update();
})();
