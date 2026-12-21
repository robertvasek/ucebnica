'use strict';

window.HouseVisuals = (() => {
  const cobalt = '#153b80', deep = '#142746', violet = '#7458aa', clay = '#c36324';
  const blue = '#1872aa', teal = '#007b6e', red = '#b3333d', paper = '#f6f7ee';
  const ns = '#knihy/dum-v-rezu/';
  const S = window.HouseScenes;
  const I = window.HouseInteriors;
  const fmt = (n,decimals = 1) => n.toLocaleString('cs-CZ',{maximumFractionDigits:decimals});
  const rect = (x,y,w,h,fill,attr='') => '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+fill+'" '+attr+'/>';
  const path = (d,attr) => '<path d="'+d+'" '+attr+'/>';
  const text = (x,y,t,attr='') => '<text x="'+x+'" y="'+y+'" '+attr+'>'+t+'</text>';
  const circle = (x,y,r,fill,attr='') => '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+fill+'" '+attr+'/>';
  const border = color => 'stroke="'+color+'" stroke-width="2"';
  const line = (d,c = cobalt,width = 2,dash = '') => path(d,'fill="none" stroke="'+c+'" stroke-width="'+width+'" stroke-linecap="round" stroke-linejoin="round"'+(dash?' stroke-dasharray="'+dash+'"':''));
  function arrow(x,y,x2,y2,c = cobalt,dash = '') {
    const deg = Math.atan2(y2-y,x2-x)*180/Math.PI;
    return line('M'+x+' '+y+'L'+x2+' '+y2,c,2.7,dash)+
      path('M0 0l-10-5v10Z','fill="'+c+'" transform="translate('+x2+' '+y2+') rotate('+deg+')"');
  }
  function frame(title,contents,height = 360) {
    return '<svg class="house-diagram" viewBox="0 0 720 '+height+'" role="img" aria-label="'+title+'">' +
      '<defs><pattern id="house-grid" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M24 0H0V24" fill="none" stroke="#7186ab" stroke-opacity=".19"/></pattern>' +
      '<pattern id="house-earth" width="14" height="10" patternUnits="userSpaceOnUse"><path d="M0 8L14 3" fill="none" stroke="#8c735e" stroke-opacity=".39"/></pattern>' +
      '<pattern id="house-hatch" width="9" height="9" patternUnits="userSpaceOnUse"><path d="M-1 1L9 11M2-2l9 9" stroke="#223b65" stroke-opacity=".38"/></pattern>' +
      '<pattern id="house-ins" width="12" height="16" patternUnits="userSpaceOnUse"><path d="M1 0Q12 4 6 8T1 16" stroke="#ad6520" stroke-opacity=".62" fill="none"/></pattern></defs>' +
      rect(0,0,720,height,paper)+rect(0,0,720,height,'url(#house-grid)')+contents+'</svg>';
  }
  function hint(x,y,label,c = cobalt) {
    return circle(x,y,13,'#fffdf4',border(c))+text(x,y+5,label,'text-anchor="middle" class="house-marker" style="fill:'+c+'"');
  }
  function info(title,body,more='') { return {title,body,more}; }
  function legend(...entries) {
    return '<ul class="house-legend">'+entries.map(([color,label]) =>
      '<li><span style="--house-dot:'+color+'"></span>'+label+'</li>').join('')+'</ul>';
  }
  const specs = {};
  const pick = (label,values) => ({label,values,type:'pick',initial:0});
  const select = (label,values) => ({label,values,type:'select',initial:0});
  const sequence = (label,values) => ({...select(label,values),type:'sequence'});
  const range = (label,min,max,step,initial,unit) => ({label,min,max,step,initial,unit,type:'range'});
  const toggle = (label,initial = 0) => ({label,initial,type:'toggle'});
  function selectValue(control,value) {
    return control.type==='range' ? fmt(value,control.step<.1?2:1)+' '+control.unit : control.values?.[value] || '';
  }
  const highlight = toggle('Prosvítit zakryté rozvody',1);
  function controlsMarkup(controls,values) {
    return '<div class="house-controls">'+Object.entries(controls).map(([name,c]) => {
      const current=values[name];
      if(c.type==='pick') return '<fieldset class="house-choices" data-house-group="'+name+'"'+(c.visible&&!c.visible(values)?' hidden':'')+'><legend>'+c.label+'</legend><div>'+
        c.values.map((label,i)=>'<button type="button" class="button" data-house-pick="'+name+'" data-option="'+i+'" aria-pressed="'+(i===current)+'">'+label+'</button>').join('')+'</div></fieldset>';
      if(c.type==='select'||c.type==='sequence'){
        const phases=c.type==='sequence';
        return '<label class="house-select'+(phases?' house-sequence':'')+'"><span>'+c.label+'</span><select data-house-input="'+name+'">'+
          c.values.map((label,i)=>'<option value="'+i+'"'+(i===current?' selected':'')+'>'+(phases?(i+1)+' / '+c.values.length+' · ':'')+label+'</option>').join('')+'</select></label>'+
          (phases?'<label class="house-phase-track"><span class="sr-only">Posun mezi etapami stavby</span><input type="range" min="0" max="'+(c.values.length-1)+
            '" step="1" value="'+current+'" data-house-scrub="'+name+'" aria-valuetext="'+c.values[current]+'"></label>':'');
      }
      if(c.type==='toggle') return '<label class="house-toggle" data-house-group="'+name+'"'+(c.visible&&!c.visible(values)?' hidden':'')+'><input data-house-input="'+name+'" type="checkbox"'+(current?' checked':'')+'><span>'+c.label+'</span></label>';
      return '<label class="house-range"><span>'+c.label+' <output data-house-value="'+name+'">'+selectValue(c,current)+'</output></span>' +
        '<input type="range" min="'+c.min+'" max="'+c.max+'" step="'+c.step+'" value="'+current+'" data-house-input="'+name+'"></label>';
    }).join('')+'</div>';
  }
  function feedback(result) {
    return '<strong>'+result.title+'</strong><p>'+result.body+'</p>'+(result.more || '');
  }
  function register(id,title,intro,controls,render,config={}) {
    specs[id]={controls,render};
    return (lesson) => {
      const values=Object.fromEntries(Object.entries(controls).map(([key,control])=>[key,lesson?.visualState?.[key]??control.initial]));
      const result=render(values);
      return '<section class="atlas-lab house-lab'+(config.className?' '+config.className:'')+'" data-house-model="'+id+'">' +
        '<header><h2>'+title+'</h2><p>'+intro+'</p></header>'+controlsMarkup(controls,values)+
        (window.HouseView?.markup()||'')+'<div class="house-board" data-house-board>'+result.graphic+'</div>'+
        '<div class="house-result" data-house-result aria-live="polite">'+feedback(result)+'</div></section>';
    };
  }
  const shown = (value,n) => value>=n;
  function houseOutline(level = 6,animated = false) {
    const earth = path('M0 280L154 275H568L630 283L720 286V360H0Z','fill="#d7c0a3"') +
      path('M0 280L154 275H568L630 283L720 286V360H0Z','fill="url(#house-earth)"') +
      line('M0 280L154 275H568L630 283L720 286','#7a644c',2);
    const footing = [160,343,548].map(x =>
      rect(x-17,302,42,18,'#b2b8ba',border(cobalt))+rect(x-9,270,24,32,'#d7dcda',border(cobalt))+
      rect(x-17,302,42,18,'url(#house-hatch)')).join('');
    const slab = rect(148,264,427,14,'#5e7394',border(cobalt))+rect(154,278,415,12,'#e7bf81')+
      line('M149 261H572',violet,2,6);
    const rooms = rect(174,151,372,112,'#fff7dc')+path('M174 151L360 54L546 151V157H174Z','fill="#fff7dc"');
    const structure = path('M153 167V266H175V152M546 152V266H569V161','fill="#cbb9aa" stroke="'+cobalt+'" stroke-width="2"')+
      rect(175,168,370,15,'#a3afbf',border(cobalt))+rect(349,255,19,10,'#b0a89c',border(cobalt))+
      rect(349,183,18,79,'#cbb9aa',border(cobalt));
    const underRoof = line('M132 167L360 42L588 167',cobalt,10)+line('M154 168L360 57L565 168','#d6ae7c',10)+
      line('M194 142L360 53L524 142M294 119H425','#986a46',2.2);
    const enclosure = rect(151,192,25,30,'#a8cceb',border(cobalt))+rect(546,193,25,33,'#a8cceb',border(cobalt))+
      path('M153 160L360 51L569 160','fill="none" stroke="#d3a36a" stroke-width="9"')+
      line('M152 173V266H571V173',clay,6);
    const insides = line('M287 182H349V262M425 125V169',cobalt,2)+
      path('M207 260v-24h52v24m-47-19h42m202 19v-14h74v14m-66-14v-18h55v18','fill="#cfad88" stroke="'+deep+'" stroke-width="1.5"')+
      line('M375 259h63v-11h-9v-11h-9v-11h-9v-11h-9v-11h-9v-11h-9v-10',deep,1.8)+
      rect(232,119,42,25,'#d1ba98',border(cobalt))+rect(448,133,40,25,'#d9bfa0',border(cobalt))+
      rect(316,202,18,25,'#cee4df',border(teal));
    const s = [earth,footing,slab,rooms+structure,underRoof,enclosure,insides];
    return s.filter((_,n)=>shown(level,n)).map((item,n)=>n===level&&animated?'<g class="house-new-layer">'+item+'</g>':item).join('');
  }

  const systems = [
    {label:'Nosná konstrukce',hint:'Od krokví přes nosné stěny do základů',body:'Nakloněné trámy v horní části jsou krokve. Hnědé šipky sledují cestu zatížení přes podpory až do zeminy. Otoč si dům a vyber označený prvek.',color:cobalt,to:'co-drzi-dum',
      draw:()=>[175,358,550].map(x=>arrow(x,183,x,314,cobalt,'7 5')).join('')+arrow(269,104,181,160,cobalt)+arrow(451,106,541,159,cobalt)+hint(203,193,'1')+hint(389,279,'2')},
    {label:'Teplo',hint:'Najdi nepřerušenou tepelnou hranici',body:'Oranžová čára sleduje izolovaný objem kolem obytného podkroví, stěn a podlahy. Nejcitlivější jsou napojení a otvory.',color:clay,to:'tepelny-most',
      draw:()=>line('M147 164L360 48L574 164V274H147Z',clay,7)+arrow(531,230,632,230,clay)+arrow(279,93,255,46,clay)+hint(151,250,'1',clay)},
    {label:'Dešťová voda',hint:'Voda potřebuje odtok i u detailů',body:'Ze střechy se voda přes žlab a svod dostane k řešenému odtoku. Povrchová voda se má držet od domu podle návrhu terénu.',color:blue,to:'voda-pod-domem',
      draw:()=>arrow(424,72,590,158,blue)+line('M590 158H608V264L654 279',blue,4)+arrow(645,276,700,283,blue)+arrow(98,276,36,283,blue)+hint(609,212,'1',blue)},
    {label:'Vzduch',hint:'Čerstvý vzduch má naplánovanou trasu',body:'Projdi trasu postupně od venkovního sání až k výfuku.',color:teal,to:'vetrani',
      draw:()=>rect(314,191,42,31,'#eef6ee',border(teal))+arrow(93,201,313,201,teal,'7 5')+arrow(347,193,487,140,teal)+arrow(352,213,504,213,teal)+arrow(273,238,328,218,violet)+arrow(314,216,103,236,violet,'8 5')},
    {label:'Instalace',hint:'Kde rozvody v domě opravdu leží',body:'Vyber jednu soustavu a sleduj podlahu, stěnu nebo podhled, za kterými je schovaná.',color:violet,to:'elektrika-a-koordinace',
      draw:()=>line('M86 305H316V149H464M317 228H496M329 158V252H236V305H626',violet,4)+hint(318,196,'1',violet)+hint(236,279,'2',violet)},
  ];
  function airPlan(stage) {
    const active = index => index === stage || stage === 4;
    return frame('Pohled shora na přízemí. Jednotka v technické místnosti, přívod do obýváku a odvod z koupelny.',
      rect(104,62,471,221,'#fdf2d5',border(cobalt))+line('M350 62V168M350 203V282M421 62V184M421 184H575',cobalt,3)+
      rect(460,99,68,31,'#def0ef',border(teal))+text(469,121,'Jednotka')+
      text(128,99,'Obývák')+text(355,99,'Koupelna')+text(433,89,'Technická místnost')+text(163,260,'Chodba')+text(580,52,'Venku')+
      (active(0)?arrow(681,102,529,102,blue)+text(593,85,'Sání'):'')+
      (active(1)?line('M475 131V145H256V189',teal,3)+arrow(256,190,256,217,teal)+text(135,147,'Přívod v podhledu'):'')+
      (active(2)?arrow(258,222,368,211,clay,'6 4')+arrow(368,211,378,158,clay,'6 4')+text(196,246,'Volný průtok dveřmi'):'')+
      (active(3)?line('M378 154V136H462',red,3)+arrow(428,136,463,136,red)+arrow(536,123,679,124,violet)+text(595,149,'Výfuk'):''));
  }
  function serviceSection(circuit) {
    const color=[blue,violet,clay][circuit];
    const parts=['Studená voda v podlaze','Odpad pod deskou','Kabel v podhledu'];
    return frame('Řez s popisky soustavy '+S.installChoices[circuit]+'.',houseOutline()+
      (circuit===0 ? line('M484 224V256H310V219',color,4)+arrow(310,252,310,204,color) :
        circuit===1 ? line('M311 222H350V298L623 329',color,4)+arrow(507,317,616,329,color) :
          line('M475 220V178H275V235',color,4)+arrow(275,219,275,241,color))+
      text(105,circuit===2?160:325,parts[circuit],'class="house-label"')+
      text(329,223,circuit===0?'Umyvadlo':circuit===1?'Instalační šachta':'Zásuvka'));
  }
  function systemModel({system,airStep=0,install=0,reveal}) {
    const item=systems[system];
    const notes=system===3?S.airNotes[airStep]:system===4?S.installNotes[install]:[item.hint,item.body];
    const graphic=system===3?airPlan(airStep):system===4?serviceSection(install):
      frame('Modelový řez domem s vyznačenou vrstvou '+item.label+'.',
        houseOutline()+item.draw()+text(34,37,item.label,'class="house-label" style="fill:'+item.color+'"'));
    return {...info(notes[0],notes[1]+(reveal&&system>=3?' V prosvíceném modelu je vidět i trasa skrytá za konstrukcí.':''),'<a class="house-text-link" href="'+ns+item.to+'">Otevřít příslušnou lekci</a>'),graphic};
  }
  const systemControls={
    system:pick('Co chceš na řezu sledovat?',systems.map(s=>s.label)),
    airStep:{...pick('Sleduj vzduch krok za krokem',S.airChoices),visible:({system})=>system===3},
    install:{...pick('Který rozvod chceš odkrýt?',S.installChoices),visible:({system})=>system===4},
    reveal:{...highlight,visible:({system})=>system>=3},
  };
  const visuals = {
    explorer:register('explorer','Odkryj dům po vrstvách','Přepni systém a tažením si dům otoč. Čísla ukazují, kde hledat jednotlivé prvky.',systemControls,systemModel,{className:'house-explorer'}),
    systems:register('systems','Otoč si dům a odkryj konkrétní část','Vyber systém. Čísla přímo v řezu označují místa, která můžeš přiblížit popiskem pod modelem.',systemControls,systemModel),
    plans:register('plans','Půdorys a řez vedle sebe','V půdorysu sleduj modrou čáru A–A. Zapni průběh instalací, pokud chceš porovnat svislou trasu šachty.',
      {floor:pick('Podlaží',['Přízemí','Podkroví']),show:toggle('Zvýraznit instalační šachtu')},
      ({floor,show})=>{
        const plan = rect(38,83,283,213,'#fff9e8',border(cobalt))+rect(46,91,267,197,'none',border(cobalt))+
          line(floor?'M175 91V288M46 190H175M175 216H313':'M164 91V190M46 190H164M164 225H313',cobalt,4)+
          line('M45 224H314',blue,2,'10 5')+text(35,216,'A')+text(314,216,'A')+
          rect(190,205,20,20,show?'#e7c7ef':'#eee6dd',border(violet))+
          text(61,131,floor?'Ložnice':'Kuchyně')+text(57,266,floor?'Pokoj':'Obývací pokoj')+
          text(202,132,floor?'Ložnice':'Zázemí')+
          [...Array(5)].map((_,n)=>line('M242 '+(239+n*8)+'h46','#98745b',1.8)).join('');
        return {...info(floor?'Teď se díváš do podkroví':'Teď se díváš do přízemí',
          show?'Fialová šachta má v půdorysu stejnou polohu a ve svislém řezu prochází přes podlaží.':'Půdorys popisuje místnosti a přístup. Řez doplňuje výšky a průběh střechy.'),
          graphic:frame('Vedle sebe půdorys '+(floor?'podkroví':'přízemí')+' a řez A–A.',
            text(38,54,floor?'Půdorys podkroví':'Půdorys přízemí','class="house-label"')+
            text(397,54,'Svislý řez A–A','class="house-label"')+plan+
            '<g transform="translate(334 119) scale(.53)">'+houseOutline()+
            (show?line('M320 260V112',violet,8,'8 5'):'')+'</g>')};
      }),
    structure:register('structure','Sleduj přenos zatížení až do podloží','V modelu se střídají tři místa. Skutečné dimenze, síly a kotvení řeší statický návrh.',
      {load:pick('Co zrovna sleduješ?',['Střecha','Strop','Základy'])},
      ({load})=>{
        const from = [83,176,265][load];
        return {...info(['Krov předává síly do podpor','Strop předává síly podle směru uložení','Základ předává zatížení zemině'][load],
          ['Zatížení ze sněhu a konstrukce v modelu prochází krokvemi a nosnými stěnami.','Síly do podpor závisí na konstrukci stropu, směru jeho uložení a vlastním zatížení.','Přenos se rozkládá do podloží. Posuzuje se únosnost i to, jak se jednotlivé části budou deformovat.'][load]),
          graphic:frame('Cesta zatížení od '+['střechy','stropu','základů'][load]+'.',
            houseOutline()+[170,353,551].filter((_,n)=>load!==0||n!==1).map(x=>arrow(x,from+(load===0?74:0),x,325,clay,'7 5')).join('')+
            (load===0?arrow(275,106,173,159,clay)+arrow(444,106,547,159,clay):'')+
            text(28,38,['Střecha','Strop','Základ'][load],'class="house-label"'))};
      }),
    ground:register('ground','Kudy může radon z podloží projít','Ve schématu sleduj návaznost vrstvy pod podlahou a detailu prostupu.',
      {seal:toggle('Zobrazit spojitou ochranu v modelu')},
      ({seal})=>({...info(seal?'Vrstvu je potřeba propojit i v místě prostupu':'Netěsný prostup vytvoří cestu z podloží',
        seal?'Fialová linie ukazuje princip kontinuity. Skladbu a případná další opatření určí měření a návrh projektanta.':'Plyn se může dostat nad konstrukci nespojitostí okolo potrubí. Barva na obrázku neurčuje koncentraci radonu.'),
        graphic:frame('Řez deskou, zeminou a prostupem '+(seal?'se zvýrazněnou ochranou.':'bez znázornění těsnění.'),
          houseOutline(2)+rect(355,167,18,162,'#c8d6ed',border(cobalt))+
          (seal?line('M149 260H348Q358 237 373 260H570',violet,6):arrow(350,322,350,230,violet,'5 5')+arrow(382,325,382,237,violet,'5 5'))+
          text(381,189,'Prostup potrubí')+text(50,329,'Půdní vzduch')+text(160,239,'Podlaha a zemina'))})),
    foundation:register('foundation','Pásy a nosná deska v řezu','Rozdíl je v tom, co přebírá zatížení a kudy se přenese do zeminy. Kresby nemají stavební měřítko.',
      {kind:pick('Model založení',['Pásy a podlaha na terénu','Nosná základová deska'])},
      ({kind})=>({...info(kind?'Deska roznáší zatížení jako celek':'Pásy sledují nosné linie',
        kind?'Pod stěnami vznikají různé síly, které musí plošný prvek převést do podloží.':'Zatížení stěn jde do pásů. Modelovou podlahu na terénu zde neposuzujeme jako stejný nosný prvek.'),
        graphic:frame(kind?'Náčrt nosné desky pod celým půdorysem.':'Náčrt založení na pásech.',
          rect(0,249,720,111,'#d7c0a3')+rect(0,249,720,111,'url(#house-earth)')+
          (kind?rect(123,216,474,39,'#9dacbe',border(cobalt))+rect(123,216,474,39,'url(#house-hatch)'):
          rect(145,220,430,9,'#a4aebb',border(cobalt))+[160,349,540].map(x=>rect(x-17,229,50,45,'#a4aebb',border(cobalt))).join(''))+
          [160,349,540].map(x=>rect(x,111,18,106,'#d6bead',border(cobalt))+arrow(x+8,78,x+8,211,clay)).join('')+
          (kind?[170,259,350,441,532].map(x=>arrow(x,259,x,303,blue)).join(''):
            [167,357,549].map(x=>arrow(x,276,x,307,blue)).join(''))+
          text(29,37,'Podloží a konstrukce','class="house-label"'))})),
    rain:register('rain','Sleduj vodu při dešti','Přepnutím modelu uvidíš, jak se situace změní, když se u domu zadržuje povrchová voda.',
      {poor:toggle('Terén se svažuje k domu')},
      ({poor})=>({...info(poor?'Voda má tendenci zůstávat u soklu':'Konstrukce řeší různé cesty vody',
        poor?'V tomto modelu povrch vede vodu k domu. Potřeba a řešení konkrétního odvodnění záleží na pozemku a projektu.':'Voda ze střechy má řešený odtok. V okolí základů se samostatně řeší zemní vlhkost, případné vzlínání a tlaková voda.'),
        graphic:frame('Řez domem, střešní svod a povrchový odtok.',houseOutline()+
          arrow(467,99,591,163,blue)+line('M590 164H605V263',blue,4)+
          (poor?arrow(696,260,605,275,blue)+path('M556 275 Q620 289 657 274Z','fill="#71b5e1"'):
            arrow(606,265,695,286,blue))+arrow(122,337,122,297,violet,'5 5')+
          text(29,42,'Srážková voda','class="house-label"')+text(42,322,'Pohyb v podloží'))})),
    wall:register('wall','Odkryj čtyři vrstvy','Model jedné zděné skladby. Sleduj úlohu každé vrstvy od interiéru směrem ven.',
      {layer:pick('Vrstvy',['Vnitřní omítka','Dutinové zdivo','Izolační desky','Povrch fasády']),spread:toggle('Odtáhnout vrstvy od sebe',1)},
      ({layer,spread})=>{
        const labels=['Omítka','Zdivo','Izolace','Fasáda'], widths=[20,105,82,16];
        const positions=spread?[123,220,382,540]:[240,265,375,462];
        const colors=['#c2d0e7','#bc7964','#e7bc70','#86a7a5'];
        return {...info(labels[layer],[
          'Souvislé provedení a napojení mohou v této skladbě přispět ke vzduchotěsnosti.',
          'Zdivo je nosnou součástí tohoto příkladu. Na prvky a prostupy navazuje statické řešení.',
          'Izolace omezuje vedení tepla. Souvislost je důležitá u stropů, oken a soklu.',
          'Vnější povrch chrání příkladový fasádní systém před povětrností. Odvod vody řeší hlavně detaily.'
        ][layer]),graphic:frame('Výuková skladba stěny. Zvýrazněna je vrstva '+labels[layer]+'.',
          text(46,45,'Interiér')+text(583,45,'Exteriér')+arrow(77,61,622,61,cobalt,'6 6')+
          positions.map((x,i)=>{
            const w=widths[i],fill=colors[i],stroke=i===layer?'stroke="'+cobalt+'" stroke-width="4"':'stroke="#536886" stroke-width="1.5"';
            return rect(x,103,w,165,fill,stroke)+path('M'+x+' 103l26-29h'+w+'l-26 29Z','fill="'+fill+'" '+stroke)+
              path('M'+(x+w)+' 103l26-29v165l-26 29Z','fill="'+fill+'" '+stroke+' opacity=".65"')+
              (i===2?rect(x+3,107,w-6,156,'url(#house-ins)'):'')+hint(x+w/2,300,String(i+1),i===layer?clay:cobalt);
          }).join(''),330)};
      }),
    heat:register('heat','Laboratoř prostupu tepla','Změň plochu, U a teplotní rozdíl. Svislá měřítka ukazují, co se stane s jedním konstrukčním prvkem.',
      {area:range('Plocha',10,100,5,40,'m²'),u:range('Součinitel U',.1,1,.05,.25,'W/(m²·K)'),delta:range('Rozdíl teplot',5,35,1,20,'K')},
      ({area,u,delta})=>{
        const w=area*u*delta;
        const width=210*Math.sqrt(w/3500);
        return {...info(fmt(w,2)+' W prochází zvolenou plochou',
          fmt(area)+' m² × '+fmt(u,2)+' W/(m²·K) × '+fmt(delta)+' K. Při stejných podmínkách po dobu 5 hodin by prošlo '+fmt(w/200,3)+' kWh.'),
          graphic:frame('Tepelný tok '+fmt(w,2)+' wattů.',
            rect(94,94,531,117,'#f8ead2',border(clay))+rect(94,94,531,59,'#ead8ba')+
            rect(342,89,37,130,'#e6bb76',border(cobalt))+rect(346,92,29,123,'url(#house-ins)')+
            text(113,81,'Teplejší strana')+text(465,81,'Chladnější strana')+
            [128,152,180].map(y=>arrow(318,y,383+width,y,clay)).join('')+
            text(95,249,'Tok tepla v modelu')+rect(95,261,535,13,'#dcded7','rx="5"')+
            rect(95,261,535*w/3500,13,clay)+text(95,302,'0 W')+text(629,302,'3 500 W','text-anchor="end"'),326)};
      }),
    bridge:register('bridge','Stejný strop, jiná návaznost izolace','Srovnej přerušenou vrstvu a průběžnou vrstvu. Barvy označují jen princip, nikoli výsledek simulace teplot.',
      {detail:pick('Napojení stropu',['Izolace přerušená','Izolace navazuje'])},
      ({detail})=>({...info(detail?'Teplo musí projít i přes souvislou izolaci':'Hrana stropu má snazší cestu k venkovnímu povrchu',
        detail?'Návaznost snižuje přenos v tomto detailu. Skutečné povrchové teploty závisí na materiálech a rozměrech.':'Přerušené zateplení může zvětšit lokální tepelný tok a ochladit vnitřní povrch v okolí stropu.'),
        graphic:frame('Detail u obvodové stěny. '+(detail?'Izolace navazuje.':'Izolace má mezeru u stropu.'),
          rect(357,52,68,263,'#c38b74',border(cobalt))+rect(90,147,335,48,'#a8b7c8',border(cobalt))+
          rect(425,52,60,detail?263:94,'#e7bb72',border(clay))+(!detail?rect(425,195,60,120,'#e7bb72',border(clay)):'')+
          rect(430,56,50,detail?254:83,'url(#house-ins)')+
          [143,162,183].map((y,n)=>arrow(251+n*8,y,detail?441:551,y,clay,detail?'6 6':'')).join('')+
          text(93,119,'Vytápěný interiér')+text(510,88,'Exteriér')+text(98,222,'Strop')+text(451,337,'Izolace','text-anchor="middle"'))})),
    dew:register('dew','Okno a rosný bod','Nastav podmínky uvnitř a teplotu povrchu skla. Odhad rosného bodu používá Magnusovu aproximaci.',
      {room:range('Teplota vzduchu',15,27,1,21,'°C'),rh:range('Relativní vlhkost',30,85,1,60,'%'),glass:range('Teplota povrchu',3,25,.5,12,'°C')},
      ({room,rh,glass})=>{
        const gamma=Math.log(rh/100)+17.625*room/(243.04+room);
        const dew=243.04*gamma/(17.625-gamma);
        const margin=glass-dew;
        const wet=margin<=0, x=t=>119+(t+5)*14.4;
        return {...info(wet?'Povrch může rosit':'Povrch je nad rosným bodem',
          'Rosný bod '+fmt(dew)+' °C, povrch '+fmt(glass)+' °C. Rozdíl '+fmt(margin)+' K. Model posuzuje kondenzaci v tomto okamžiku.'),
          graphic:frame('Rosný bod '+fmt(dew)+' stupně a teplota povrchu '+fmt(glass)+' stupně.',
            rect(191,31,338,164,'#d7e5f4',border(cobalt))+line('M360 31V195M191 110H529',cobalt,4)+
            path('M198 179L336 46M364 181L502 50','stroke="#fff" stroke-width="8" opacity=".58"')+
            (wet?[208,239,271,309,392,433,467,501].map((d,i)=>path('M'+d+' '+(138+(i%3)*13)+'q-10 15-1 18q10-2 1-18','fill="#81b4d7" stroke="'+blue+'"')).join(''):'')+
            rect(119,255,x(dew)-119,12,'#8dc3e0')+line('M119 261H623',cobalt,2)+
            [0,5,10,15,20,25,30].map(t=>line('M'+x(t)+' 261v9',deep)+text(x(t),290,t+'°','text-anchor="middle"')).join('')+
            arrow(x(dew),218,x(dew),253,blue)+arrow(x(glass),309,x(glass),269,wet?red:teal)+
            text(25,232,'Rosný bod')+text(25,330,'Povrch skla')+
            text(580,232,fmt(dew)+' °C','text-anchor="end"')+text(580,330,fmt(glass)+' °C','text-anchor="end"'),350)};
      }),
    window:register('window','Okno je spoj dvou systémů','V řezu je interiér vlevo a déšť přichází zprava. Vyber jednu ze tří úloh spáry.',
      {detail:pick('Úloha spoje',['Vzduchotěsnost','Tepelná izolace','Ochrana proti dešti'])},
      ({detail})=>{
        const color=[violet,clay,blue][detail];
        return {...info(['Navazuje vnitřní vzduchotěsná rovina','Spára patří do tepelně izolované obálky','Venkovní detail musí odvádět srážky'][detail],
          ['Spoj rámu se stěnou musí navázat po obvodu, také pod rámem.','V místě mezi rámem a stěnou se řeší tepelný odpor a minimalizuje přerušení.','Vnější ochrana spáry a parapet vedou vodu zpátky ven, včetně konců a okapnice.'][detail]),
          graphic:frame('Dolní připojovací spára okna. '+['Vnitřní rovina.','Tepelná výplň spáry.','Sklon venkovního parapetu.'][detail],
            rect(213,215,276,95,'#c2856e',border(cobalt))+rect(443,214,44,96,'#e4b26e',border(clay))+
            rect(299,89,95,96,'#a5bacf',border(cobalt))+rect(319,56,49,76,'#e6f4f4',border(cobalt))+
            rect(297,185,101,28,'#efd5a2',border(cobalt))+
            path('M399 193L505 219v12l-107-28Z','fill="#889aa7" stroke="'+cobalt+'" stroke-width="2"')+
            (detail===0?line('M211 215H297V185',color,7):detail===1?rect(300,187,94,23,'#f7cf80',border(clay)):
              arrow(411,181,505,209,color)+arrow(508,215,539,248,color))+
            text(35,116,'Interiér')+text(530,115,'Exteriér')+text(400,55,'Rám a zasklení'))};
      }),
    sun:register('sun','Vysoké a nízké slunce u stejného okna','Výška paprsků je ilustrativní. Přepínej polohu a zkus zapnout venkovní stínění.',
      {time:pick('Slunce',['Východ ráno','Jih v poledne','Západ odpoledne']),shade:toggle('Spustit venkovní stínění')},
      ({time,shade})=>{
        const high=time===1;
        const end=shade&&!high?389:high?456:211;
        const endY=shade&&!high?164:high?108:245;
        return {...info(shade?'Žaluzie zachytí přímé paprsky před sklem':high?'Přesah v tomto modelu stíní vysoké slunce':'Nízké paprsky mohou projít pod přesahem',
          'Tvar přesahu, orientace, roční období a použitý systém mění skutečný účinek.'),
          graphic:frame('Paprsky dopadají '+(high?'shora ve strmém úhlu.':'z boku pod malým úhlem.'),
            path('M47 98H377V119H46Z M47 279H382v22H47Z','fill="#a3aebc" stroke="'+cobalt+'" stroke-width="2"')+
            rect(367,120,14,158,'#c0d9eb',border(cobalt))+rect(378,98,105,14,'#5d6e87')+
            (shade?Array.from({length:10},(_,i)=>line('M384 '+(134+i*13)+'l23 -7',cobalt,3)).join(''):'')+
            circle(high?523:650,high?42:99,25,'#ffc164',border(clay))+
            [0,1,2].map(n=>arrow(high?530+n*14:611+n*19,(high?69:118)+n*10,end+n*5,endY+(high?0:n*15),clay)).join('')+
            text(71,256,'Interiér')+text(480,275,'Exteriér')+text(393,93,'Přesah'),327)};
      }),
    airtight:register('airtight','Najdi přerušenou rovinu','Fialová čára sleduje hranici uvnitř domu. Změň model napojení u prostupu.',
      {gap:toggle('Simulovat netěsnost u prostupu',1)},
      ({gap})=>({...info(gap?'Spárou může proudit vzduch':'Navazující prvky tvoří souvislou hranici',
        gap?'Proudící vzduch přenese vodní páru do chladnější části skladby. Barva neudává rychlost ani množství.':'Model ukazuje spojitost. Skutečnou míru netěsnosti ověřuje tlaková zkouška, konkrétní místa pak doplňková diagnostika.'),
        graphic:frame(gap?'Vzduchotěsná rovina přerušená u prostupu.':'Vzduchotěsná rovina navazuje kolem celého domu.',
          houseOutline()+line(gap?'M562 234V165L360 60L161 165V266H562V252':'M562 266V165L360 60L161 165V266Z',violet,5,'8 5')+
          line('M518 243H606','#557992',8)+ (gap?arrow(498,231,624,231,red,'5 4'):circle(562,243,12,'none',border(teal)))+
          text(33,39,gap?'Otevřená cesta':'Spojitá čára','class="house-label"'))})),
    air:register('air','Od venkovní mřížky do pokoje a zpátky ven','Klikni na jeden krok. Barevné potrubí ukazuje trasu uvnitř domu. V kroku přestupu označují žluté šipky volné proudění mezi místnostmi.',
      {airStep:pick('Sleduj vzduch krok za krokem',S.airChoices),reveal:highlight},
      ({airStep})=>({...info(...S.airNotes[airStep],
        legend([blue,'Nasátí'],[teal,'Přívod'],[clay,'Přestup'],[red,'Odvod'],[violet,'Výfuk'])),graphic:airPlan(airStep)})),
    recovery:register('recovery','Jak teplý vzduch opouští výměník','Jednoduchý model stejného průtoku na obou stranách bez ztrát potrubím, námrazy nebo bypassu.',
      {outside:range('Venkovní vzduch',-15,15,1,0,'°C'),inside:range('Vnitřní odvod',16,26,1,21,'°C'),eta:range('Teplotní účinnost',50,95,1,80,'%')},
      ({outside,inside,eta})=>{
        const heat=(inside-outside)*eta/100;
        return {...info('Do místnosti přichází přibližně '+fmt(outside+heat)+' °C',
          fmt(outside)+' °C + '+fmt(eta/100,2)+' × ('+fmt(inside)+' − '+fmt(outside)+') K. Vliv ventilátorů, námrazy a vlhkosti zde nepočítáme.'),
          graphic:frame('Výměník přihřívá přívod na '+fmt(outside+heat)+' stupně.',
            rect(277,71,166,194,'#e5e9d8',border(cobalt))+rect(303,96,114,142,'url(#house-hatch)',border(cobalt))+
            arrow(60,125,651,125,teal)+arrow(651,208,60,208,violet)+
            arrow(336,196,336,139,clay,'4 4')+arrow(376,196,376,139,clay,'4 4')+
            text(61,97,'Venku '+fmt(outside)+' °C')+text(477,97,'Přívod '+fmt(outside+heat)+' °C')+
            text(61,242,'Výfuk '+fmt(inside-heat)+' °C')+text(477,242,'Odvod '+fmt(inside)+' °C')+
            text(359,294,'Výměník','text-anchor="middle" class="house-label"'),320)};
      }),
    pump:register('pump','Kam se rozdělí dodaný tepelný výkon','V modelu druhý posuvník přímo zadává COP. Nejde o odhad provozu konkrétního výrobku.',
      {power:range('Elektrický příkon',.5,4,.5,2,'kW'),cop:range('Topný faktor',1.5,5,.1,3,'COP')},
      ({power,cop})=>{
        const total=power*cop;
        return {...info(fmt(total,2)+' kW tepla do vytápění',
          fmt(total-power,2)+' kW odebráno okolnímu zdroji a '+fmt(power,2)+' kW elektrického příkonu. Výsledek platí pro tento zvolený provozní bod.'),
          graphic:frame('Elektrický příkon '+fmt(power)+' kW a tepelný výkon '+fmt(total,2)+' kW.',
            rect(290,102,134,137,'#dce4ef',border(cobalt))+text(358,98,'Tepelné čerpadlo','text-anchor="middle"')+
            arrow(65,180,285,180,teal)+arrow(359,32,359,129,cobalt)+arrow(427,183,645,183,clay)+
            text(65,155,'Teplo z okolí')+text(64,209,fmt(total-power,2)+' kW','class="house-label"')+
            text(381,57,fmt(power,2)+' kW elektřiny')+
            text(488,155,'Teplo do domu')+text(530,215,fmt(total,2)+' kW','class="house-label"')+
            rect(70,278,580*power/total,14,cobalt)+rect(70+580*power/total,278,580*(total-power)/total,14,teal),325)};
      }),
    plumbing:register('plumbing','Přívod vody a návrat do kanalizace','Vyber okruh a sleduj, co se stane se směrem šipek.',
      {circuit:pick('Okruh',['Vodovod','Kanalizace','Sifon']),reveal:{...highlight,visible:({circuit})=>circuit!==2}},
      ({circuit})=>({...info(['Voda přichází pod tlakem','Odpad odtéká po navržené trase','Vodní uzávěra odděluje místnost od odpadu'][circuit],
        ['Uzávěr musí být přístupný. Rozvody a ochrany navrhne odborník podle skutečné tlakové a provozní situace.',
         'U samospádu je podstatný navržený sklon, větrání odpadu a místo pro čištění. Kresba nepopisuje montážní rozměry.',
         'V prohnuté části zůstává voda. Zápach může přijít při vyschnutí, netěsnosti nebo poruše větrání odpadu.'][circuit]),
        graphic:circuit===2 ? frame('Řez vodním uzávěrem v sifonu.',
          path('M201 71v101q0 94 98 94q96 0 96-85h101','fill="none" stroke="#9eafba" stroke-width="36"')+
          path('M201 178q0 88 98 88q96 0 96-85','fill="none" stroke="#83bdd9" stroke-width="24"')+
          arrow(201,82,201,146,blue)+arrow(499,181,579,181,cobalt)+text(69,54,'Od umyvadla')+
          text(430,157,'Do odpadu')+text(273,309,'Vodní uzávěra'),'331') :
          frame(circuit===0?'Trasa vodovodu ve výukovém řezu.':'Trasa kanalizace ve výukovém řezu.',
            houseOutline()+ (circuit===0 ?
              line('M46 305H320V150H457M320 221H478',blue,4)+arrow(66,305,251,305,blue)+arrow(321,153,447,150,blue) :
              line('M458 156H349V286L602 320M472 234H349',violet,4)+arrow(448,155,357,155,violet)+arrow(495,306,604,321,violet))+
            hint(321,224,'1',circuit? violet:blue)+text(27,39,circuit?'Odpadní voda':'Vodovod','class="house-label"'))})),
    coordination:register('coordination','Překryj trasy v podhledu','Zobraz profese současně. Červeně se vyznačí vymyšlené místo, kde se potrubí a nosník kříží ve stejné výšce.',
      {beam:toggle('Nosník',1),duct:toggle('Vzduchotechnika',1),electric:toggle('Elektroinstalace'),reroute:toggle('Zobrazit alternativní trasu')},
      ({beam,duct,electric,reroute})=>{
        const conflict=beam&&duct&&!reroute;
        return {...info(conflict?'Kolize v jedné výšce':'Model není v tomto místě v kolizi',
          conflict?'Profese musí změnit trasu nebo ověřit navržený detail. Do nosníku se nezasahuje bez statického posouzení.':'Alternativní koridor je pouze výukový návrh. V reálném projektu zkontroluj také svislé výšky, přístup a okolní konstrukce.'),
          graphic:frame(conflict?'Kruhem je označena kolize vzduchotechniky s nosníkem.':'Schéma rozvodů bez zvýrazněné kolize.',
            rect(74,49,571,253,'#fff9e7',border(cobalt))+rect(133,94,452,163,'none','stroke="#9eabc0" stroke-dasharray="6 6"')+
            (beam?rect(123,158,472,32,'#a4aeb9',border(cobalt))+text(503,151,'Nosník'):'')+
            (duct?line(reroute?'M211 270H110V84H393':'M318 272V83H475',teal,12)+text(390,73,'Vzduchotechnika'):'')+
            (electric?line('M127 236H557V109',violet,4,'7 5')+text(416,226,'Elektro'):'')+
            (conflict?circle(318,174,31,'#df777044','stroke="'+red+'" stroke-width="3"')+hint(350,134,'!',red):''),326)};
      }),
    build:register('build','Jak dům roste','Vyber etapu nebo posouvej jezdec. V řezu sleduj, co přibylo. Čísla tě dovedou ke konkrétním materiálům a spojům.',
      {step:sequence('Etapa stavby',window.HOUSE_BOOK.stages.map(stage=>stage.name)),
        cut:{...toggle('Odkrýt řez domu',1),visible:({step})=>step>=1},
        reveal:{...toggle('Prosvítit skryté rozvody'),visible:({step})=>step>=4}},
      ({step})=>{
        const stage=window.HOUSE_BOOK.stages[step];
        const gate='<div class="house-stage-check"><strong>Co ověřit v této etapě</strong><p>'+stage.gate+
          '</p></div><a class="house-text-link" href="'+ns+stage.lesson+'">Přejít k této etapě v knize</a>';
        const early=[
          line('M80 270L108 212H597L650 270',cobalt,2,'8 5')+text(246,199,'Staveniště a obrys domu'),
          [175,352,551].map(x=>path('M'+(x-12)+' 277v44h24v-44','fill="#f6f7ee" stroke="#70593d" stroke-width="2"')).join('')+text(262,242,'Rýhy pod nosnými prvky'),
          text(258,236,'Pásy pod nosnými stěnami'),
          line('M73 312H287V249H326',clay,5)+hint(287,272,'P',clay)+text(264,224,'Vývody a chráničky'),
          line('M150 258H571',cobalt,4,'6 4')+text(251,228,'Výztuž před betonáží'),
          text(281,239,'Deska na terénu'),
          line('M149 260H571',violet,5)+text(225,229,'Souvislá izolační rovina'),
          text(254,223,'První řady zdiva'),
        ][step] || '';
        return {...info(stage.name,stage.work,gate),
          graphic:frame('Modelová stavba, etapa '+(step+1)+'. '+stage.name+'.',
            houseOutline(stage.shape)+early+text(40,40,stage.name,'class="house-label"')+
            rect(43,337,634,6,'#d4d8dc')+rect(43,337,634*(step+1)/window.HOUSE_BOOK.stages.length,6,cobalt))};
      },{className:'house-construction'}),
    room:register('room','Porovnej uspořádání stejné místnosti','Přepni mezi dvěma návrhy. Zvýrazni obvyklý průchod a zkus si pohled shora i zepředu.',
      {room:select('Místnost',I.rooms),layout:pick('Uspořádání',I.layouts),light:pick('Světlo',['Denní','Večerní']),paths:toggle('Vyznačit průchod',1)},
      ({room,layout,light,paths})=>{
        const [title,body]=I.tips[room][layout];
        const scale=53;
        const toX=x=>360+x*scale,toY=z=>174+z*scale;
        const boxes=[
          [[-1.18,layout?-.86:1.04,2.48,.88,'#789580'],[-.25,layout?-.04:-.08,1.12,.62,'#bc9466'],[2.52,-2.06,1.46,.60,'#b88e64']],
          [[.03,-2.13,5.31,.72,'#b89166'],[.83,layout?-.25:1.15,1.72,.83,'#b88e64'],[.10,-1.42,.62,layout?.08:1.03,'#889994']],
          [[layout?1.01:2.40,-.62,1.72,2.03,'#c7ab8f'],[-1.82,-1.69,1.41,.68,'#b88e64'],[2.95,1.26,.95,1.12,'#ba986f']],
        ][room];
        const route=I.paths[room][layout];
        const map=rect(167,41,386,265,light?'#e7d8bd':'#f3e8cc','stroke="#645e4e" stroke-width="3"')+
          line(room===1?'M287 41H408':'M211 41H343','#537d8e',7)+
          boxes.map(([x,z,w,d,color])=>rect(toX(x-w/2),toY(z-d/2),w*scale,d*scale,color,'stroke="#655b4b" stroke-width="1.6" rx="3"')).join('')+
          (paths?line('M'+route.map(([x,z])=>toX(x)+' '+toY(z)).join('L'),layout?teal:clay,4,'7 5'):'')+
          text(20,25,I.rooms[room],'class="house-label"');
        return {...info(title,body,light?'<p>Večer zkoušej světlo přímo z místa, kde čteš, pracuješ nebo vaříš.</p>':''),
          graphic:frame('Půdorys. '+I.rooms[room]+'. '+title+'.',map,326)};
      },{className:'house-interior'}),
    floorheat:register('floorheat','Topné trubky pod potěrem','Postupně přidej potěr a nášlapnou vrstvu. Prosvícením si zobraz okruhy podle skutečné trasy ve výukovém modelu.',
      {layer:pick('Skladba podlahy',['Trubky','S potěrem','S krytinou']),reveal:toggle('Prosvítit trubky')},
      ({layer})=>({...info(['Okruhy jsou přístupné','Potěr obklopil potrubí','Krytina uzavírá skladbu'][layer],
        ['Před zalitím vidíš potrubí a připojení rozdělovače. Teď se provádí předepsaná zkouška.',
         'Okrajový pás odděluje potěr od stěn. Potrubí zůstává uzavřené uvnitř potěru.',
         'Před pokládkou se ověřuje stav potěru a vhodnost krytiny pro podlahové vytápění.'][layer]),
        graphic:frame('Řez podlahou s topnou trubkou.',rect(105,241,506,46,'#9b9f9e')+rect(105,199,506,42,'#e1ba76')+
          (layer?rect(105,143,506,56,'#acb0ac'):'')+(layer===2?rect(105,125,506,18,'#b38a64'):'')+
          [160,247,334,421,508].map(x=>circle(x,184,9,'#b9583e')).join('')+
          text(112,223,'Tepelná izolace')+text(424,274,'Podklad')+(layer?text(110,161,'Potěr'):'')+
          text(114,84,'Topná trubka uvnitř skladby','class="house-label"'))})),
    bathroom:register('bathroom','Sprcha pod obkladem','Vyber vrstvu. Sleduj kout u stěny a spoj kolem odtoku.',
      {layer:pick('Odkrytá vrstva',['Podklad a odtok','Hydroizolace','Dlažba a obklad'])},
      ({layer})=>({...info(['Sprchová podlaha spáduje k odtoku','Souvislá izolace prochází přes kout','Dokončený povrch izolaci zakryl'][layer],
        ['Začni kontrolou soudržnosti podkladu a výšky žlabu.',
         'Páska v koutě a systémový detail u žlabu uzavírají izolační rovinu.',
         'Dlažba vodu směruje k odtoku. Vodotěsné napojení je pod povrchem.'][layer]),
        graphic:frame('Schéma podlahy, koutu a odtoku.',
          rect(122,76,45,204,'#bdaba0')+path('M166 216L476 247H600V280H166Z','fill="#c2afa3"')+
          (layer?line('M170 100V211L474 242H539',teal,7):'')+
          (layer===2?line('M179 105V207L467 235',cobalt,5):'')+rect(473,235,65,21,'#606b68')+
          text(203,109,layer?'Těsnění v koutě':'Připravený podklad')+text(522,199,'Žlab')+
          arrow(517,207,505,232,cobalt))})),
    workshop:register('workshop','Dřevěná dílna ve třech krocích','Otoč si malou nevytápěnou stavbu a prohlédni si, kde se základ potkává s dřevěným rámem.',
      {layer:pick('Vrstva stavby',['Patky a rošt','Otevřený rám','Podlaha a plášť'])},
      ({layer})=>({...info(['Začni návrhem založení a kotvení','Otevřený rám zpřístupňuje spoje','Plášť chrání konstrukci před vodou'][layer],
        ['Betonové patky nesou rošt. Ocelová spojka drží dřevo nad mokrým místem.',
         'Šikmý prvek v modelu ztužuje rám. U jiného řešení mohou funkci převzít navržené konstrukční desky.',
         'Střešní plášť odvádí déšť, obklad musí umožnit odvodnění a vysychání podle zvoleného detailu.'][layer]),
        graphic:frame('Schematický řez nevytápěnou dřevěnou dílnou.',
          rect(90,265,540,54,'#ccb392')+[177,353,532].map(x=>rect(x-18,258,36,39,'#9b9f9e')).join('')+rect(153,244,400,16,'#977059')+
          (layer?line('M179 243V112L532 85V245M180 243L532 90M352 101V245','#a88057',8):'')+
          (layer===2?line('M145 104L560 71','#516168',13):'')+text(112,53,['Patky a rošt','Ztužený rám','Vrstva střechy a obkladu'][layer],'class="house-label"'))})),
    schedule:register('schedule','Najdi větev, která rozhoduje o termínu','Hrubá stavba a dodání oken začínají souběžně. Montáž může začít až po dokončení obou. Časy jsou smyšlené.',
      {shell:range('Hrubá stavba',10,40,1,24,'dnů'),windows:range('Dodání oken',8,50,1,19,'dnů'),service:range('Rozvody po montáži',5,24,1,12,'dnů')},
      ({shell,windows,service})=>{
        const start=Math.max(shell,windows), finish=start+4+service+8;
        const x=d=>191+d*5.25;
        const tasks=[['Hrubá stavba',0,shell,shell>=windows],['Dodání oken',0,windows,windows>=shell],
          ['Montáž',start,4,true],['Rozvody',start+4,service,true],['Dokončení',start+4+service,8,true]];
        return {...info('Dokončení v modelu: den '+finish,
          shell===windows?'Obě větve jsou stejně dlouhé a v tomto modelu nemají rezervu.':
          (shell>windows?'Hrubá stavba je kritická. Dodání oken má rezervu ':'Dodání oken je kritické. Hrubá stavba má rezervu ')+
          fmt(Math.abs(shell-windows))+' dní.',
          legend([clay,'Bez časové rezervy'],[blue,'S časovou rezervou'])),
          graphic:frame('Síťový harmonogram. Stavba v modelu končí '+finish+'. den.',
            [0,20,40,60,80].map(d=>line('M'+x(d)+' 36V279','#a0acc0',1)+text(x(d),307,d+' d','text-anchor="middle"')).join('')+
            tasks.map(([label,begin,duration,critical],i)=>{
              const y=49+i*46;
              return text(29,y+17,label)+rect(x(begin),y,5.25*duration,22,critical?clay:blue,'rx="3"')+
                text(x(begin)+5.25*duration+6,y+17,String(begin+duration));
            }).join(''),329)};
      }),
  };
  function read(pane) {
    const spec = specs[pane.dataset.houseModel];
    return Object.fromEntries(Object.entries(spec.controls).map(([name,control]) => {
      if(control.type==='pick') {
        return [name,Number(pane.querySelector('[data-house-pick="'+name+'"][aria-pressed="true"]').dataset.option)];
      }
      const input=pane.querySelector('[data-house-input="'+name+'"]');
      const value=control.type==='toggle'?Number(input.checked):Number(input.value);
      const output=pane.querySelector('[data-house-value="'+name+'"]');
      if(output) output.value=selectValue(control,value);
      return [name,value];
    }));
  }
  function update(pane) {
    const spec = specs[pane.dataset.houseModel];
    const values = read(pane);
    for(const [name,control] of Object.entries(spec.controls)){
      if(control.visible)pane.querySelector('[data-house-group="'+name+'"]').hidden=!control.visible(values);
    }
    const scrub=pane.querySelector('[data-house-scrub]');
    if(scrub){
      const name=scrub.dataset.houseScrub;
      scrub.value=values[name];
      scrub.setAttribute('aria-valuetext',spec.controls[name].values[values[name]]);
    }
    const result=spec.render(values);
    pane.querySelector('[data-house-board]').innerHTML=result.graphic;
    pane.querySelector('[data-house-result]').innerHTML=feedback(result);
    window.HouseView?.update(pane,values);
  }
  document.addEventListener('click',event=>{
    const button=event.target.closest('[data-house-pick]');
    if(!button) return;
    const pane=button.closest('[data-house-model]');
    pane.querySelectorAll('[data-house-pick="'+button.dataset.housePick+'"]').forEach(option=>{
      option.setAttribute('aria-pressed',String(option===button));
    });
    update(pane);
  });
  document.addEventListener('input',event=>{
    const control=event.target;
    if(!control.matches('[data-house-input],[data-house-scrub]'))return;
    const pane=control.closest('[data-house-model]');
    if(control.dataset.houseScrub){
      pane.querySelector('[data-house-input="'+control.dataset.houseScrub+'"]').value=control.value;
    }
    update(pane);
  });
  return {render:(id,lesson)=>visuals[id](lesson),read};
})();
