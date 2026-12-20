'use strict';

window.CourseModels = (() => {
  const aviation=new Set(['airspace','airspace-route','vmc-minima','front-warm','front-cold','crosswind','disorientation-steps']);
  const boating=new Set(['lock','current','bridge','encounter','lines','depth','iala']);
  const flight='airspace airspace-route'.split(' ');
  const airInfo=[
    ['G · Při zemi','Podívej se zepředu na zelenou hranici nad kopcem a údolím. Je v obou místech 1 000 ft AGL, tedy nad místním terénem. Mimo aktivní CTR nebo MCTR je v Česku pod touto hranicí včetně obvykle třída G.'],
    ['E · Nad prostorem G','Tyrkysová vyplňuje prostor nad G až po FL 95 včetně. Oranžový okrsek a růžová oblast jsou z ní vyňaté. Zkratka FL označuje letovou hladinu vztaženou ke standardnímu tlaku 1 013,25 hPa.'],
    ['D · Letištní okrsek CTR','Oranžová stěna začíná přímo na zemi u letiště. Zapni „Okolní prostory“ a porovnej ji s růžovou TMA, která začíná výš. Při běžném letu podle pravidel VFR potřebuješ povolení před vstupem do aktivního CTR.'],
    ['D · Koncová oblast TMA','Spodní růžový okraj je v modelu 2 500 ft AMSL, tedy nad střední hladinou moře. Pod okrajem může být jiná třída vzdušného prostoru. TMA v Česku bývají třídy D. TMA Praha patří do třídy C.'],
    ['C · CTA nad FL 95','V modelu vidíš část oblasti CTA 2 Praha těsně nad FL 95. Ve skutečnosti tato oblast sahá až do FL 660. V Česku do třídy C patří i TMA Praha, kterou tu jako samostatnou oblast nekreslíme.'],
  ];
  const routeInfo=[
    ['A · Před půdorysem TMA','Letoun letí ve výšce 2 200 ft AMSL. Před růžovou oblastí je ještě i při pohledu shora.'],
    ['B · Pod TMA','Při pohledu shora už je letoun uvnitř obrysu TMA. Otoč si model zepředu. Fialová svislá úsečka ukazuje, že letoun je pořád 300 ft pod spodní hranicí.'],
    ['C · V CTR','Letoun dál drží 2 200 ft AMSL. Přesto protnul oranžovou boční stěnu CTR, protože tento prostor sahá až k zemi. Povolení pro běžný let VFR potřebuje před touto hranicí.'],
  ];
  const titles={
    'vmc-minima':'Porovnej tři směry měření ve 3D.',
    'front-warm':'Otoč si řez a sleduj teplý vzduch stoupající po chladnější vrstvě.',
    'front-cold':'Otoč si řez a sleduj, kde studený vzduch nadzvedává teplý.',
    'crosswind':'Porovnej osu dráhy, natočení přídě a směr větru.',
    'disorientation-steps':'Porovnej náklon letadla s vodorovnou hladinou krajiny.',
    bridge:'Otoč si most z boku a sleduj mezeru nad lodí.',
    current:'Sleduj natočení lodi a dráhu vůči břehu.',
    encounter:'Otoč si situaci shora a porovnej směry obou lodí.',
    lines:'Otoč si loď a sleduj, odkud a kam vede zvýrazněné lano.',
    depth:'Otoč si řez a najdi rozdíl mezi hladinou, kýlem a dnem.',
    iala:'Otoč si značky a prohlédni si jejich vrcholové znaky i tvar těla.',
  };
  const button=(name,index,active=false)=>'<button type="button" class="button" data-course-step="'+index+'" aria-pressed="'+active+'">'+name+'</button>';
  const switcher=(name,id,active=false)=>'<label class="course-switch"><input type="checkbox" data-course-switch="'+id+'"'+(active?' checked':'')+'><span>'+name+'</span></label>';
  const group=(name,body)=>'<div class="atlas-choices course-choices" role="group" aria-label="'+name+'">'+body+'</div>';
  const explain=([name,description])=>'<div class="atlas-explain" aria-live="polite"><strong>'+name+'</strong><p>'+description+'</p></div>';
  const section=(kind,title,desc,rest)=>'<section class="atlas-lab course-model" data-course-model="'+kind+'"><header><h2>'+title+'</h2><p>'+desc+'</p></header>'+rest+'</section>';

  function lockMarkup(fallback){
    const steps=window.CourseLock.titles.map((title,i)=>button(title,i,i===0)).join('');
    return section('lock','Projdi komorou od čekání až po vyplutí',
      'Vlevo je dolní hladina a vpravo horní. Zvol směr, přepínej kroky nebo táhni posuvník a sleduj, co se hýbe.',
      '<div class="course-controls" data-course-only><fieldset class="course-direction"><legend>Směr plavby</legend>'+
        '<label><input type="radio" name="lock-direction" value="0" checked> Proti proudu · nahoru</label>'+
        '<label><input type="radio" name="lock-direction" value="1"> Po proudu · dolů</label></fieldset>'+
        group('Kroky proplavení',steps)+
        '<label class="course-progress">Průběh proplavení<input type="range" min="0" max="100" step="1" value="0" data-course-progress aria-valuetext="Čekání"></label>'+
        '<div class="course-switches">'+switcher('Řez bližší stěnou','cut',true)+switcher('Ukázat vodní kanály','pipes',true)+'</div></div>'+
      window.HouseView.markup()+'<div data-course-only>'+explain(lockInfo({position:0}))+
        '<p class="atlas-figure-note">Tyrkysové šipky při změně hladiny ukazují, kudy teče voda. Model znázorňuje komoru s obtokovými kanály. Konkrétní konstrukce a způsob signalizace závisejí na komoře.</p></div>'+
      '<div data-course-fallback>'+fallback+'</div>');
  }

  function airMarkup(kind,fallback){
    const isRoute=kind==='airspace-route';
    const info=isRoute?routeInfo:airInfo;
    const steps=info.map(([name],i)=>button(name,i,i===0)).join('');
    return section(kind,isRoute?'Stejná výška, jiný vzdušný prostor':'Odkryj vrstvy nad krajinou',
      isRoute?'Přesuň letoun z A do C. Tlačítka Shora a Zepředu ti pomohou porovnat půdorys a výšku.':
        'Vyber prostor, otoč krajinou a porovnej, které hranice se drží terénu a které začínají až nad ním.',
      '<div class="course-controls" data-course-only>'+group(isRoute?'Poloha letounu':'Viditelná vrstva',steps)+
      (isRoute?'':'<div class="course-switches">'+switcher('Okolní prostory','context')+'</div>')+'</div>'+
      window.HouseView.markup()+'<div data-course-only>'+explain(info[0])+
      '<p class="atlas-figure-note">Výukový model. Letiště, rozměry a tvar hranic jsou fiktivní. Svislé vzdálenosti jsou zvýrazněné. Pro konkrétní let použij aktuální letecké podklady.</p></div>'+
      '<div data-course-fallback>'+fallback+'</div>');
  }

  function enhance(kind,html){
    if(!aviation.has(kind)&&!boating.has(kind))return html;
    if(flight.includes(kind))return airMarkup(kind,html);
    if(kind==='lock')return lockMarkup(html);
    return html.replace('<section class="','<section data-course-model="'+kind+'" class="course-model ')
      .replace('</header>','</header><p class="course-instruction" data-course-only>'+titles[kind]+'</p>'+window.HouseView.markup());
  }
  function read(pane){
    const lock=pane.dataset.courseModel==='lock';
    const step=pane.querySelector('[data-course-step][aria-pressed=true],[data-choice][aria-pressed=true],[data-water-step][aria-pressed=true]');
    const index=Number(step?.dataset.courseStep??step?.dataset.choice??step?.dataset.waterStep??0);
    const values={stage:index,layer:index};
    if(lock){
      values.position=Number(pane.querySelector('[data-course-progress]').value);
      values.direction=Number(pane.querySelector('input[name=lock-direction]:checked').value);
    }
    for(const input of pane.querySelectorAll('[data-course-switch],[data-range]')){
      if(input.dataset.courseSwitch)values[input.dataset.courseSwitch]=input.checked;
      else values[input.dataset.range]=Number(input.value);
    }
    return values;
  }
  function lockInfo(values){
    const s=window.CourseLock.state(values);
    return [
      ['Obě vrata jsou zavřená','Loď čeká před vstupem. Ukázková červená se zelenou znamená přípravu k otevření. Vjezd ukáže samostatná zelená až po otevření vstupních vrat.'],
      ['Loď vplouvá po srovnané hladině','Vstupní vrata jsou otevřená, komora má stejnou hladinu jako příjezdová strana. Loď přejede dovnitř a obsluha pak vrata zavře.'],
      ['Vstup se za lodí uzavírá','Loď stojí v komoře. Výstupní vrata jsou zavřená. Změna hladiny začne až po zavření vstupních vrat.'],
      [values.direction?'Voda odtéká, loď klesá':'Voda přitéká, loď stoupá',values.direction?
        'Obě vrata drží vodu v oddělených úsecích. Vypouštěcím kanálem teče voda samospádem z komory do dolní zdrže. Loď klesá s hladinou.':
        'Obě vrata zůstávají zavřená. Plnicím kanálem teče voda samospádem z horní zdrže do komory. Loď stoupá s hladinou.'],
      ['Hladiny jsou srovnané','Na obou stranách výstupních vrat je stejná výška vody. Výstupní vrata se otevírají. Loď čeká na signál k vyplutí.'],
      ['Loď může vyplout','Výstupní vrata jsou otevřená. Loď vyplouvá na příslušný signál nebo podle pokynů obsluhy.'],
    ][s.stage];
  }
  function refresh(pane){
    const kind=pane.dataset.courseModel;
    const values=read(pane);
    if(flight.includes(kind)||kind==='lock'){
      const info=kind==='lock'?lockInfo(values):(kind==='airspace'?airInfo:routeInfo)[values.stage];
      const result=pane.querySelector('[data-course-only] .atlas-explain');
      if(result.querySelector('strong').textContent!==info[0]){
        result.querySelector('strong').textContent=info[0];
        result.querySelector('p').textContent=info[1];
      }
      if(kind==='lock'){
        const stage=window.CourseLock.state(values).stage;
        for(const control of pane.querySelectorAll('[data-course-step]')){
          control.setAttribute('aria-pressed',String(Number(control.dataset.courseStep)===stage));
        }
        pane.querySelector('[data-course-progress]').setAttribute('aria-valuetext',window.CourseLock.titles[stage]);
      }
    }
    window.HouseView.update(pane,values);
  }
  document.addEventListener('click',event=>{
    const button=event.target.closest('[data-course-step],[data-choice],[data-water-step]');
    const pane=button?.closest('[data-course-model]');
    if(!pane||button.closest('[data-course-fallback]'))return;
    if(button.hasAttribute('data-course-step')){
      if(pane.dataset.courseModel==='lock'){
        pane.querySelector('[data-course-progress]').value=window.CourseLock.marks[Number(button.dataset.courseStep)];
      }else{
        for(const control of pane.querySelectorAll('[data-course-step]'))control.setAttribute('aria-pressed',String(control===button));
      }
    }
    refresh(pane);
  });
  document.addEventListener('input',event=>{
    if(!event.target.matches('[data-course-switch],[data-course-progress],[name=lock-direction],[data-range]'))return;
    const pane=event.target.closest('[data-course-model]');
    if(!pane)return;
    if(event.target.name==='lock-direction')pane.querySelector('[data-course-progress]').value=0;
    refresh(pane);
  });
  function build(kind,values){
    if(flight.includes(kind))return window.CourseFlight.build(kind,values);
    if(kind==='lock')return window.CourseLock.build(values);
    return window.CourseLessons.build(kind,values);
  }
  return {enhance,read,build};
})();
