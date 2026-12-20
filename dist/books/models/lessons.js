'use strict';

window.CourseLessons = (() => {
  const T=window.HouseThree;
  const {quad,span,view,mix,craft,runway,water,stone,asphalt,blue,aqua,amber,chalk}=window.CourseObjects;
  const green='#829364', ochre='#9c855e', violet='#775482';
  const arrow=(k,points,color,animate=false,radius=.042)=>k.directed(points,color,{radius,density:animate?3:1,animate});
  const level=(k,width,depth,y,color=green)=>k.box([0,y-.12,0],[width,.24,depth],color);
  function ruler(k,a,b,color){
    span(k,a,b,.032,color).castShadow=false;
    const upright=Math.abs(b[1]-a[1])>Math.abs(b[0]-a[0]);
    for(const [x,y,z] of [a,b]) span(k,[x-(upright?.13:0),y-(upright?0:.13),z],
      [x+(upright?.13:0),y+(upright?0:.13),z],.034,color).castShadow=false;
  }
  function clouds(k,x,y,z,width,height,depth,storm=false){
    for(let i=0;i<14;i++){
      const u=((i*43)%31)/31-.5,v=((i*17+2)%23)/23-.5;
      const puff=k.sphere([x+u*width,y+Math.abs(v)*height,z+v*depth],.5,
        storm?['#c1d0d5','#9eb1bf','#c7d1d1'][i%3]:['#ecece5','#dce5e7','#f1f0e9'][i%3],
        [width*.38+(i%3)*.10,height*(.78+u*.38),depth*.44+.21]);
      puff.castShadow=false;
    }
  }
  function minima(k,{visibility,horizontal,vertical}){
    level(k,10.6,6,-.46);
    const x=-3.65,y=1.05,z=.50;
    craft(k,[x,y,z],0,.91,'plane');
    const cx=x+.56+horizontal/510,cy=y+.27+vertical/690,cz=z-.78;
    clouds(k,cx+1,cy+.22,cz,2.4,.74,2.4);
    ruler(k,[x,y,z],[cx,y,z],'#245f82');
    ruler(k,[cx,y,z],[cx,cy,z],violet);
    for(let i=0;i<9;i++){
      const pos=-3+i*.82, size=.21+i*.032;
      k.box([pos,-.43,.93],[.26,.085,.38],i+1<=visibility?'#c2af70':'#89927c');
      k.box([pos,-.36,.96],[.18,.19,size],i+1<=visibility?'#8f6c55':'#849176');
    }
    const end=-3.65+visibility*.77;
    arrow(k,[[x,-.30,1.51],[end,-.30,1.51]],'#426541');
    k.label('Dohlednost ve směru letu',[end,-.30,1.51],'#426541',visibility+' km ve směru přídě.');
    k.label('Vodorovný odstup',[(x+cx)/2,y,z],'#245f82',horizontal+' m od nejbližší části oblaku v jeho vodorovném průmětu.');
    k.label('Svislý odstup',[cx,(y+cy)/2,z],violet,vertical+' ft pod základnou oblaku v této ukázce.');
    return view(12,[5.8,5.4,11.8],[.0,1.25,0]);
  }
  function front(k,cold){
    level(k,12,5.6,-.43);
    for(let i=0;i<8;i++)for(let j=0;j<4;j++){
      const palette=['#9c9b6b','#91a371','#aaa775','#829a64','#8e9865'];
      k.box([-5.25+i*1.50,-.426,-2.10+j*1.40],[1.50,.016,1.40],palette[(i*3+j*2)%palette.length]);
    }
    for(let i=0;i<20;i++){
      const x=-5.4+(i*29%71)*.14,z=-2.50+(i*11%41)*.12;
      if(Math.abs(z)<1.9)continue;
      k.cylinder([x,-.33,z],.024,.19,'#73634d');
      k.mesh(new T.ConeGeometry(.15,.26,7),'#5f7c51',[x,-.22,z]);
    }
    const wedge=cold?[[-5.7,1.83],[-3.4,1.53],[-1.15,1.20],[.40,.74],[1.12,-.40]]:
      [[-2.0,-.40],[-.65,.24],[1.1,.78],[3.25,1.36],[5.7,1.92]];
    const z1=-2.17,z2=2.16;
    const coldBlue='#558faf', warm='#ce834a';
    for(let i=1;i<wedge.length;i++){
      const [x,y]=wedge[i-1],[a,b]=wedge[i];
      quad(k,[x,y,z1],[a,b,z1],[a,b,z2],[x,y,z2],coldBlue,{transparent:true,opacity:.38,depthWrite:false});
      for(const z of [z1,z2]){
        quad(k,[x,-.40,z],[a,-.40,z],[a,b,z],[x,y,z],coldBlue,{transparent:true,opacity:.34,depthWrite:false});
        span(k,[x,y,z],[a,b,z],.039,coldBlue);
      }
    }
    const rising=cold?[[3.48,.10,.46],[1.64,.15,.46],[.82,1.33,.46],[.36,2.81,.46]]:
      [[-3.63,-.06,.46],[-1.1,.41,.46],[1.0,1.12,.46],[3.33,1.81,.46],[5.23,2.42,.46]];
    arrow(k,rising,warm,true,.062);
    arrow(k,[[-2.65,-.08,cold?-.60:2.55],[2.5,-.08,cold?-.60:2.55]],cold?coldBlue:'#405d39',false,.06);
    const stormX=cold?.96:2.22;
    if(cold){
      clouds(k,.67,2.42,-.49,2.25,1.46,2.26,true);
      clouds(k,.93,3.38,-.58,2.88,.64,2.02,true);
    }else{
      clouds(k,1.10,1.77,-.54,2.29,.49,2.24);
      clouds(k,3.05,2.18,-.67,2.38,.48,2.47);
      clouds(k,4.62,2.66,-.81,2.0,.29,1.76);
    }
    for(let i=0;i<(cold?28:40);i++){
      const x=stormX+((i*41)%73)/73*(cold?1.26:3.47),z=-1.38+((i*29)%47)/47*1.86;
      const top=cold?2.45:1.55+(x-1)*.21;
      if(cold)span(k,[x-.09,top,z],[x+.22,-.37,z],.015,'#5a8aa8');
      else for(let j=0;j<3;j++)span(k,[x,top-j*.50,z],[x+.13,top-j*.50-.30,z],.014,'#6b93a5');
    }
    k.label('Teplý vzduch stoupá',rising[2],warm,cold?'Čelo postupujícího studeného vzduchu ho zvedá prudčeji.':'Stoupá pozvolna po klínu chladného vzduchu před frontou.');
    k.label('Chladnější vzduch',[cold?-2.45:3.76,.66,1.35],coldBlue,cold?'Při zemi postupuje pod lehčí teplý vzduch.':'U země zůstává pod vystupujícím teplým vzduchem.');
    k.label(cold?'Užší pás přeháněk':'Širší pás srážek',[stormX+.58,1.34,.14],'#436e8a',cold?'Tvorba přeháněk a bouřek závisí na vlhkosti a stabilitě vzduchu.':'Rozsáhlejší vrstevnatá oblačnost může přinést déle trvající srážky.');
    return view(14.1,[7.8,4.5,12.9],[0,1.35,0]);
  }
  function disorientation(k,{stage}){
    level(k,10,6,-.47);
    for(let i=-5;i<=5;i++)k.sphere([i*.86,-.42,-2.61],.68,'#96a477',[1.4,.65,1.12]);
    const plane=craft(k,[-.35,1.78,0],0,1.52,'plane');
    if(stage===1)plane.rotation.x=.32;
    if(stage>0){
      for(const z of [-2.0,2.0])clouds(k,.10,1.51,z,5.9,1.33,1.1);
    }
    span(k,[-4.8,1.78,-1.23],[4.8,1.78,-1.23],.038,'#457584');
    k.label(stage===1?'Skutečný náklon':'Letoun je vodorovně',[-.48,1.85,.85],amber,stage===1?
      'Zvenku náklon vidíš. V oblaku pilot nemá vnější horizont a pomalá změna může uniknout vnitřnímu uchu.':
      stage===2?'Po návratu do vodorovna může pocit náklonu přetrvávat. O poloze rozhoduje údaj přístroje.':'Přirozený horizont je z kabiny vidět.');
    k.label('Vodorovná reference',[0,1.78,-1.23],'#457584','V modelu je vyznačená kvůli porovnání. V oblaku ji pilot z okna nevidí.');
    return view(11.9,[10,4.2,7.7],[0,1.23,0]);
  }
  function crosswind(k,{windDirection,speed}){
    level(k,11.7,7,-.43);
    runway(k,.05,0,-.404,9.6,1.42);
    craft(k,[0,-.128,0],0,1.02,'plane');
    const relative=(windDirection-270)*Math.PI/180;
    const x=Math.cos(relative)*speed*.15,z=Math.sin(relative)*speed*.12,y=.29;
    if(Math.abs(x)>.04)arrow(k,[[x,y,z],[0,y,z]],'#2c7295');
    if(Math.abs(z)>.04)arrow(k,[[0,y,z],[0,y,0]],'#2c7295');
    if(speed>0)arrow(k,[[x,y+.16,z],[0,y+.16,0]],'#d8782c',true,.056);
    if(speed>0)k.label('Pohyb vzduchu',[x*.60,y+.19,z*.60],'#b76828','Oranžová míří tam, kam vzduch proudí. Modré úsečky jsou podélná a příčná složka vůči dráze.');
    k.label('Směr letounu',[.43,-.03,.12],'#435c62','Příď míří po dráze ve směru 270°.');
    return view(13.4,[4.9,8.0,9.6],[0,.12,0]);
  }
  function river(k,banks=true,y=0){
    if(banks){
      for(const z of [-3.34,3.34]){
        k.box([0,-.39,z],[11.3,.96,1.31],ochre);
        k.box([0,.12,z],[11.3,.09,1.32],green);
        span(k,[-5.59,.18,z],[5.59,.18,z],.075,'#ada484');
      }
    }
    water(k,0,0,11.3,banks?5.37:6.60,y,-.77,blue);
  }
  function current(k,{stage}){
    river(k);
    const x=-2.65, shift=stage*1.63;
    craft(k,[x,.025,1.87],Math.PI/2,.83);
    arrow(k,[[x,.24,1.44],[x,.24,-1.46]],amber);
    if(stage){
      arrow(k,[[x,.24,-1.46],[x+shift,.24,-1.46]],aqua,true,.053);
      arrow(k,[[x,.36,1.44],[x+shift,.36,-1.46]],chalk);
      k.label('Posun proudem',[x+shift*.6,.24,-1.46],'#247b93','Proud nese vodu podél břehu.');
      k.label('Stopa vůči břehu',[x+shift*.66,.36,-.31],'#6c634e','Za stejný čas dojede člun šikmo, i když příď drží kolmo k břehu.');
    }
    k.label('Pohyb vůči vodě',[x,.25,.78],'#a86d23','Žlutá šipka sleduje směr přídě.');
    return view(12.7,[5.2,7.4,10.4],[0,.23,0]);
  }
  function bridge(k,{stage}){
    const y=stage?.225:0;
    const clearance=2.40;
    const mast=2.10+y;
    river(k,true,y);
    k.box([.54,clearance+.185,0],[2.1,.37,7.86],stone);
    k.box([.54,clearance+.41,0],[1.92,.09,7.86],asphalt);
    for(const z of [-2.58,2.58])k.box([.54,.79,z],[1.45,3.21,.57],stone);
    for(const x of [-.50,1.6])span(k,[x,clearance+.60,-3.9],[x,clearance+.60,3.9],.05,'#84948d');
    craft(k,[.30,y,0],0,1.16);
    k.cylinder([.14,y+1.29,0],.033,1.62,'#dad8bb');
    ruler(k,[.14,mast,.31],[.14,clearance,.31],amber);
    ruler(k,[1.95,y,.95],[1.95,clearance,.95],'#2d6177');
    k.label('Pevná hrana mostu',[1.58,clearance,.82],'#2d6177',stage?'Nad zvýšenou hladinou je 2,9 m.':'Nad původní hladinou je 3,2 m.');
    k.label('Mezera nad lodí',[.14,(mast+clearance)/2,.40],'#a46b24',stage?
      'Po zvýšení hladiny zbývá geometrický rozdíl 0,1 m.':'Mezi bodem 2,8 m nad hladinou a mostem zbývá 0,4 m.');
    return view(13.2,[8.6,5.2,11],[0,1.34,0]);
  }
  function encounter(k,{stage}){
    river(k);
    const setups=[
      [[-3,1.05,0],[3,-1.05,Math.PI]],
      [[-3,0,0],[1.22,2.14,Math.PI/2]],
      [[-3,1.13,0],[.7,1.13,0]],
    ][stage];
    for(const [x,z,heading] of setups)craft(k,[x,.03,z],heading,.79);
    const routes=[
      [[[-2.24,.24,1.05],[3.3,.24,1.05]],[[2.20,.24,-1.05],[-3.15,.24,-1.05]]],
      [[[-2.24,.24,0],[3.4,.24,0]],[[1.22,.24,1.51],[1.22,.24,-2.13]]],
      [[[-2.24,.24,1.1],[-.6,.24,-.35],[1.45,.24,-.57],[3.7,.24,.14]],[[1.45,.24,1.13],[4.5,.24,1.13]]],
    ][stage];
    arrow(k,routes[0],amber);
    arrow(k,routes[1],chalk);
    const labels=[
      ['Prostor mezi stopami',[0,.16,0],'V tomto příkladu každá loď drží vpravo ve směru své přídě.'],
      ['Průsečík stop',[1.22,.18,0],'Člun s oranžovou šipkou má druhého po pravoboku.'],
      ['Předjetí zleva',[.65,.25,-.56],'Rychlejší člun předjíždí v modelu zleva, pokud má dost místa a rozhledu.'],
    ];
    const [name,point,detail]=labels[stage];
    k.label(name,point,'#8e631c',detail);
    return view(12.4,[5.1,7.8,10.8],[0,.28,0]);
  }
  function lines(k,{stage}){
    river(k,false);
    k.box([0,.045,2.92],[10.7,.34,1.33],ochre);
    for(let i=0;i<28;i++)k.box([-5.18+i*.383,.251,2.92],[.361,.07,1.29],'#b29975');
    craft(k,[-.42,.03,1.12],0,1.63);
    const ropes=[[[.69,.23,1.45],[3.05,.35,2.56]],[[-1.68,.22,1.55],[-3.74,.35,2.56]],[[.55,.22,1.50],[-2.28,.35,2.56]]];
    for(const [i,[a,b]] of ropes.entries()){
      k.cylinder([b[0],.34,b[2]],.071,.23,asphalt);
      span(k,a,b,i===stage?.068:.035,i===stage?amber:'#71857e');
    }
    const [a,b]=ropes[stage];
    k.label(['Příďové lano','Záďové lano','Přední spring'][stage],a,'#9b6724','Zvýraznění začíná na lodi a končí na úvazu na mole.');
    k.label('Úvaz na mole',b,'#5e6855','Prohlédni si, jestli je před přídí nebo směrem k zádi.');
    return view(12.4,[5.8,7.4,10.5],[0,.20,.43]);
  }
  function depth(k,{stage}){
    const y=stage?.44:.97;
    const bottom=-1.36;
    k.box([0,-1.45,0],[10,.20,5.65],ochre);
    water(k,0,0,9.95,5.58,y,bottom,blue);
    for(let i=0;i<17;i++) span(k,[-4.9+i*.6,.44,2.89],[-4.62+i*.6,.44,2.89],.035,chalk);
    craft(k,[0,y,.10],0,1.72);
    k.box([-.16,y-.64,.10],[.36,.94,.18],'#315c6b');
    ruler(k,[2.1,y,1.11],[2.1,bottom,1.11],aqua);
    ruler(k,[-1.24,y,1.16],[-1.24,y-.975,1.16],amber);
    k.label('Mapová nula',[-3.0,.44,2.89],'#4f6b74','Přerušovaná čára je referenční výška. Nemění se s hladinou.');
    k.label('Ponor',[-1.24,y-.49,1.16],'#9c6722','Od hladiny ke spodnímu bodu kýlu je v obou případech 1,3 m.');
    k.label('Voda pod kýlem',[-.18,(bottom+y-.975)/2,.14],'#287a8a',stage?'Modelový hrubý rozdíl je 1,1 m.':'Modelový hrubý rozdíl je 1,8 m.');
    return view(11.7,[5.6,5.1,10.1],[0,.14,.12]);
  }
  function iala(k,{stage}){
    river(k,false);
    const red='#d94c43', mint='#29905d', black='#242f36', yellow='#e5b735';
    const cone=(x,y,z,r,h,color)=>k.mesh(new T.ConeGeometry(r,h,18),color,[x,y,z]);
    if(stage){
      k.cylinder([0,.46,0],.51,.91,yellow);
      k.cylinder([0,1.13,0],.39,.53,black);
      k.cylinder([0,1.69,0],.061,.61,black);
      cone(0,1.72,0,.26,.38,black);
      cone(0,2.16,0,.25,.38,black);
      arrow(k,[[1.2,.23,0],[4.25,.23,0]],chalk);
      k.label('Dva hroty nahoru',[0,2.16,0],'#424d51','Severní kardinální znak má černou nahoře, žlutou dole.');
      k.label('Sever',[3.54,.23,0],'#657667','Bezpečnější voda je severně od značky.');
    }else{
      for(const [z,color] of [[-1.68,red],[1.68,mint]]){
        k.cylinder([0,.23,z],.46,.49,color);
        k.cylinder([0,.57,z],.105,.48,color);
        if(z<0)k.cylinder([0,.89,z],.26,.28,color);
        else cone(0,.92,z,.27,.39,color);
      }
      craft(k,[-2.7,.014,0],0,.86);
      arrow(k,[[-1.73,.21,0],[3.58,.21,0]],chalk);
      k.label('Levobok v konvenčním směru',[0,.91,-1.68],red,'Červená válcová značka v regionu A.');
      k.label('Pravobok v konvenčním směru',[0,.92,1.68],mint,'Zelená kuželová značka v regionu A.');
    }
    return view(11.95,[5.7,5.6,9.8],[.15,.82,0]);
  }

  const scenes={'vmc-minima':minima,'front-warm':k=>front(k,false),'front-cold':k=>front(k,true),
    'disorientation-steps':disorientation,crosswind,bridge,current,encounter,lines,depth,iala};
  function build(kind,values){
    const k=window.HouseModel.kit();
    return {k,view:scenes[kind](k,values)};
  }
  return {build};
})();
