'use strict';

window.HouseInteriors = (() => {
  const T=window.HouseThree;
  const M=window.HouseModel;
  const C=M.palette;
  const {deck,line}=window.HouseConstruction;
  const green='#477359',orange='#ae6039',teal='#267c84',light='#dfae55';
  const rooms=['Obývák','Kuchyň a jídelna','Ložnice v podkroví'];
  const layouts=['Stísněné uspořádání','Volnější uspořádání'];
  const paths=[
    [[[-2.90,1.31],[-1.95,1.31],[-.65,1.17],[.75,1.17],[2.28,1.27],[3.32,1.24]],
     [[-2.90,1.48],[-2.08,1.53],[-.81,1.58],[.59,1.61],[2.02,1.55],[3.32,1.24]]],
    [[[-2.90,1.50],[-1.22,1.32],[-.34,.73],[.11,-1.25],[.85,.88],[2.99,-.40]],
     [[-2.90,1.50],[-1.20,1.47],[.31,1.37],[1.60,1.19],[2.89,.94],[3.15,-.40]]],
    [[[-2.91,1.48],[-2.08,1.25],[-1.21,.80],[-.21,.65],[.19,-.09]],
     [[-2.91,1.48],[-2.01,1.39],[-1.04,1.18],[-.50,.50],[-.22,-.31]]],
  ];
  const tips=[
    [
      ['Sedačka stojí v obvyklé trase','Červená vyznačuje místo, kde cesta od dveří k terase prochází přes půdorys sedačky.'],
      ['Podél sedačky vede volný průchod','Sedačka, koberec a stolek tvoří jednu skupinu. Cesta k terase jde kolem ní.'],
    ],[
      ['Otevřená myčka zasahuje do hlavní trasy','V modelu se cesta k lince potkává s otevřenými dvířky a odsunutou židlí.'],
      ['Stůl ustoupil, místo u linky zůstalo volné','Sleduj průchod při odsunuté židli. Zkontroluj také dosah mezi dřezem a přípravnou plochou.'],
    ],[
      ['Šikmina omezuje místo vedle postele','Průchod na půdorysu vypadá volný. Pro vstávání vadí nižší strana střechy.'],
      ['Postel je v místě s větší výškou','K nízké stěně se přesunulo úložiště. Stůl je u okna a směr světla se dá podle potřeby zastínit.'],
    ],
  ];
  const scene=(k,target,width,eye=[6.7,6.1,10.4])=>({k,view:{target,width,eye,background:'#eee9de',floor:'#d8d1c1',front:[target[0]+.001,target[1]+.09,target[2]+13]}});
  function slab(k,room){
    deck(k,0,0,7.36,5.08,.025,-.22,'concrete');
    deck(k,0,0,7.24,4.96,.053,.025,room===1?'tile':'wood');
    if(room!==1)for(let i=0;i<20;i++){
      const z=-2.38+i*.24;
      line(k,[-3.61,.055,z],[3.61,.055,z],.007,'#a47950').castShadow=false;
    }
  }
  function shell(k,room){
    slab(k,room);
    const height=room===2?2.47:2.60;
    const windowX=room===1?-.22:-1.55,windowWidth=room===1?2.22:2.46;
    const lo=windowX-windowWidth/2,hi=windowX+windowWidth/2;
    const border='#c6b7a0',z=-2.48;
    deck(k,(-3.64+lo)/2,z,lo+3.64,.15,height,.05,'plaster');
    deck(k,(3.64+hi)/2,z,3.64-hi,.15,height,.05,'plaster');
    deck(k,windowX,z,windowWidth,.15,.86,.05,'plaster');
    deck(k,windowX,z,windowWidth,.15,height,2.15,'plaster');
    M.windowAt(k,windowX,1.505,z,windowWidth,1.29,0,'darkWood');
    deck(k,-3.61,-.95,.13,2.87,height,.05,'plaster');
    deck(k,-3.61,2.26,.13,.43,height,.05,'plaster');
    deck(k,3.60,-1.75,.15,1.48,room===2?1.08:1.52,.05,'plaster');
    deck(k,3.60,-.09,.15,1.86,.34,.05,'plaster');
    deck(k,3.60,2.21,.15,.55,1.08,.05,'plaster');
    for(const x of [-3.61,3.60])deck(k,x,-.89,.033,2.93,.14,.052,border);
    if(room===2){
      for(const gz of [-2.49,-1.30,-.10,.83]){
        line(k,[.97,2.48,gz],[3.60,1.01,gz],.073,'wood');
      }
      k.shape([[.97,2.48],[3.60,1.01],[3.60,1.12],[.97,2.59]],1.15,[0,0,-2.53],'ivory');
    }
    const lintel=room===2?1.80:2.04;
    const sides=room===2?[-3.62]:[-3.62,3.60];
    for(const x of sides)for(const dz of [1.0,1.94]){
      k.box([x,lintel/2,dz],[.086,lintel+.023,.065],'darkWood');
    }
    for(const x of sides)k.box([x,lintel,1.47],[.069,.065,.98],'darkWood');
    if(room===0)k.box([3.56,1.01,1.94],[.037,1.91,.068],'glass');
  }
  function chair(k,x,z,back=1){
    deck(k,x,z,.49,.48,.48,.38,'sofa');
    deck(k,x,z+back*.22,.47,.074,.92,.44,'wood');
    for(const dx of [-.20,.20])for(const dz of [-.19,.19]){
      deck(k,x+dx,z+dz,.052,.054,.39,.065,'darkWood');
    }
  }
  function table(k,x,z,w,d){
    deck(k,x,z,w,d,.79,.69,'wood');
    for(const dx of [-(w/2-.10),w/2-.10])for(const dz of [-(d/2-.09),d/2-.09]){
      deck(k,x+dx,z+dz,.076,.073,.70,.061,'darkWood');
    }
  }
  function lamp(k,x,z,lit,color=light){
    k.cylinder([x,.11,z],.18,.08,'darkWood');
    k.cylinder([x,.85,z],.025,1.43,'darkWood');
    const shade=k.mesh(new T.CylinderGeometry(.13,.25,.27,20),'ivory',[x,1.61,z]);
    if(lit){
      shade.material=shade.material.clone();
      shade.material.emissive=new T.Color(color);
      shade.material.emissiveIntensity=.9;
      k.sphere([x,1.43,z],.070,'#f3d996');
    }
  }
  function lightOverlay(k,room,mode){
    if(mode===0){
      const offset=room===1?1.35:0;
      const shape=[[-2.66+offset,.058,-2.37],[-.45+offset,.058,-2.37],[1.25+offset,.058,.12],[-.87+offset,.058,.12]];
      for(let i=1;i<shape.length-1;i++){
        const points=[shape[0],shape[i],shape[i+1]].map(p=>new T.Vector3(...p));
        const geo=new T.BufferGeometry().setFromPoints(points);
        geo.computeVertexNormals();
        const material=new T.MeshBasicMaterial({color:'#fff1bb',transparent:true,opacity:.32,side:T.DoubleSide,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1});
        const item=new T.Mesh(geo,material);
        k.group.add(item);
      }
    }else{
      const positions=room===0?[[-2.11,-.86,1.51]]:room===1?[[.98,.46,1.61],[-.42,-1.63,1.76]]:[[-2.04,-.91,1.54]];
      for(const [x,z,y] of positions){
        const shade=k.mesh(new T.ConeGeometry(.68,1.5,26,1,true),'#e8c473',[x,y-.78,z],.17);
        shade.material.side=T.DoubleSide;
        shade.castShadow=false;
      }
    }
  }
  function living(k,layout,lightMode){
    const z=layout?-.86:1.04;
    deck(k,-.91,z+.19,3.30,1.80,.071,.056,'linen');
    deck(k,-1.18,z,2.48,.88,.57,.13,'sofa');
    deck(k,-1.18,z-.37,2.50,.21,.97,.55,'sofa');
    for(const x of [-2.30,-.10]){
      deck(k,x,z,.23,.90,.70,.48,'sofa');
    }
    for(const x of [-1.83,-.66]){
      const pillow=k.box([x,.69,z-.23],[.41,.30,.15],'linen');
      pillow.rotation.x=.22;
    }
    const tableZ=layout?-.04:-.08;
    deck(k,-.25,tableZ,1.12,.62,.40,.32,'darkWood');
    for(const x of [-.69,.19])for(const z0 of [tableZ-.22,tableZ+.22]){
      deck(k,x,z0,.06,.058,.34,.067,'darkWood');
    }
    chair(k,1.30,-.28,-1);
    lamp(k,-2.11,-.86,lightMode);
    deck(k,2.23,-1.78,1.36,.60,.81,.10,'wood');
    k.cylinder([2.14,.96,-1.77],.116,.28,orange);
    k.cylinder([2.14,1.105,-1.77],.062,.07,orange);
    for(const x of [1.99,2.13,2.29])line(k,[2.14,1.09,-1.77],[x,1.33,-1.80],.017,green);
    k.label('Stabilní místo pro vázu',[2.14,1.09,-1.77],orange,'Komoda stojí mimo průchod. Volný prostor kolem vázy pomůže vyniknout jejímu tvaru.');
  }
  function kitchen(k,layout,lightMode){
    const counter=-2.13;
    for(let i=0;i<8;i++){
      const x=-2.44+i*.67;
      deck(k,x,counter,.654,.66,.95,.07,i===0?'metal':'ivory');
      k.box([x,.79,counter+.339],[.27,.030,.037],'darkWood');
    }
    deck(k,.03,counter,5.31,.72,1.01,.944,'darkWood');
    deck(k,-2.42,counter,.68,.67,2.12,1.00,'metal');
    deck(k,-.66,counter,.56,.45,1.032,1.01,'metal');
    k.sphere([-.66,1.039,counter],.21,'#53717d',[1.1,.035,.92]);
    k.pipe([[-.77,1.02,-2.38],[-.76,1.25,-2.39],[-.63,1.30,-2.35],[-.56,1.22,-2.28]],.027,'metal');
    deck(k,1.80,counter,.58,.48,1.035,1.01,'frame');
    for(const x of [1.65,1.92])for(const z of [-2.23,-2.03]){
      k.cylinder([x,1.044,z],.070,.014,'#818583');
    }
    deck(k,.10,-1.42,.62,layout?.08:1.03,layout?.82:.35,.24,'metal');
    const z=layout?-.25:1.15;
    table(k,.83,z,1.72,.83);
    chair(k,.34,z+.65,1);
    chair(k,1.36,z+.65,1);
    chair(k,.83,z-.72,-1);
    k.pipe([[.98,2.45,z],[.98,1.76,z]],.02,'darkWood');
    const lampShade=k.mesh(new T.ConeGeometry(.32,.23,18),'ivory',[.98,1.69,z]);
    if(lightMode){
      lampShade.material=lampShade.material.clone();
      lampShade.material.emissive=new T.Color(light);
      lampShade.material.emissiveIntensity=.8;
    }
    k.label('Dřez a pracovní deska',[-.20,1.04,-1.89],teal,'Na desce potřebuješ světlo i volnou plochu mezi mytím a vařením.');
    k.label(layout?'Stůl mimo hlavní cestu':'Stůl a odsunuté židle',[.84,.85,z],orange,'V půdorysu zkus i situaci, kdy lidé sedí a někdo potřebuje projít za nimi.');
  }
  function bedroom(k,layout,lightMode){
    const x=layout?1.01:2.40,z=-.62;
    deck(k,x,z,1.72,2.03,.39,.12,'darkWood');
    deck(k,x,z,1.68,1.99,.56,.38,'cloud');
    deck(k,x,z+.24,1.71,1.41,.65,.56,'linen');
    for(const a of [-.39,.38]) deck(k,x+a,z-.66,.58,.38,.72,.56,'ivory');
    deck(k,x,z-1.06,1.76,.11,1.01,.32,'wood');
    deck(k,2.95,1.26,.95,1.12,layout?.86:1.61,.06,'wood');
    if(layout)deck(k,2.97,-.44,.78,1.52,.62,.065,'wood');
    table(k,-1.82,-1.69,1.41,.68);
    chair(k,-1.81,-.96,-1);
    deck(k,-1.82,-1.85,.56,.072,1.19,.82,'frame');
    lamp(k,-2.04,-.91,lightMode);
    k.label('Výška pod šikminou',[2.79,1.46,.42],orange,'Zepředu porovnej výšku u stěny a v místě, kde člověk vstává. Rozhoduje i svislý řez.');
    k.label('Stůl u okna',[-1.82,.81,-1.46],teal,'Zkus směr světla vůči monitoru a možnost zastínit odraz z okna.');
  }
  function room(state){
    const {room=0,layout=0,light:lit=0,paths:show=1}=state;
    const k=M.kit();
    shell(k,room);
    [living,kitchen,bedroom][room](k,layout,lit);
    lightOverlay(k,room,lit);
    if(show){
      const route=paths[room][layout].map(([x,z])=>[x,.16,z]);
      const color=layout?green:orange;
      k.directed(route,color,{radius:.051,density:4,animate:false});
      if(!layout){
        const index=[2,3,4][room];
        const [x,,z]=route[index];
        k.sphere([x,.20,z],.19,'#b56348',[1,.3,1]);
      }
      k.label(layout?'Volný průchod':'Místo ke kontrole',[route[2][0],.17,route[2][2]],color,tips[room][layout][1]);
    }
    const result=scene(k,[0,.90,-.06],10.0,[5.8,7.8,10.1]);
    if(lit){
      result.view.background='#ded7ce';
      result.view.floor='#c8beb0';
      result.view.exposure=.91;
    }
    return result;
  }

  function floorheat(state){
    const step=Number(state.layer??0);
    const k=M.kit();
    deck(k,0,0,6.74,4.53,.08,-.24,'concrete');
    deck(k,0,0,6.64,4.43,.30,.082,'insulation');
    for(const z of [-2.15,2.13])line(k,[-3.29,.40,z],[3.30,.40,z],.061,'#9b7958');
    for(const x of [-3.28,3.27])line(k,[x,.40,-2.17],[x,.40,2.17],.061,'#9b7958');
    for(const offset of [-1.52,1.48]){
      const points=[[offset-.99,.37,-2.03],[offset-.99,.37,1.34],[offset-.83,.37,1.62],[offset-.60,.37,1.38],
        [offset-.60,.37,-1.53],[offset-.35,.37,-1.76],[offset-.18,.37,-1.51],[offset-.18,.37,1.34],
        [offset+.06,.37,1.62],[offset+.23,.37,1.34],[offset+.23,.37,-1.55],[offset+.46,.37,-1.75],
        [offset+.63,.37,-1.52],[offset+.63,.37,1.33],[offset+.86,.37,1.61],[offset+1.02,.37,1.34],[offset+1.02,.37,-2.02]];
      k.pipe(points,.035,offset<0?'#ab583d':'#3e7d8c',1,Boolean(state.reveal));
    }
    deck(k,0,-2.23,1.58,.22,1.25,.25,'plaster');
    for(const y of [.83,.99])line(k,[-.59,y,-2.085],[.60,y,-2.085],.072,y>.9?'#ad543e':teal);
    for(const x of [-.46,-.19,.19,.46])line(k,[x,.81,-2.06],[x,.34,-1.95],.047,'metal');
    if(step>=1)deck(k,0,-.42,6.60,3.50,.53,.307,'concrete');
    if(step===2)deck(k,-.07,-.44,6.46,3.40,.585,.533,'wood');
    k.label(step===0?'Okruhy před zkouškou':'Řez potěrem',[.60,step===0?.39:.53,1.36],orange,'Potrubí leží nad tepelnou izolací a po zalití je uvnitř potěru.');
    k.label('Rozdělovač',[.36,.98,-2.11],teal,'Přívod a zpátečka propojují podlahové okruhy s topnou soustavou.');
    return scene(k,[0,.45,0],8.3);
  }

  function bathroom(state){
    const layer=Number(state.layer??0);
    const k=M.kit();
    deck(k,0,0,6.16,4.71,.12,-.20,'concrete');
    deck(k,0,-2.32,6.16,.19,2.46,.10,'plaster');
    deck(k,3.03,-.52,.19,3.57,2.46,.10,'plaster');
    deck(k,-1.42,-.92,2.71,2.65,.23,.11,'concrete');
    deck(k,1.71,-1.86,1.39,.68,.95,.20,'wood');
    deck(k,1.71,-1.85,1.46,.70,1.01,.95,'porcelain');
    k.sphere([1.66,1.04,-1.80],.31,'metal',[1.18,.10,.65]);
    k.pipe([[1.74,1.02,-2.09],[1.74,1.26,-2.08],[1.74,1.27,-1.89]],.029,'metal');
    line(k,[-1.91,1.10,-2.17],[-1.91,2.22,-2.17],.049,'metal');
    line(k,[-1.91,2.22,-2.15],[-1.91,2.22,-1.78],.058,'metal');
    const trough=[-1.38,.26,-1.78],drain='#646e68';
    deck(k,trough[0],trough[2],1.22,.19,.31,.23,drain);
    for(let i=0;i<13;i++)deck(k,-1.94+i*.09,trough[2],.062,.11,.323,.311,'metal');
    if(layer>=1){
      deck(k,-1.42,-1.00,2.67,2.42,.247,.233,'#4e8d96');
      deck(k,-1.42,-2.21,2.67,.022,2.26,.247,'#4e8d96');
      line(k,[-2.75,.28,-2.19],[-.08,.28,-2.19],.047,'#a8c6c5');
      k.cylinder([-1.90,1.14,-2.17],.098,.037,'#a8c6c5').rotation.x=Math.PI/2;
    }
    if(layer===2){
      for(let x=0;x<5;x++)for(let y=0;y<4;y++){
        deck(k,-2.52+x*.51,-2.189,.504,.023,.70+y*.49,.22+y*.49,'tile');
      }
      for(let x=0;x<5;x++)for(let z=0;z<4;z++){
        const omit=x>=1&&x<=3&&z===1;
        if(!omit)deck(k,-2.50+x*.53,-2.05+z*.55,.523,.544,.266,.248,'tile');
      }
      k.box([-.075,1.13,-1.13],[.024,1.76,1.95],'glass');
    }
    k.label('Sprchový žlab',[-1.38,.321,-1.78],teal,'Pod dlažbou musí hydroizolace navázat na určenou část odtoku. Povrch vede vodu k žlabu.');
    k.label(layer===0?'Podklad u stěny':layer===1?'Těsnicí páska':'Obklad zakryl izolaci',[-2.64,.30,-2.13],orange,
      layer===0?'Nejprve se ověřuje stav podkladu a detail spádu.':'Páska v koutě tvoří pružné napojení podlahové a svislé izolační vrstvy.');
    return scene(k,[0,.93,0],8.4);
  }

  function workshop(state){
    const layer=Number(state.layer??0);
    const k=M.kit();
    deck(k,0,0,8.7,6.03,-.14,-.50,'soil');
    deck(k,0,0,8.7,6.03,-.08,-.14,'grass');
    for(const x of [-2.64,0,2.64])for(const z of [-1.57,1.57]){
      deck(k,x,z,.54,.54,.13,-.32,'concrete');
      deck(k,x,z,.23,.23,.22,.12,'metal');
    }
    deck(k,0,0,5.81,3.71,.34,.22,'darkWood');
    for(let i=0;i<10;i++){
      const x=-2.65+i*.59;
      deck(k,x,0,.087,3.70,.47,.33,'wood');
    }
    if(layer>=1){
      for(const z of [-1.72,1.72]){
        for(let i=0;i<11;i++){
          const x=-2.81+i*.56;
          if(z>0&&(i===4||i===5||i===6))continue;
          deck(k,x,z,.097,.097,z<0?2.62:2.96,.45,'wood');
        }
        deck(k,0,z,5.77,.12,z<0?2.72:3.06,z<0?2.62:2.96,'wood');
      }
      line(k,[-2.74,.51,-1.71],[2.71,2.63,-1.71],.071,'darkWood');
      for(const x of [-2.82,-1.95,-1.06,-.18,.74,1.62,2.51,2.86]){
        line(k,[x,2.70,-1.93],[x,3.10,1.95],.115,'wood');
      }
      if(layer===2){
        deck(k,0,-1.78,5.73,.062,2.68,.48,'wood');
        for(const x of [-2.85,2.85]){
          deck(k,x,-.53,.056,2.34,2.75,.49,'wood');
        }
        k.box([0,2.955,-.55],[5.98,.087,2.65],'roof').rotation.x=-.102;
        deck(k,0,0,5.76,3.65,.504,.473,'ivory');
        deck(k,1.53,-1.15,1.82,.65,1.25,1.11,'darkWood');
        for(const x of [.78,2.27])deck(k,x,-1.15,.095,.15,1.12,.51,'darkWood');
      }
      k.label('Ztužení rámu',[-1.09,1.33,-1.71],orange,'Ve výukovém modelu je vidět šikmý prvek. Ztužení může podle systémového návrhu tvořit například nosné opláštění se spoji.');
    }
    k.label('Patka a ocelová spojka',[2.64,.24,1.57],teal,'Navržené kotvení přenáší síly a drží dřevo nad mokrým místem. Základ se vybírá podle zeminy a zatížení.');
    return scene(k,[0,layer?.95:.20,0],10.25);
  }

  return {room,rooms,layouts,tips,paths,floorheat,bathroom,workshop};
})();
