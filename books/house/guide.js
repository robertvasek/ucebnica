'use strict';

window.HouseGuide = (() => {
  const key='ucebnica-house-site-checks';
  const empty=()=>Object.create(null);
  let entries=empty();
  try {
    const saved=JSON.parse(localStorage.getItem(key) || '{}');
    for(const lesson of window.HOUSE_BOOK.lessons){
      const selected=saved?.[lesson.id];
      if(lesson.site&&Array.isArray(selected)){
        entries[lesson.id]=selected.filter(n=>Number.isInteger(n)&&n>=0&&n<lesson.site.length-1);
      }
    }
  } catch {
    // Keep an in-memory list when storage is unavailable.
  }
  const escape=value=>String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[char]);
  const count=(checked,total)=>checked+' / '+total;
  function inspect(lesson){
    if(!lesson.site)return '';
    const [moment,...tasks]=lesson.site;
    const available=new Set(entries[lesson.id]);
    return '<aside class="house-check" data-house-check="'+escape(lesson.id)+'" aria-label="Kontrola na stavbě">'+
      '<header><div><h2>'+escape(moment)+'</h2><p>Vlastní poznámky ke kontrole. Potvrzení závad a zkoušky patří do stavebních dokladů.</p></div>'+
      '<output data-house-check-count aria-live="polite" aria-label="Označené body">'+count(available.size,tasks.length)+'</output></header>'+
      '<ul>'+tasks.map((task,i)=>'<li><label><input type="checkbox" data-house-task="'+i+'"'+(available.has(i)?' checked':'')+
        '><span>'+escape(task)+'</span></label></li>').join('')+'</ul></aside>';
  }
  document.addEventListener('change',event=>{
    const input=event.target;
    if(!input.matches('[data-house-task]'))return;
    const panel=input.closest('[data-house-check]');
    const controls=[...panel.querySelectorAll('[data-house-task]')];
    const selected=controls.filter(control=>control.checked).map(control=>Number(control.dataset.houseTask));
    entries[panel.dataset.houseCheck]=selected;
    panel.querySelector('[data-house-check-count]').value=count(selected.length,controls.length);
    try { localStorage.setItem(key,JSON.stringify(entries)); }
    catch { /* The current session can still use the list. */ }
  });
  return {inspect};
})();
