'use strict';

window.HouseScenes = (() => {
  const T=window.HouseThree;
  const M=window.HouseModel;
  const C=M.palette;
  const wide={target:[0,1.96,0],eye:[11,8.4,15],width:14.5};
  const close={target:[0,1.45,0],eye:[6,5.1,10],width:8.1};
  const inside={target:[.32,1.80,-.05],eye:[10.4,6.1,14.4],width:14.3};
  const airChoices=['1 Nasát vzduch venku','2 Rozvést do pokojů','3 Projít ke koupelně','4 Odsát a vyfouknout','Všechny cesty'];
  const airNotes=[
    ['1. Venkovní vzduch vstoupí do jednotky','Na pravé venkovní stěně je modré sání. Potrubí za stěnou vede k větrací jednotce v technické místnosti. Pohybující se šipky ukazují směr dovnitř.'],
    ['2. Jednotka pošle vzduch do obytných místností','Tyrkysové potrubí běží nad podhledem. Jeho výústky jsou ve stropě obýváku a nahoře v ložnici. Krátké šipky z výústek pokračují dolů do pokoje.'],
    ['3. Vzduch projde z obýváku ke koupelně','Žluté šipky ukazují proudění volným vzduchem. Vzduch prochází přes chodbu a mezeru pod dveřmi nebo navrženou mřížku. Tato část trasy nemá potrubí.'],
    ['4. Z koupelny putuje vzduch ven','Růžová výústka odsává u stropu koupelny. Potrubí vede zpět k jednotce. Fialová větev pokračuje přes jiný otvor ven.'],
    ['Celý oběh od nasátí po výfuk','Modrá přivádí venkovní vzduch do jednotky. Tyrkysová vede do pokojů. Žlutá ukazuje přestup místnostmi. Růžová a fialová vedou z koupelny přes jednotku ven.'],
  ];
  const installChoices=['Vodovod','Kanalizace','Elektroinstalace'];
  const installNotes=[
    ['Vodovod: pod podlahou, šachtou a v příčce','Modrá ukazuje studenou a červená teplou vodu. Sleduj trasu od technické místnosti pod podlahou k příčce a svislými vývody až k baterii umyvadla.'],
    ['Kanalizace: od sifonu dolů do odpadu','Trasa začíná u odpadu umyvadla. Prochází uvnitř instalační příčky, navazuje v šachtě a pokračuje spádovaným potrubím pod deskou z domu.'],
    ['Elektroinstalace: od rozvaděče v konstrukci','Jantarová značí chráničku s kabely. Vzadu je rozvaděč, část trasy stoupá šachtou k podhledu a svislá část vede v příčce k zásuvce. Animace ukazuje trasu vedení.'],
  ];
  const unit=[3.03,1.57,-1.95];

  function outlet(k,p,color) {
    k.cylinder(p,.164,.060,'porcelain');
    k.cylinder([p[0],p[1]-.041,p[2]],.115,.025,color);
    for(let i=0;i<3;i++)k.box([p[0],p[1]-.057,p[2]+(i-1)*.056],[.16,.018,.012],'frame');
  }
  function exteriorGrille(k,p,color) {
    k.box(p,[.10,.33,.31],color);
    for(let i=0;i<4;i++) k.box([p[0]+.062,p[1]+(i-1.5)*.069,p[2]],[.015,.018,.24],'cloud');
  }
  function ventilationUnit(k,opacity=1) {
    k.box(unit,[.83,.56,.45],'cloud',opacity);
    k.box([3.03,1.57,-1.71],[.70,.47,.03],'metal',opacity);
    k.box([3.23,1.72,-1.69],[.105,.07,.02],'frame',opacity);
    for(const x of [2.77,3.22]) k.cylinder([x,1.90,-1.98],.11,.16,'metal');
    for(const x of [2.76,3.24]) k.cylinder([x,1.90,-1.80],.11,.16,'metal');
  }
  function shaft(k,{veryOpen=false}={}) {
    k.box([2.50,1.45,-1.57],[.11,2.88,.75],'plaster',veryOpen?.18:.32);
    k.box([2.86,1.45,-1.95],[.81,2.88,.115],'plaster',veryOpen?.18:.32);
    k.box([2.50,3.56,-1.58],[.11,1.37,.74],'plaster',.30);
  }
  function ventilation(k,stage,{tags=true,items=true,showAll=false,reveal=true}={}) {
    M.house(k,{side:.28,items,covered:false});
    shaft(k);
    ventilationUnit(k);
    const select=(index)=>stage===index||showAll;
    if(select(0)){
      exteriorGrille(k,[4.67,1.97,-1.96],C.intake);
      k.directed([[5.65,1.97,-1.96],[4.67,1.97,-1.96],[3.75,1.97,-1.96],[3.22,1.96,-1.98],[3.22,1.81,-1.98]],C.intake,{reveal});
      if(tags) k.label('Sání zvenku',[5.03,2.22,-1.96],C.intake,'Venkovní mřížka na pravé stěně.');
    }
    if(select(1)){
      const feed=[[2.77,1.87,-1.98],[2.77,2.49,-1.98],[2.01,2.49,-1.79],[-1.95,2.49,-1.68],[-2.65,2.49,-.40],[-2.65,2.49,.62]];
      k.directed(feed,C.fresh,{density:6,reveal});
      k.directed([[2.01,2.49,-1.79],[2.51,2.98,-1.76],[2.51,4.05,-1.76],[1.60,4.05,-1.52],[-1.70,4.05,-.86],[-2.11,4.0,.41]],C.fresh,{density:6,reveal});
      outlet(k,[-2.65,2.46,.62],C.fresh);outlet(k,[-2.11,4.0,.41],C.fresh);
      k.directed([[-2.65,2.38,.62],[-2.65,1.87,.62],[-2.72,1.36,.74]],C.fresh,{tube:false,density:2,radius:.05,reveal});
      k.directed([[-2.11,3.90,.41],[-2.11,3.29,.41]],C.fresh,{tube:false,density:2,radius:.05,reveal});
      if(tags){
        k.label('Přívod do obýváku',[-2.66,2.31,.65],C.fresh,'Stropní výústka v obytné místnosti.');
        k.label('Přívod do ložnice',[-2.17,4.05,.44],C.fresh,'Potrubí vede šachtou do horního podlaží.');
      }
    }
    if(select(2)){
      k.directed([[-2.73,1.56,1.22],[-2.21,.86,1.04],[-.64,.52,.73],[.68,.22,.52],[1.28,.15,-.52],[1.56,.86,-.87]],C.transfer,{tube:false,radius:.07,density:6,reveal});
      k.box([1.27,.048,-.59],[.64,.048,.22],'insulation');
      if(tags) k.label('Mezera pod dveřmi',[1.25,.78,-.46],C.transfer,'Volný průtok z chodby do koupelny.');
    }
    if(select(3)){
      outlet(k,[1.26,2.44,-1.20],C.used);
      k.directed([[1.26,1.66,-1.2],[1.26,2.44,-1.2],[2.75,2.48,-1.28],[2.77,2.46,-1.80],[2.77,1.87,-1.8]],C.used,{reveal});
      exteriorGrille(k,[4.67,2.14,-.96],C.outlet);
      k.directed([[3.23,1.87,-1.8],[3.23,2.14,-1.49],[3.83,2.14,-.96],[4.68,2.14,-.96],[5.60,2.14,-.96]],C.outlet,{reveal});
      if(tags){
        k.label('Odvod z koupelny',[1.21,2.42,-.97],C.used,'Odvodní výústka u stropu.');
        k.label('Výfuk ven',[4.88,2.52,-.96],C.outlet,'Odpadní vzduch odchází jiným potrubím.');
      }
    }
    if(tags) k.label('Větrací jednotka',[3.00,1.54,-1.48],C.frame,'Přiváděný a odváděný vzduch se vedou odděleně.');
  }
  function manifolds(k){
    k.box([3.42,1.19,-1.91],[.67,.88,.17],'concrete',.74);
    k.beam([3.17,1.29,-1.77],[3.67,1.29,-1.77],.08,.08,C.cold);
    k.beam([3.17,1.02,-1.77],[3.67,1.02,-1.77],.08,.08,C.hot);
    for(const x of [3.23,3.42,3.61]){
      k.sphere([x,1.29,-1.69],.053,'metal');
      k.sphere([x,1.02,-1.69],.053,'metal');
    }
  }
  function install(k,choice,{tags=true,upper=true,reveal=true}={}) {
    M.house(k,{side:.26,covered:false,upper});
    shaft(k,{veryOpen:true});
    // A sliced service wall and a trench frame the real volumes around the runs.
    k.box([1.66,.57,-1.64],[1.13,1.13,.14],'plaster',.30);
    k.box([2.66,.054,-1.46],[1.95,.016,.32],'#7493ab',.42);
    if(choice===0){
      manifolds(k);
      k.directed([[3.33,1.29,-1.75],[3.33,-.135,-1.75],[3.10,-.135,-1.38],[2.55,-.135,-1.38],
        [1.73,-.135,-1.51],[1.73,.69,-1.51],[1.78,1.03,-1.51]],C.cold,{radius:.054,density:5,reveal});
      k.directed([[3.52,1.03,-1.76],[3.53,-.147,-1.75],[3.18,-.147,-1.27],[2.58,-.147,-1.27],
        [1.92,-.147,-1.58],[1.93,.75,-1.58],[1.85,1.03,-1.57]],C.hot,{radius:.048,density:5,reveal});
      if(tags){
        k.label('Rozdělovač',[3.49,1.39,-1.59],C.cold,'V technické místnosti. Modrá je studená, červená teplá voda.');
        k.label('V podlaze',[2.57,-.135,-1.27],C.hot,'Potrubí vede instalační vrstvou pod povrchem podlahy.');
        k.label('Vývody k baterii',[1.73,1.08,-1.46],C.cold,'Z podlahy se potrubí zvedá v instalační příčce.');
      }
    } else if(choice===1) {
      k.directed([[1.62,1.005,-1.35],[1.62,.76,-1.35],[1.61,.64,-1.41],[1.61,.67,-1.56],[1.62,.75,-1.69],
        [2.48,.67,-1.70],[2.72,.59,-1.73],[2.73,-.27,-1.74],[4.56,-.39,-1.75],[5.28,-.45,-1.76]],C.drain,{radius:.087,density:7,reveal});
      if(upper) k.pipe([[2.73,.52,-1.73],[2.73,2.6,-1.73],[2.74,4.60,-1.73]],.084,'#876a63',.57);
      if(tags){
        k.label('Sifon',[1.59,.77,-1.35],C.drain,'Vodní uzávěra u odtoku umyvadla.');
        k.label('Svislá šachta',[2.73,.67,-1.67],C.drain,'Tady odpad klesá pod přízemí.');
        k.label('Odpad pod deskou',[4.72,-.16,-1.75],C.drain,'Vodorovná větev v modelu klesá směrem od domu.');
      }
    } else {
      k.box([3.23,1.60,-2.36],[.52,.62,.20],'cloud');
      k.box([3.23,1.60,-2.24],[.44,.50,.021],'metal');
      k.box([-.55,.53,-1.17],[.13,.13,.06],'cloud');
      k.directed([[3.23,1.76,-2.24],[3.23,2.54,-2.23],[2.90,2.54,-1.65],
        [-.53,2.53,-1.63],[-.54,2.44,-1.17],[-.55,.49,-1.17]],C.power,{radius:.043,density:5,reveal});
      k.box([-.52,1.43,-1.20],[.24,2.06,.22],'plaster',.33);
      if(tags){
        k.label('Rozvaděč',[3.27,1.67,-2.15],C.power,'V technické místnosti.');
        k.label('V podhledu',[1.11,2.47,-1.54],C.power,'Vodorovný koridor u stropu.');
        k.label('Zásuvka v příčce',[-.53,.53,-1.08],C.power,'Svislá větev vede uvnitř stěny.');
      }
    }
  }

  function loadHouse(k,focus=0) {
    M.house(k,{covered:false,items:false,side:.42,partition:false});
    for(const x of [-4.39,0,4.39]){
      const y=[3.91,2.72,.22][focus];
      k.box([x,1.33,-.70],[.23,2.67,.39],'structure',.84);
      k.directed([[x,y,-.68],[x,.18,-.68],[x,-.41,-.68]],C.structure,{tube:false,radius:.115,density:3});
    }
    if(focus===0)for(const sign of [-1,1]){
      k.beam([0,5.62,1.34],[sign*4.68,3.89,1.34],.20,.18,'darkWood');
      k.directed([[0,5.81,1.50],[sign*2.35,4.99,1.50],[sign*4.66,4.14,1.50]],C.structure,{tube:false,radius:.10,density:4});
    }
    const labelData=[
      [['Krokve a nosné uložení',[2.16,5.14,1.52]],['Nosná stěna',[4.54,2.28,-.58]],['Základový pás',[4.46,-.22,.93]]],
      [['Stropní konstrukce',[1.77,2.88,1.78]],['Uložení do podpory',[.07,2.46,-.59]],['Základový pás',[.13,-.29,1.95]]],
      [['Nosná stěna',[4.53,1.10,-.62]],['Základový pás',[4.40,-.21,1.75]],['Podloží',[2.95,-.47,3.18]]],
    ][focus];
    for(const [name,position] of labelData)k.label(name,position,C.structure);
  }
  function rainHouse(k,poor=false) {
    M.house(k,{side:.82,items:false});
    k.beam([4.90,3.81,-2.65],[4.90,3.81,2.17],.14,.12,'metal');
    k.pipe([[4.90,3.81,2.17],[4.90,3.56,2.17],[4.91,.02,2.17],[5.27,-.11,2.34]],.068,'metal');
    k.directed([[.24,5.61,-1.25],[2.50,4.78,-1.25],[4.80,3.95,-1.25],[4.94,3.91,2.10],[4.96,.07,2.18],[5.45,-.04,2.48]],C.water,{tube:false,radius:.08,density:8});
    k.directed(poor?[[5.67,-.23,3.10],[5.28,-.34,2.70],[4.64,-.42,2.28]] :
      [[4.97,-.38,1.75],[5.12,-.40,2.68],[5.52,-.47,3.48]],C.water,{tube:false,radius:.058,density:3});
    if(poor) k.sphere([5.0,-.441,2.0],.47,'#3289bd',[1.1,.05,1.6]);
    k.label('Krytina',[2.51,5.05,-1.48],C.water);
    k.label('Žlab a svod',[4.95,2.48,2.17],C.water);
    k.label(poor?'Voda u soklu':'Odtok podle návrhu',[5.25,-.28,3.30],C.water);
  }
  function heatHouse(k) {
    M.house(k,{covered:false,items:true});
    for(const [a,b] of [
      [[-4.55,.01,2.48],[-4.55,3.99,2.48]],[[-4.55,3.99,2.48],[0,5.64,2.48]],
      [[0,5.64,2.48],[4.55,3.99,2.48]],[[4.55,3.99,2.48],[4.55,.01,2.48]],
      [[4.55,.01,2.48],[-4.55,.01,2.48]], [[-4.54,.02,-2.43],[-4.54,.02,2.49]],
      [[4.54,.02,-2.43],[4.54,.02,2.49]],
    ])k.beam(a,b,.12,.12,C.amber);
    k.label('Střešní izolace',[1.55,5.20,2.76],C.amber);
    k.label('Zateplení stěny',[4.62,2.81,2.70],C.amber);
    k.label('Izolace podlahy',[.12,.11,2.75],C.amber);
  }

  function bricks(k,x,y,z,w,h,depth) {
    k.box([x,y,z],[w,h,depth*.96],'brick');
    const base=y-h/2, step=.29;
    for(let i=1;i<Math.floor(h/step)+1;i++){
      const seam=base+i*step;
      k.box([x,seam,z+depth*.482],[w,.021,.014],'ivory');
      k.box([x+w/2,seam,z],[.02,.022,depth],'ivory');
      const offset=i%2?.33:0;
      for(let j=offset+.47;j<w-.18;j+=.62){
        k.box([x-w/2+j,seam-step/2,z+depth*.484],[.018,step,.012],'ivory');
      }
    }
  }
  function wall(k,layer,spread) {
    const d=[.085,.64,.40,.053];
    const colors=['ivory','brick','insulation','plaster'];
    const titles=['Vnitřní omítka','Nosné dutinové zdivo','Tepelná izolace','Vnější omítkové souvrství'];
    const annotations=[
      'Tenká vnitřní vrstva; může navázat na vzduchotěsnou rovinu.',
      'Tvárnice a ložné spáry tvoří nosnou stěnu v tomto modelu.',
      'Vláknité desky na vnější straně zdiva omezují tok tepla.',
      'Povrch fasádního systému proti povětrnosti.',
    ];
    // Thicknesses are exaggerated enough to see the thin finishes at this scale.
    let z=spread?1.59:.59;
    for(let i=0;i<4;i++){
      const mid=z-d[i]/2;
      z-=d[i]+(spread?.48:.009);
      const opacity=spread || i===layer ? 1 : .22;
      const active=i===layer;
      const y=1.35+(active&&spread?.13:0),x=spread?(i-1.5)*.49:0;
      if(i===1 && opacity===1) bricks(k,x,y,mid,2.52,2.54,d[i]);
      else k.box([x,y,mid],[2.52,2.54,d[i]],colors[i],opacity);
      if(i===1 && opacity===1){
        // Recesses in the exposed top make the ceramic block legible as a material.
        for(let col=0;col<9;col++)for(let row=0;row<3;row++){
          const slot=k.box([x-1.04+col*.25,y+1.275,mid-.21+row*.19],[.128,.014,.083],'#633f2e');
          slot.rotation.y=.035;
        }
      }
      if(i===2 && opacity===1){
        for(const yLine of [y-.43,y+.42])
          k.box([x,yLine,mid+d[i]/2+.002],[2.51,.018,.009],'#a46d38');
        for(const pos of [-.42,.42]) k.box([x+pos,y,mid+d[i]/2+.003],[.012,2.53,.009],'#a46d38');
      }
      if(active) k.box([x,y-1.26,mid],[2.61,.062,d[i]+.044],'#277997');
      if(spread || active) k.label(titles[i],[x+.46,y+1.43,mid+.06],
        active ? '#175f83' : '#6a5343',annotations[i]);
    }
    k.box([0,-.013,-.27],[5.49,.20,4.73],'concrete');
    k.label('Uvnitř domu',[-1.95,.09,1.56],'#5b5549','Směr k interiéru.');
    k.label('Venku',[1.99,.09,-1.47],'#5b5549','Směr k exteriéru.');
  }
  function reveal(k,{type='window',detail=0,wet=false,shade=false,high=false}={}) {
    const w=2.58,h=1.88,y=1.64,z=0;
    for(const x of [-2.0,2.0]) bricks(k,x,1.71,0,1.3,3.35,.49);
    bricks(k,0,.25,0,2.70,.57,.49);
    bricks(k,0,3.035,0,2.69,.67,.49);
    const mat=type==='window'&&detail===1?'insulation':'wood';
    M.windowAt(k,0,y,z,w,h,0,mat);
    if(type==='window'){
      if(detail===0){
        for(const x of [-1.40,1.40])k.beam([x,.62,-.25],[x,2.63,-.25],.060,.073,C.violet);
        for(const a of [.62,2.63])k.beam([-1.40,a,-.25],[1.40,a,-.25],.060,.073,C.violet);
        k.label('Vzduchotěsný spoj',[1.38,1.73,-.27],C.violet,'Pohled na vnitřní okraj připojovací spáry.');
      }
      if(detail===1){
        for(const x of [-1.39,1.39])k.box([x,1.64,0],[.16,2.02,.255],'insulation');
        for(const a of [.63,2.65])k.box([0,a,0],[2.69,.10,.245],'insulation');
        k.label('Izolace spáry',[1.37,1.51,.20],C.amber,'Mezi rámem a zdivem v modelu.');
      }
      if(detail===2){
        const sill=k.box([0,.664,.26],[2.86,.075,.77],'metal');
        sill.rotation.x=.114;
        for(const x of [-.70,0,.70]) k.directed([[x,1.48,.13],[x,.75,.22],[x,.63,.66],[x,.43,.72]],C.water,{tube:false,radius:.05,density:3});
        k.label('Voda po parapetu',[.53,.64,.66],C.water,'Spád a okapnice směrem ven.');
      }
      k.label('Rám okna',[-1.27,2.58,.16],C.frame);
    }
    if(type==='dew'){
      if(wet)for(let i=0;i<26;i++){
        const x=-1.05+((i*41)%211)/100,y=.79+((i*53)%89)/119;
        k.sphere([x,y,.026],.032+(i%4)*.009,'#6aabc8',[.74,1.32,.37]);
      }
      k.label(wet?'Kapky na vnitřním povrchu':'Vnitřní strana skla',[0,1.20,.04],C.water);
      k.label('Rám a parapet',[-1.31,.69,.24],C.frame);
    }
    if(type==='sun'){
      k.box([0,2.88,.75],[3.16,.11,1.48],'concrete');
      if(shade)for(let i=0;i<10;i++){
        const slat=k.box([0,.78+i*.196,.40],[2.68,.041,.29],'roof');
        slat.rotation.x=-.24;
      }
      for(const x of [-.7,0,.7]){
        const end=high?[x,2.96,1.21]:shade?[x,1.37,.48]:[x,.99,-.75];
        k.directed([[x+.43,high?4.25:1.93,2.55],end],C.amber,{tube:false,radius:.057,density:3});
      }
      k.label(high?'Vysoké slunce':'Nízké slunce',[1.28,high?3.70:2.08,1.98],C.amber);
      k.label(shade?'Stažené venkovní žaluzie':'Vodorovný přesah',[-.69,shade?1.27:2.88,.65],C.frame);
    }
    k.box([0,-.08,.22],[5.65,.24,2.95],'concrete');
  }
  function foundationDetail(k,kind,radon=false,sealed=false){
    M.ground(k,'soil');
    M.foundations(k,kind);
    const slice=radon?[8.94,.09,3.5]:[8.94,.09,2.30];
    k.box([0,-.069,-.93],slice,'concrete');
    k.box([0,-.155,-.92],[8.92,.08,2.75],'insulation');
    if(radon){
      k.pipe([[.62,-.41,.03],[.62,-.10,.03],[.62,.72,.03],[.62,.96,-.45]],.084,'metal');
      k.box([0,-.110,-1.03],[8.96,.020,3.55],C.violet,.59);
      if(sealed)k.cylinder([.62,-.105,.03],.151,.042,C.violet);
      else for(const x of [.41,.82])k.directed([[x,-.48,.03],[x,-.12,.03],[x,.53,.06]],C.violet,{tube:false,radius:.058,density:3});
      k.label(sealed?'Utěsněný prostup':'Spára u prostupu',[.77,.27,.11],C.violet);
      k.label('Ochranná vrstva',[2.76,-.065,.81],C.violet);
    }else{
      for(const x of [-4.33,0,4.33]){
        k.box([x,.31,-.87],[.26,.68,2.23],'brick');
        k.directed([[x,1.21,-.45],[x,.10,-.45],[x,-.38,-.45]],C.structure,{tube:false,radius:.085,density:3});
      }
      k.label(kind?'Plošná nosná deska':'Základový pás',[3.91,-.21,1.83],C.structure);
      k.label('Podloží',[1.35,-.49,3.40],C.frame);
    }
  }
  function junction(k,continuous) {
    bricks(k,1.03,1.58,0,.63,2.94,1.97);
    k.box([-1.36,1.26,0],[4.12,.43,1.98],'concrete');
    k.box([1.51,.56,0],[.31,.92,1.94],'insulation');
    k.box([1.51,2.17,0],[.31,1.89,1.94],'insulation');
    if(continuous) k.box([1.51,1.147,0],[.31,.362,1.93],'insulation');
    for(const z of [-.49,0,.49]) k.directed([[-.75,1.29,z],[.80,1.29,z],[continuous?1.39:2.38,1.29,z]],C.amber,
      {tube:false,radius:.060,density:continuous?2:4});
    k.label('Stropní deska',[-1.52,1.54,.75],C.frame);
    k.label(continuous?'Spojitá izolace':'Mezera v izolaci',[1.61,1.36,.98],C.amber);
  }
  function ventDevice(k,outside,inside,eta) {
    const hot=inside-outside;
    k.box([0,.57,0],[2.38,1.03,1.57],'ivory',.31);
    k.box([0,.13,0],[2.40,.17,1.63],'metal');
    k.box([0,1.10,0],[2.40,.11,1.63],'metal',.56);
    for(let i=0;i<12;i++){
      const panel=k.box([0,.31+i*.053,0],[1.29,.032,1.24],'metal',.79);
      panel.rotation.y=(i%2?.76:-.76);
    }
    k.directed([[-3.13,.77,-.44],[-1.17,.77,-.44],[0,.77,-.24],[1.18,.77,-.44],[3.0,.77,-.44]],C.fresh,{radius:.117,density:6});
    k.directed([[3.02,.43,.47],[1.16,.43,.46],[0,.43,.23],[-1.16,.43,.46],[-3.10,.43,.47]],C.used,{radius:.117,density:6});
    k.label('Zvenku '+outside.toLocaleString('cs-CZ')+' °C',[-2.49,.89,-.43],C.intake);
    k.label('Přívod '+(outside+eta*hot/100).toLocaleString('cs-CZ',{maximumFractionDigits:1})+' °C',[2.44,1.00,-.44],C.fresh);
    k.label('Odsátý vzduch',[2.30,.42,.55],C.used);
    k.label('Výměník',[0,1.22,0],C.frame,'Proudy jsou oddělené; v modelu se nemísí.');
  }
  function heatPump(k,{power,cop}){
    k.box([-.86,.49,.11],[1.7,.98,.44],'cloud');
    k.box([-.96,.52,.345],[1.4,.77,.038],'frame');
    k.cylinder([-.97,.51,.37],.30,.044,'metal').rotation.x=Math.PI/2;
    for(let i=0;i<7;i++){
      const blade=k.box([-.97,.51,.406],[.060,.53,.024],'frame');
      blade.rotation.z=i*Math.PI/7;
    }
    k.box([1.12,.51,-.14],[.58,1.02,.49],'cloud');
    k.directed([[-2.95,.53,.40],[-2.13,.53,.39],[-1.58,.53,.38]],C.fresh,{tube:false,radius:.083,density:4});
    k.directed([[-.21,.65,.11],[.31,.66,.11],[.49,.76,-.13],[1.11,.88,-.11]],C.hot,{radius:.062,density:4});
    k.directed([[1.27,.90,-.10],[1.75,.90,-.10],[1.82,.35,.29],[2.58,.35,.30],[2.86,.52,.32]],C.amber,{radius:.059,density:5});
    k.label('Venkovní jednotka',[-.84,1.13,.16],C.frame);
    k.label('Příkon '+power.toLocaleString('cs-CZ')+' kW',[.13,1.18,-.34],C.intake);
    k.label('Teplo do domu '+(power*cop).toLocaleString('cs-CZ',{maximumFractionDigits:2})+' kW',[2.18,.55,.31],C.amber);
  }

  const systems=[loadHouse,heatHouse,rainHouse,ventilation,install];
  const usesGraph=new Set(['heat','dew','recovery','pump','schedule']);
  function build(id,state) {
    const k=M.kit();
    let view=wide;
    if(id==='explorer'||id==='systems'){
      const kind=Number(state.system||0);
      if(kind===3){
        ventilation(k,Number(state.airStep||0),{showAll:Number(state.airStep)===4,reveal:Boolean(state.reveal)});
        view=inside;
      }else if(kind===4){
        install(k,Number(state.install||0),{reveal:Boolean(state.reveal)});
        view=inside;
      }
      else systems[kind](k);
    } else if(id==='air'){
      ventilation(k,Number(state.airStep||0),{showAll:Number(state.airStep)===4,reveal:Boolean(state.reveal)});
      view=inside;
    } else if(id==='plans'){
      const upper=Number(state.floor)===1;
      M.house(k,{upper,covered:false,side:.28,partition:true});
      if(!upper){
        k.label('Obývák',[-2.92,.76,1.39],C.frame); k.label('Kuchyně',[-3.10,.98,-1.91],C.frame);
        k.label('Koupelna',[1.52,1.18,-1.33],C.frame);
      }else{
        k.label('Ložnice',[-2.48,3.57,.96],C.frame); k.label('Pokoj',[2.50,3.54,.22],C.frame);
      }
      if(state.show){
        shaft(k);
        k.beam([2.62,.14,-1.75],[2.62,upper?4.31:2.49,-1.75],.36,.39,C.violet);
        k.label('Instalační šachta',[2.67,upper?3.57:1.76,-1.69],C.violet);
      }
      view={...wide,target:[0,upper?2.54:.85,.02],eye:[7,15,12]};
    } else if(id==='structure'){
      loadHouse(k,Number(state.load));
    } else if(id==='ground'||id==='foundation'){
      foundationDetail(k,Number(state.kind||0),id==='ground',Boolean(state.seal));
      view={...wide,target:[0,.22,.02],eye:[10,5.25,12.5]};
    } else if(id==='rain'){
      rainHouse(k,Boolean(state.poor));
    } else if(id==='wall'){
      wall(k,Number(state.layer),Boolean(state.spread)); view={...close,width:7.7,eye:[8.4,4.9,10]};
    } else if(id==='heat'||id==='bridge'){
      junction(k,id==='heat'||Boolean(state.detail));
      if(id==='heat') k.label((state.area*state.u*state.delta).toLocaleString('cs-CZ',{maximumFractionDigits:2})+' W modelově',[.58,2.50,.97],C.amber);
      view={...close,width:7.9,target:[-.67,1.40,.04]};
    } else if(['dew','window','sun'].includes(id)){
      const gamma=Math.log((state.rh||60)/100)+17.625*(state.room||21)/(243.04+(state.room||21));
      reveal(k,{type:id,detail:Number(state.detail||0),wet:state.glass<=243.04*gamma/(17.625-gamma),shade:Boolean(state.shade),high:Number(state.time)===1});
      view={...close,width:7.4,target:[0,1.67,.04],eye:Number(state.detail)===0&&id==='window'?[5,4.4,-9]:[6.1,4.7,10]};
    } else if(id==='airtight'){
      heatHouse(k);
      const z=2.61;
      if(state.gap){
        k.beam([4.50,2.31,z],[4.50,3.97,z],.085,.085,C.violet);
        k.beam([4.50,.28,z],[4.50,1.84,z],.085,.085,C.violet);
        k.directed([[3.91,2.04,z],[4.51,2.04,z],[5.31,2.04,z]],C.violet,{tube:false,radius:.105,density:4});
      }else k.beam([4.50,.20,z],[4.50,4.02,z],.092,.092,C.violet);
      k.label(state.gap?'Netěsná spára':'Spoj navazuje',[4.62,2.10,2.68],C.violet);
    } else if(id==='recovery'){
      ventDevice(k,state.outside,state.inside,state.eta);
      view={...close,width:7.8,target:[0,.55,0],eye:[5.6,4.5,10]};
    } else if(id==='pump'){
      heatPump(k,state);
      view={...close,target:[0,.55,0],eye:[5.6,4.6,10]};
    } else if(id==='plumbing'){
      if(Number(state.circuit)===2){
        k.box([0,.045,-.30],[3.30,.13,2.5],'concrete');
        k.sphere([-.69,2.14,-.23],.63,'porcelain',[1.05,.24,1]);
        k.pipe([[-.69,2.02,-.20],[-.69,1.22,-.20],[-.53,.98,-.20],[-.18,.98,-.20],[.02,1.41,-.20],[.84,1.41,-.48]],.12,'metal',.74);
        k.pipe([[-.69,1.16,-.20],[-.53,.98,-.20],[-.18,.98,-.20],[.02,1.30,-.20]],.105,C.water,.82);
        k.label('Vodní uzávěra',[-.3,1.06,-.06],C.water);k.label('Odtok do stěny',[.73,1.45,-.39],C.drain);
        view={...close,width:5.2,target:[0,1.28,0]};
      } else {
        install(k,Number(state.circuit),{upper:false,reveal:Boolean(state.reveal)});
        view=inside;
      }
    } else if(id==='coordination'){
      M.house(k,{covered:false,upper:false,side:.25,items:false});
      if(state.beam)k.beam([-4.15,2.52,-.30],[4.25,2.52,-.30],.35,.36,'wood');
      if(state.duct){
        const duct=state.reroute ? [[-.63,2.48,-2.36],[-.63,2.47,-.82],[-.63,2.19,-.66],[-.63,2.19,.47],[-.63,2.48,.60],[-.63,2.48,2.12]] :
          [[-.63,2.48,-2.36],[-.63,2.48,-.30],[-.63,2.48,2.12]];
        k.directed(duct,C.fresh,{radius:.12,density:6});
      }
      if(state.electric)k.pipe([[-3.10,2.25,1.60],[2.78,2.25,1.60],[2.78,2.25,-2.05]],.046,C.power);
      if(state.beam&&state.duct&&!state.reroute){
        k.sphere([-.63,2.52,-.30],.28,'#bb3335',[1,.74,1]);
        k.label('Kolize ve stejné výšce',[-.63,2.88,-.29],'#a4313f');
      }
      if(state.reroute&&state.duct)k.label('Trasa pod nosníkem',[-.57,2.15,.22],C.fresh);
      view={...inside,target:[0,1.55,0]};
    } else if(id==='build'||id==='schedule'){
      const step=id==='schedule'?6:Number(state.step);
      const stage=window.HOUSE_BOOK.stages[step-1];
      if(step===8)install(k,0,{tags:false});
      else M.house(k,{level:stage.shape,covered:step>=7,items:step>=9});
      if(step<4){
        for(const [x,z] of [[-4.42,-2.57],[-4.42,2.57],[4.42,2.57],[4.42,-2.57]]){
          k.box([x,-.14,z],[.087,.74,.087],'wood');
        }
        k.pipe([[-4.42,.21,-2.57],[-4.42,.21,2.57],[4.42,.21,2.57]],.027,C.amber);
      }
      if(step===4)k.label('Připravené založení',[4.37,-.20,1.99],C.structure);
      if(step===5)k.label('Deska a prostupy',[1.55,.18,.89],C.structure);
      if(step===6)k.label('Stěny a strop',[2.37,2.88,2.03],C.structure);
      if(step===7)k.label('Střešní plášť',[1.74,5.21,-.67],C.structure);
      if(step===8)k.label('Rozvody před zakrytím',[2.55,.33,-1.22],C.cold);
      view=step<4?{...wide,target:[0,.30,0],eye:[10.5,9,13]}:wide;
    }
    return {k,view};
  }
  return {build,airChoices,airNotes,installChoices,installNotes,usesGraph};
})();
