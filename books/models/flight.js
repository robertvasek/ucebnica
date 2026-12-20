'use strict';

window.CourseFlight = (() => {
  const T=window.HouseThree;
  const {surface,quad,span,view,clamp,mix,craft,runway,amber,chalk}=window.CourseObjects;
  const colors=['#73a840','#25aab6','#f18b30','#b65b90','#606ab8'];
  const ctr=[1.15,6.45,-2.16,2.38];
  const tma=[-2.60,6.45,-3.22,3.22];
  const relief=(x,z)=>{
    const west=(1-clamp((x-.1)/2.6))*.88;
    const hill=Math.exp(-((x+3.9)**2/5+(z+.8)**2/3.5));
    const shoulder=Math.exp(-((x+5)**2/7+(z-2.7)**2/2.5));
    return -.53+west*(hill*.83+shoulder*.50+.095*Math.sin(x*1.1+z*.55));
  };

  function tree(k,x,z,size) {
    const y=relief(x,z);
    k.cylinder([x,y+.09,z],size*.095,.18,'#77624e');
    k.mesh(new T.ConeGeometry(size*.43,size*.94,7),'#405d40',[x,y+size*.57,z]);
  }
  function terrain(k) {
    const fields=['#7b895b','#a3a273','#829465','#ac9b68','#668455','#b1ad79','#8c9c69'];
    const patches=fields.map(()=>[]);
    for(let i=0;i<36;i++)for(let j=0;j<24;j++){
      const x=-6.66+i*.37,z=-4.08+j*.34;
      const a=[x,relief(x,z),z],b=[x+.37,relief(x+.37,z),z];
      const c=[x+.37,relief(x+.37,z+.34),z+.34],d=[x,relief(x,z+.34),z+.34];
      const field=(Math.floor((i+j%5*.18)/5)*13+Math.floor((j+(i%6)*.18)/4)*23)%fields.length;
      patches[field].push(a,d,c,a,c,b);
    }
    for(const [i,points] of patches.entries())surface(k,points,fields[i]);
    for(const z of [-4.08,4.08]) for(let i=0;i<36;i++){
      const x=-6.66+i*.37;
      quad(k,[x,-.96,z],[x+.37,-.96,z],[x+.37,relief(x+.37,z),z],[x,relief(x,z),z],'#9c8567');
    }
    for(const x of [-6.66,6.66]) for(let j=0;j<24;j++){
      const z=-4.08+j*.34;
      quad(k,[x,-.96,z],[x,-.96,z+.34],[x,relief(x,z+.34),z+.34],[x,relief(x,z),z],'#9c8567');
    }
    const road=[[-6.2,2.8],[-4.8,2],[-3.4,1.4],[-1.85,1.6],[.6,2.3],[2.5,2.5],[4.4,2.25],[6.58,2.7]];
    k.pipe(road.map(([x,z])=>[x,relief(x,z)+.034,z]),.045,'#c4b598');
    runway(k,4.4,.51,-.494);
    for(let i=0;i<37;i++){
      const x=-6.4+((i*41)%73)/24, z=-3.65+((i*27)%89)/28;
      tree(k,x,z,.22+(i%4)*.03);
    }
    for(let i=0;i<16;i++){
      const x=-2.2+((i*19)%47)*.073,z=1.48+((i*19)%37)*.051,y=relief(x,z);
      k.box([x,y+.068,z],[.18,.13,.13],i%2?'#d8c6a9':'#c4b596');
      k.box([x,y+.144,z],[.20,.045,.15],i%3?'#8f5c46':'#675549');
    }
  }

  const inside=(x,z,[left,right,front,back])=>x>left&&x<right&&z>front&&z<back;
  const ground=(x,z)=>relief(x,z)+.025;
  const gTop=(x,z)=>relief(x,z)+.86;
  const fixed=y=>()=>y;
  const gLow=ground,eHigh=fixed(4.06),cHigh=fixed(4.82),tmaLow=fixed(2.42),tmaHigh=fixed(3.64);
  const xEdges=[-6.57,-5.80,-5.02,-4.24,-3.42,-2.60,-1.69,-.74,.19,1.15,2.03,2.9,3.79,4.67,5.56,6.45,6.57];
  const zEdges=[-3.98,-3.22,-2.71,-2.16,-1.42,-.72,0,.81,1.56,2.38,2.81,3.22,3.98];
  function patch(out,x1,x2,z1,z2,height) {
    const a=[x1,height(x1,z1),z1],b=[x2,height(x2,z1),z1],c=[x2,height(x2,z2),z2],d=[x1,height(x1,z2),z2];
    out.push(a,d,c,a,c,b);
  }
  function maskLayer(k,index,strong) {
    const upper=[],lower=[],walls=[];
    function limits(x,z) {
      const inCtr=inside(x,z,ctr), inTma=inside(x,z,tma);
      switch(index){
        case 0: return inCtr?[]:[[gLow,gTop]];
        case 1: return inTma?inCtr?[[tmaHigh,eHigh]]:[[gTop,tmaLow],[tmaHigh,eHigh]]:[[gTop,eHigh]];
        case 2: return inCtr?[[ground,tmaLow]]:[];
        case 3: return inTma?[[tmaLow,tmaHigh]]:[];
        default: return [[eHigh,cHigh]];
      }
    }
    for(let i=0;i<xEdges.length-1;i++)for(let j=0;j<zEdges.length-1;j++){
      const [x1,x2]=xEdges.slice(i,i+2), [z1,z2]=zEdges.slice(j,j+2), x=(x1+x2)/2,z=(z1+z2)/2;
      for(const [lo,hi] of limits(x,z)){
        patch(upper,x1,x2,z1,z2,hi);
        if(index!==0)patch(lower,x1,x2,z1,z2,lo);
        for(const [a,b,nx,nz] of [
          [[x1,z1],[x1,z2],x1-.02,z],[[x2,z1],[x2,z2],x2+.02,z],
          [[x1,z1],[x2,z1],x,z1-.02],[[x1,z2],[x2,z2],x,z2+.02]
        ]){
          const inModel=nx>xEdges[0]&&nx<xEdges.at(-1)&&nz>zEdges[0]&&nz<zEdges.at(-1);
          const neighbors=inModel?limits(nx,nz):[];
          if(neighbors.some(([low,high])=>lo===low&&hi===high))continue;
          const p=[a[0],lo(...a),a[1]],q=[b[0],lo(...b),b[1]];
          const r=[b[0],hi(...b),b[1]],s=[a[0],hi(...a),a[1]];
          walls.push(p,q,r,p,r,s);
        }
      }
    }
    const opacity=strong?.25:.075;
    if(upper.length)surface(k,upper,colors[index],{transparent:true,opacity,depthWrite:false});
    if(lower.length)surface(k,lower,colors[index],{transparent:true,opacity:opacity*.48,depthWrite:false});
    if(walls.length)surface(k,walls,colors[index],{transparent:true,opacity:opacity*.90,depthWrite:false});
  }
  function outline(k,area,low,high,color,subdivisions=1) {
    const [x1,x2,z1,z2]=area;
    const corners=[[x1,z1],[x2,z1],[x2,z2],[x1,z2]];
    for(let i=0;i<4;i++){
      const [x,z]=corners[i],[a,b]=corners[(i+1)%4];
      for(const h of new Set([low,high]))for(let n=0;n<subdivisions;n++){
        const s=n/subdivisions,t=(n+1)/subdivisions;
        const p=[mix(x,a,s),mix(z,b,s)],q=[mix(x,a,t),mix(z,b,t)];
        span(k,[p[0],h(...p)+.015,p[1]],[q[0],h(...q)+.015,q[1]],.034,color).castShadow=false;
      }
      if(low!==high)span(k,[x,low(x,z),z],[x,high(x,z),z],.028,color).castShadow=false;
    }
  }
  function groundOutline(k) {
    const [west,east,south,north]=[-6.57,6.57,-3.98,3.98];
    const [a,b,c,d]=ctr;
    for(const [[x,z],[p,q]] of [
      [[west,south],[east,south]],[[east,south],[east,north]],[[east,north],[west,north]],[[west,north],[west,south]],
      [[a,c],[b,c]],[[b,c],[b,d]],[[b,d],[a,d]],[[a,d],[a,c]]
    ]){
      const samples=Math.ceil(Math.hypot(p-x,q-z)*1.6);
      for(let i=0;i<samples;i++){
        const point=t=>[mix(x,p,t),mix(z,q,t)];
        const start=point(i/samples), end=point((i+1)/samples);
        span(k,[start[0],gTop(...start)+.012,start[1]],[end[0],gTop(...end)+.012,end[1]],.033,colors[0]).castShadow=false;
      }
    }
  }
  const layerPins=[
    ['Horní hranice G',[-3.8,gTop(-3.8,-1.1),-1.1],'Tisíc stop nad místním terénem. Nad kopcem je výš než nad údolím.'],
    ['Třída E',[-4.4,2.84,-.25],'Nad hranicí G a mimo vymezená CTR a TMA až po FL 95 včetně.'],
    ['CTR u letiště',[1.15,1.42,1.63],'Sahá k zemi. Vodorovná trasa může překročit jeho boční hranici.'],
    ['Spodní hranice TMA',[-2.60,2.42,1.72],'Modelová výška 2 500 ft AMSL. Pod touto hranicí může letoun podletět TMA.'],
    ['CTA 2 Praha',[.45,4.53,1.16],'Třída C nad FL 95 do FL 660. V Česku zahrnuje třída C i TMA Praha.'],
  ];
  function layers(k,options) {
    const {layer=0,context=false}=options;
    const top=[-6.57,6.57,-3.98,3.98];
    for(const i of [0,1,2,3,4]) if(context||layer===i) maskLayer(k,i,layer===i);
    if(layer===0)groundOutline(k);
    if(layer===1) outline(k,top,eHigh,eHigh,colors[1]);
    if(layer===2||context)outline(k,ctr,ground,tmaLow,colors[2],4);
    if(layer===3||context)outline(k,tma,tmaLow,tmaHigh,colors[3]);
    if(layer===4)outline(k,top,eHigh,cHigh,colors[4]);
    const [name,position,detail]=layerPins[layer];
    k.label(name,position,colors[layer],detail);
    k.label('Letiště',[4.39,-.43,.51],'#496675','Tady je referenční bod pro CTR. Model neodpovídá žádnému konkrétnímu letišti.');
  }
  function route(k,{stage=0}) {
    for(const i of [2,3])maskLayer(k,i,true);
    outline(k,tma,tmaLow,tmaHigh,colors[3]);
    outline(k,ctr,ground,tmaLow,colors[2],4);
    const y=1.94,z=.17;
    const places=[-4.9,-.85,2.44];
    const x=places[stage];
    for(let i=0;i<40;i++){
      const p=-5.95+i*.245;
      span(k,[p,y,z],[p+.13,y,z],.05,p<x?'#c06a20':'#556e7a').castShadow=false;
    }
    for(const point of places)k.sphere([point,y,z],.084,point===x?amber:chalk);
    craft(k,[x,y+.06,z],0,.73,'plane');
    if(stage===1){
      span(k,[x,y+.04,z+.65],[x,2.42,z+.65],.055,'#68415c');
      for(const h of [y,2.42]) span(k,[x-.16,h,z+.65],[x+.16,h,z+.65],.045,'#68415c');
    }
    if(stage===2)k.sphere([1.15,y,z],.105,'#cf6721');
    const points=[
      ['A · Před půdorysem TMA',[x-.47,y-.10,z+.44],'Letoun drží 2 200 ft AMSL.'],
      ['B · Pod TMA',[x,y+.24,z+1.04],'Rozdíl mezi spodní hranicí TMA a tratí je 300 ft.'],
      ['C · V CTR',[1.15,y,z],'Letoun protíná boční stěnu CTR bez změny výšky.'],
    ];
    k.label(...[...points[stage].slice(0,2),'#bb681e',points[stage][2]]);
    k.label('Spodní hranice TMA',[-2.6,2.42,-.70],colors[3],'V celém modelovém dílu je 2 500 ft AMSL.');
    k.label('CTR od země',[1.15,1.2,2.38],colors[2],'Povolení pro běžný let VFR řešíš před vstupem.');
  }

  function build(kind,values){
    const k=window.HouseModel.kit();
    terrain(k);
    if(kind==='airspace')layers(k,values);
    else route(k,values);
    const elevation=values.context?2.08:[.84,1.70,1.13,1.91,2.24][values.layer];
    const camera=kind==='airspace'?view(17.4,[9,8.6,14],[0,elevation,0]):view(15.7,[5.8,7.3,14],[0,1.21,0]);
    return {k,view:camera};
  }
  return {build,terrain,relief};
})();
