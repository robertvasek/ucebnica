'use strict';

window.CourseLock = (() => {
  const T=window.HouseThree;
  const {span,view,clamp,mix,craft,water,stone,rail,asphalt,blue,aqua,amber,chalk}=window.CourseObjects;
  const lower=.06,upper=1.38,floor=-.68,crest=1.97;
  const gateX=3.12,channel=1.51;
  const marks=[0,24,44,63,84,100];
  const titles=['Čekání','Vjezd','Zavření vrat','Změna hladiny','Otevření výjezdu','Vyplutí'];
  const segment=(t,a,b)=>clamp((t-a)/(b-a));
  function state({position=0,direction=0}={}) {
    const sign=direction?-1:1;
    const source=direction?upper:lower, destination=direction?lower:upper;
    const entry=segment(position,10,20)*(1-segment(position,36,49));
    const exit=segment(position,78,87);
    const level=mix(source,destination,segment(position,49,78));
    const shipX=sign*(-5.22+5.33*segment(position,20,36)+5.18*segment(position,87,100));
    const shipY=position<20?source:position>87?destination:level;
    return {sign,source,destination,entry,exit,level,shipX,shipY,
      changing:position>=49&&position<78,
      inletReady:position>=20&&position<36,outletReady:position>=87,
      stage:position<20?0:position<36?1:position<49?2:position<78?3:position<87?4:5};
  }
  function wall(k,x1,x2,z,y=crest,color=stone) {
    const base=-.81;
    const width=x2-x1;
    const x=(x1+x2)/2;
    k.box([x,(y+base)/2,z],[width,y-base,.56],color);
    k.box([x,y+.031,z],[width,.071,.66],'#c4bcb0');
    for(let i=1;i<Math.round(width/.9);i++){
      const seam=x1+i*.9;
      k.box([seam,y-.05,z-Math.sign(z)*.283],[.012,.07,.011],'#746e65');
    }
    const distance=Math.floor(width/.53);
    for(let i=0;i<=distance;i++){
      const stand=x1+.045+(width-.09)*i/distance;
      k.cylinder([stand,y+.18,z],.017,.33,rail);
    }
    for(const level of [.14,.30])span(k,[x1,y+level,z],[x2,y+level,z],.024,rail);
  }
  function gate(k,x,amount,name){
    for(const edge of [-1,1]){
      const group=window.HouseModel.kit();
      const depth=.18,length=1.60;
      const rotation=-edge*mix(Math.asin(.43/length),Math.PI/2-.022,amount);
      group.group.position.set(x,0,edge*channel);
      group.group.rotation.y=rotation;
      const center=-edge*length/2;
      group.box([0,.647,center],[depth,2.50,length],'#3e5a56');
      for(const side of [-1,1])for(const y of [-.42,.12,.66,1.20,1.70]){
        group.box([side*.105,y,center],[.074,.070,length],'#72847b');
      }
      span(group,[-.14,-.38,-edge*.11],[-.14,1.70,-edge*(length-.10)],.085,'#576d66');
      group.box([.02,1.91,center],[.27,.065,length],'#8a9585');
      k.group.add(group.group);
      k.cylinder([x,.69,edge*channel],.13,2.65,'#667a71');
      k.box([x,crest+.058,edge*1.76],[.54,.22,.52],'#b3a581');
    }
    k.label(name,[x,1.81,0],'#49655e',amount>.97?'Vrata jsou rozevřená u stěn.':amount<.03?'Vrata oddělují oba vodní prostory.':'Vrata se pohybují.');
  }
  function light(k,x,z,mode) {
    k.cylinder([x,2.15,z],.039,.55,'#848b82');
    k.box([x,2.54,z],[.34,.30,.15],asphalt);
    const lens=(offset,on,color)=>{
      const lamp=k.sphere([x+offset,2.55,z+.082],.063,on?color:'#39464a',[1,1,.62]);
      if(on){
        lamp.material.emissive=new T.Color(color);
        lamp.material.emissiveIntensity=.9;
      }
    };
    lens(-.082,mode!=='go','#ff4b3b');
    lens(.082,mode!=='stop','#20df6d');
  }
  function approach(k){
    k.box([0,-.87,0],[13.7,.26,7.44],'#918777');
    k.box([-5,-.60,0],[3.6,.19,7.14],'#969a73');
    k.box([5,-.206,0],[3.6,1.14,7.14],'#8b8d66');
    k.box([-.002,-.732,0],[6.26,.14,4.35],stone);
    for(const sign of [-1,1]){
      for(const [x,y,width] of [[-5,.16,3.54],[5,1.73,3.55]]){
        k.box([x,(y-.75)/2,sign*2.88],[width,y+.75,1.77],'#8c9670');
        k.box([x,y+.015,sign*2.88],[width,.06,1.77],sign===1?'#8f976c':'#a0a478');
      }
    }
    k.box([4.94,1.80,-2.61],[3.65,.074,.54],'#9c9480');
    k.box([4.62,2.09,-2.66],[.82,.57,.69],'#d2c4ac');
    k.box([4.62,2.40,-2.66],[.94,.09,.81],'#656b62');
    k.box([4.62,2.18,-2.30],[.53,.24,.033],'#425f68');
    for(let i=1;i<=5;i++){
      k.cylinder([-6.52+i*.48,.30,-1.62],.065,.36,asphalt);
    }
    for(const x of [-2.32,-1.15,.22,1.56,2.43]){
      k.box([x,1.16,-1.489],[.12,1.39,.065],'#62675d');
      k.cylinder([x,2.064,-1.7],.065,.15,asphalt);
    }
    for(let y=.36;y<=1.84;y+=.16){
      span(k,[1.07,y,-1.46],[1.33,y,-1.46],.028,rail);
    }
    for(const x of [1.07,1.33])span(k,[x,.32,-1.46],[x,2.04,-1.46],.028,rail);
  }
  const transfer={
    fill:[[4.26,.80,1.32],[3.92,.17,1.93],[3.38,-.16,2.17],[2.5,-.26,2.23],[1.72,-.28,1.78],[1.43,-.25,1.36],[1.35,-.18,.88]],
    drain:[[-1.28,-.17,.82],[-1.58,-.26,1.53],[-2.08,-.32,2.16],[-2.96,-.30,2.25],[-3.61,-.32,2.12],[-4.32,-.35,1.74],[-4.54,-.27,1.34]],
  };
  function hydraulics(k,changing,direction,level) {
    for(const [name,points] of Object.entries(transfer)){
      const active=changing&&(direction?name==='drain':name==='fill');
      k.pipe(points,.15,'#345f6a',.91,true);
      if(active){
        k.directed(points,aqua,{radius:.067,density:4,reveal:true});
        if(!direction) for(const offset of [0,.48]){
          k.directed([[1.34-offset,-.26,.93],[1.29-offset,mix(-.24,level,.57),.48],[1.14-offset,level+.095,.21]],aqua,{radius:.034,density:2,reveal:true});
        }
      }
    }
    k.label('Plnicí kanál',[2.74,-.24,2.24],'#247e94','Při zvedání hladiny proudí voda z horní zdrže do komory.');
    k.label('Vypouštěcí kanál',[-2.68,-.30,2.24],'#247e94','Při snižování hladiny odtéká voda z komory do dolní zdrže.');
  }
  function build(values) {
    const {cut=true,pipes=true,direction=0,position=0}=values;
    const s=state(values);
    const k=window.HouseModel.kit();
    approach(k);
    wall(k,-3.39,3.39,-1.80);
    wall(k,-3.39,3.39,1.80,cut?-.48:crest,cut?'#9d9688':stone);
    if(cut){
      for(const x of [-3.23,3.23])k.box([x,.63,1.76],[.28,2.79,.55],stone);
    }
    water(k,-5.00,0,3.75,2*channel,lower,-.62,'#398b9c');
    water(k,0,0,2*gateX,2*channel,s.level,floor,'#31889e');
    water(k,5.00,0,3.75,2*channel,upper,.37,'#388d9f');
    gate(k,-gateX,direction?s.exit:s.entry,'Dolní vrata');
    gate(k,gateX,direction?s.entry:s.exit,'Horní vrata');
    for(const side of [-1,1]){
      const mode=side===-s.sign?s.inletReady?'go':position<10?'prepare':'stop':s.outletReady?'go':'stop';
      light(k,side*(gateX+.55),-1.64,mode);
    }
    craft(k,[s.shipX,s.shipY,.02],direction?Math.PI:0,.72);
    if(pipes)hydraulics(k,s.changing,direction,s.level);
    k.label('Loď na hladině',[s.shipX,s.shipY+.22,.15],amber,'Hladina loď nese. Když se hladina v komoře mění, stejným směrem se pohybuje i loď.');
    const focus=view(16,[8.6,6.6,12.7],[.06,.80,0]);
    focus.background='#e2eaeb';focus.floor='#cbd9d8';
    if(s.stage===0||s.stage===4)k.label('Signál u vrat',[s.sign*(s.stage===0?-3.67:3.67),2.55,-1.55],'#9c6722',
      s.stage===0?'Červená se zelenou v příkladu znamenají čekat.':'Model ukáže zelenou, až budou výstupní vrata otevřená.');
    return {k,view:focus};
  }
  return {build,state,marks,titles};
})();
