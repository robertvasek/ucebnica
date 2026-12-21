'use strict';

window.HouseConstruction = (() => {
  const T=window.HouseThree;
  const M=window.HouseModel;
  const C=M.palette;
  const clay='#a45131', sage='#476b52', cover='#f1e9d7', yellow='#d7aa54';
  const rails=[-4.39,.53,4.39];
  const base=-.96, grade=-.24;

  function deck(k,x,z,width,depth,top,bottom,kind){
    return k.box([x,(top+bottom)/2,z],[width,top-bottom,depth],kind);
  }
  function line(k,a,b,width,color){
    return k.beam(a,b,width,width,color);
  }
  function site(k,stage,cut){
    const showTrenches=stage>=1;
    deck(k,0,0,12.05,8.05,base+.14,base,'soil');
    const parts=showTrenches?
      [[-5.48,0,1.08,8],[5.48,0,1.08,8],[0,-3.47,9.87,1.08],[0,3.54,9.87,.94],
        [-1.94,0,3.99,4.34],[2.46,0,2.91,4.34]]:[[0,0,12.0,8.0]];
    const removeFront=showTrenches&&cut;
    for(const [x,z,width,depth] of parts){
      if(removeFront&&z>3)continue;
      const isInfill=showTrenches&&z===0&&Math.abs(x)<4;
      if(stage===3&&isInfill)continue;
      const material=isInfill?stage>=3?'gravel':'soil':'grass';
      const top=isInfill?stage>=3?-.255:-.30:grade;
      deck(k,x,z,width,depth,top,base+.14,'soil');
      deck(k,x,z,width,depth,top+.036,top,material);
    }
    if(stage===3){
      for(const [x,z,width,depth] of [[-2.0,.62,3.98,2.29],[-1.95,-1.98,3.98,.65],[1.30,0,1.02,4.35],[3.57,0,1.30,4.35]]){
        deck(k,x,z,width,depth,grade-.04,base+.14,'soil');
      }
      deck(k,2.45,.42,.49,4.57,-.72,-.82,'gravel');
      deck(k,-.91,-1.22,5.62,.49,-.71,-.81,'gravel');
    }
    const walk=stage>=18?'gravel':'soil';
    deck(k,4.92,2.94,1.95,1.64,grade+.073,grade+.038,walk);
    if(stage>=18)deck(k,0,-3.06,9.3,.52,grade+.065,grade+.036,'gravel');
    for(const [x,z,h] of [[-5.22,-3.17,.54],[5.09,-3.29,.55],[-5.35,2.98,.49]]){
      k.cylinder([x,grade+.09,z],.05,.26,'darkWood');
      k.sphere([x,grade+.24,z],h,'plant',[.96,.79,.83]);
    }
    if(stage===0){
      const corners=[[-4.43,-2.62],[4.43,-2.62],[4.43,2.62],[-4.43,2.62]];
      for(let i=0;i<corners.length;i++){
        const [x,z]=corners[i],[a,b]=corners[(i+1)%corners.length];
        k.box([x,-.01,z],[.10,.54,.10],'darkWood');
        line(k,[x,.14,z],[a,.14,b],.033,yellow);
      }
      k.box([-5.25,.18,2.48],[.10,.82,.10],'wood');
      k.box([-5.25,.42,2.48],[.14,.085,.14],clay);
      k.label('Výškový bod',[-5.25,.46,2.48],clay,'Známá výška mimo budoucí výkop. Podle ní se kontroluje dno výkopu, deska i hotová podlaha.');
      k.label('Vytyčený půdorys',[1.85,.14,2.62],sage,'Šňůra sleduje obrys modelového domu. Polohu skutečné stavby určuje vytyčení podle dokumentace.');
    }
    if(stage===1){
      k.label('Základová spára',[-4.39,-.76,1.75],clay,'Plocha na dně výkopu, kde nosný základ předává zatížení zemině.');
      k.label('Zemina mezi rýhami',[-1.95,-.18,.34],sage,'Rýhy jsou vyhloubené pod budoucími nosnými stěnami. Bližší líc zeminy je odříznutý.');
    }
  }
  function concreteBands(k){
    for(const x of rails){
      deck(k,x,0,.70,5.47,-.61,-.80,'concrete');
      for(let i=0;i<11;i++)deck(k,x,-2.50+i*.50,.39,.485,-.265,-.61,'concrete');
    }
    for(const z of [-2.64,2.64]){
      deck(k,0,z,9.52,.68,-.61,-.80,'concrete');
      for(let i=0;i<18;i++)deck(k,-4.24+i*.50,z,.482,.38,-.265,-.61,'concrete');
    }
  }
  const mainDrain=[[2.45,.14,-1.62],[2.45,-.58,-1.54],[2.45,-.60,-.92],[2.45,-.62,.92],[2.45,-.64,2.43],[2.45,-.72,3.72]];
  const branchDrain=[[-3.20,.12,-1.64],[-3.20,-.44,-1.64],[-3.05,-.50,-1.50],[-1.74,-.54,-1.16],[.73,-.60,-.95],[2.45,-.60,-.92]];
  function drainage(k,stage,reveal){
    const open=stage===3||reveal;
    for(const route of [mainDrain,branchDrain]){
      const [x,,z]=route[0];
      if(open){
        k.pipe(route,.105,'#b55f35',1,reveal);
        for(const [n,p] of route.entries()){
          if(n>1&&n<route.length-1)k.sphere(p,.119,'#a45231');
        }
      }else k.cylinder([x,.07,z],.10,.39,'#b26137');
    }
    const supply=[[-4.20,-.52,3.61],[-4,-.49,2.46],[-3.58,-.40,1.55],[-2.65,-.38,.26],[-2.41,.20,-.38]];
    if(open)k.pipe(supply,.059,C.cold,1,reveal);
    else k.cylinder([-2.41,.05,-.38],.057,.36,C.cold);
    if(stage===3||reveal){
      k.label('Odpad v hrdlové trubce',[2.45,-.58,2.55],clay,'Spád v modelu vede od domu ke kanalizaci. Sleduj výšku celé trasy, ne jen polohu vývodu.');
      k.label('Chránička přívodu vody',[-2.40,-.12,-.38],C.cold,'Prostupy je potřeba zkoordinovat s výztuží i s těsněním podlahy.');
    }
  }
  function steel(k,peek){
    const edge='#7e6351', metal='#53626a';
    for(let i=0;i<17;i++){
      const x=-4.25+i*.53;
      line(k,[x,-.064,-2.34],[x,-.064,2.38],.036,metal);
    }
    for(let i=0;i<11;i++){
      const z=-2.31+i*.465;
      line(k,[-4.31,-.033,z],[4.31,-.033,z],.033,metal);
    }
    for(const x of [-3.45,-1.30,1.83,3.45])for(const z of [-1.65,.17,1.63]){
      deck(k,x,z,.15,.13,-.084,-.217,peek?cover:'concrete');
    }
    for(const x of [-4.56,4.56])deck(k,x,0,.10,5.43,.05,-.25,edge);
    for(const z of [-2.70,2.70])deck(k,0,z,9.20,.09,.05,-.25,edge);
    k.label('Výztuž je nad podkladem',[-1.30,-.015,1.63],C.frame,'Ocel drží v poloze distanční podložky. Požadované krytí a přesahy udává výkres.');
    k.label('Bednění',[3.37,.05,2.73],clay,'Dočasná hrana určuje polohu a výšku čerstvého betonu v této etapě.');
  }
  function membrane(k,show){
    const material='#66526c';
    if(show){
      deck(k,0,0,9.06,5.34,.067,.039,material);
      deck(k,.01,2.12,8.93,1.04,.074,.069,'#77647f');
      line(k,[-4.47,.077,1.59],[4.47,.077,1.59],.018,'#ded1cd');
    }else{
      for(const x of rails)deck(k,x,0,.42,5.12,.062,.04,material);
    }
    for(const [x,z] of [[-3.20,-1.64],[2.45,-1.62],[-2.41,-.38]]){
      k.cylinder([x,.079,z],.173,.029,'#87698c');
    }
  }
  function blocks(k,x,z,length,alongZ,n=8){
    const row=.302, brickLength=.49;
    for(let j=0;j<n;j++){
      const offset=j%2?brickLength/2:0;
      const bottom=.075+j*row;
      for(let a=-length/2-offset;a<length/2;a+=brickLength){
        const l=Math.max(a,-length/2),r=Math.min(a+brickLength-.014,length/2);
        if(r-l<.025)continue;
        const mid=(l+r)/2;
        deck(k,alongZ?x:x+mid,alongZ?z+mid:z,alongZ?.31:r-l,alongZ?r-l:.31,bottom+.289,bottom,'brick');
      }
    }
  }
  function walls(k,phase,cut){
    const complete=phase>=8;
    if(!complete){
      blocks(k,0,-2.56,8.65,false,3);
      blocks(k,-4.40,0,4.92,true,3);
      blocks(k,4.40,0,4.92,true,3);
      blocks(k,.53,-.51,3.76,true,2);
      blocks(k,-3.57,2.52,1.61,false,3);
      blocks(k,3.57,2.52,1.61,false,3);
      k.label('Broušené keramické bloky',[-.7,.88,-2.51],clay,'Sousední řady mají přesazené svislé spáry. Tento dům má samostatnou izolaci zvenku.');
      k.label('První řada na zakládací maltě',[3.45,.11,2.52],sage,'Lože vyrovnává podklad. První výška a roh ovlivní všechny další řady.');
      return;
    }
    for(const [x,length] of [[-4,.76],[-.46,2.73],[3.82,1.13]])blocks(k,x,-2.56,length,false,8);
    deck(k,0,-2.56,8.79,.31,1.02,.08,'brick');
    deck(k,0,-2.56,8.79,.35,2.73,2.25,'concrete');
    blocks(k,-4.40,0,4.92,true,8);
    blocks(k,4.40,-1.16,2.55,true,8);
    blocks(k,4.40,1.97,.94,true,cut&&phase<11?4:8);
    blocks(k,.53,-1.28,2.40,true,8);
    for(const [x,w] of [[-3.90,.96],[.58,.51],[3.97,.87]]){
      blocks(k,x,2.52,w,false,cut?3:8);
    }
    if(!cut){
      deck(k,0,2.52,8.79,.32,2.75,2.30,'concrete');
      deck(k,-2.38,2.52,1.65,.31,.85,.08,'brick');
      deck(k,2.69,2.52,1.33,.31,.85,.08,'brick');
    }
    for(const x of rails)deck(k,x,0,.335,5.09,2.72,2.48,'concrete');
    for(const z of [-2.56,2.56])deck(k,0,z,8.80,.34,2.72,2.48,'concrete');
    for(const [x,w] of [[-2.37,4.04],[2.62,3.45]])deck(k,x,cut?-.55:0,w,cut?3.92:4.96,2.90,2.71,'concrete');
    deck(k,.38,-1.98,1.44,.95,2.90,2.71,'concrete');
    for(let n=0;n<12;n++){
      const y=.20+n*.225;
      deck(k,.37,2.12-n*.285,.85,.32,y+.10,y,'wood');
    }
    if(phase===8){
      k.label('Železobetonový strop',[2.61,2.87,1.47],C.frame,'Otvor po schodišti je vedený konstrukcí podle projektu.');
      k.label('Věnec',[-4.39,2.63,1.44],clay,'Ztužuje nosné stěny. Návrh určuje spojení se stropem a kotvení krovu.');
      k.label('Překlad nad oknem',[-2.95,2.37,-2.53],sage,'Přenáší zatížení mimo otvor, na navazující části stěny.');
    }
  }
  function roof(k,cut,labels){
    const ridge=5.43,eaves=3.10,run=4.78;
    for(const x of [-4.39,4.39]){
      deck(k,x,0,.28,5.56,3.14,2.91,'wood');
    }
    deck(k,0,0,.22,5.59,ridge+.08,ridge-.13,'darkWood');
    for(let n=0;n<9;n++){
      const z=-2.77+n*.692;
      for(const sign of [-1,1])line(k,[0,ridge,z],[sign*run,eaves,z],.134,'wood');
    }
    for(const sign of [-1,1]){
      const depth=cut?(sign>0?2.54:4.23):5.64;
      const z=-2.81+depth/2;
      k.box([sign*2.39,(ridge+eaves)/2+.13,z],[5.32,.047,depth],'#606d67').rotation.z=-sign*Math.atan2(ridge-eaves,run);
      for(let n=0;n<9;n++){
        const railZ=-2.77+n*.692;
        if(railZ>-2.81+depth)continue;
        line(k,[0,ridge+.15,railZ],[sign*4.77,eaves+.15,railZ],.045,'darkWood');
      }
      for(let row=0;row<12;row++){
        const u=(row+.46)/12,x=run*u,y=ridge+(eaves-ridge)*u;
        line(k,[sign*x,y+.18,-2.81],[sign*x,y+.18,-2.81+depth],.058,'wood');
        for(let tile=0;tile<Math.floor(depth/.254);tile++){
          const tileZ=-2.68+tile*.254;
          if(cut&&sign>0&&row>4&&tile>6)continue;
          const material=['#8c5444','#985945','#90503c'][((row+tile*2)%7)%3];
          k.box([sign*x,y+.245,tileZ],[.433,.062,.245],material).rotation.z=-sign*.454;
        }
      }
      line(k,[sign*4.83,3.13,-2.84],[sign*4.83,3.13,cut&&sign>0?1.12:2.84],.089,'roof');
    }
    if(labels){
      k.label('Krokve a pozednice',[-3.95,3.53,1.67],clay,'Krokve nesou plášť. Pozednice je dřevěný prvek, který předává síly do navržené podpory.');
      k.label('Taška, lať a kontralatě',[1.95,4.75,-1.29],sage,'Taška leží na lati. Kontralatě vedou po spádu a vymezují větraný prostor podle návrhu.');
      k.label('Doplňková hydroizolace',[3.38,3.91,-.92],C.cold,'Má zachytit a bezpečně svést vodu, která pronikne pod krytinu.');
    }
  }
  function envelope(k,cut,phase){
    if(phase>=11){
      const rear=-2.76;
      for(const [x,w] of [[-4.06,.81],[-.53,2.93],[3.85,1.20]]){
        deck(k,x,rear,w,.16,2.70,.29,cover);
      }
      deck(k,0,rear,8.82,.16,.91,.29,cover);
      deck(k,0,rear,8.82,.16,2.73,2.27,cover);
      deck(k,0,rear,8.87,.18,.34,.06,'#888879');
      deck(k,-4.65,0,.19,5.34,2.72,.34,cover);
      deck(k,4.62,-1.24,.19,2.72,2.72,.34,cover);
      if(!cut){
        deck(k,0,2.75,8.86,.19,2.78,2.30,cover);
        deck(k,2.80,2.75,1.45,.19,.82,.06,cover);
      }
    }
    if(!cut){
      M.windowAt(k,-2.27,1.23,2.59,1.65,2.21);
      M.windowAt(k,2.72,1.48,2.59,1.33,1.27);
    }
    M.windowAt(k,-2.99,1.61,-2.56,1.90,1.17);
    M.windowAt(k,1.89,1.61,-2.56,1.89,1.17);
    M.windowAt(k,4.4,1.29,.85,1.68,1.57,Math.PI/2);
    k.pipe([[4.85,3.15,-2.66],[4.77,3.09,-2.71],[4.67,2.91,-2.73],[4.62,.4,-2.73],[4.84,.12,-2.88]],.076,'roof');
    if(phase===10)k.label('Okno v otvoru',[1.88,1.58,-2.54],C.cold,'Spára musí spojit rám s obálkou domu. Skryté kotvení a uzávěry zkontroluj před začištěním.');
    if(phase===11)k.label('Kontaktní zateplení',[-4.65,1.38,1.76],clay,'Fasádní izolace navazuje u soklu a kolem rámů. V řezu je vidět odděleně od nosného zdiva.');
  }
  function partitions(k,phase){
    deck(k,1.72,-.99,.14,2.56,2.46,.07,'plaster');
    deck(k,3.55,-.43,.67,.14,2.46,.07,'plaster');
    deck(k,2.15,-.43,.79,.14,2.46,.07,'plaster');
    deck(k,2.88,-.43,.77,.14,2.46,2.10,'plaster');
    deck(k,-4.22,-.13,.052,4.90,2.39,.075,'plaster');
    if(phase===13)k.label('Uzavřená příčka koupelny',[1.72,1.32,-.23],sage,'Dutina s instalacemi se zaklopila po kontrole tras a výztuh pro vybavení.');
  }
  function heating(k,phase,reveal){
    deck(k,0,0,8.52,4.95,.162,.076,'insulation');
    if(phase===14||reveal){
      for(const center of [-2.46,2.62]){
        const points=[];
        for(let i=0;i<8;i++){
          const x=center-1.42+i*.38;
          const [a,b]=i%2===0?[-1.85,1.76]:[1.76,-1.85];
          points.push([x,.179,a],[x,.179,b]);
        }
        k.pipe(points,.035,center<0?'#ab583d':C.cold,1,reveal);
      }
    }
    if(phase===14){
      for(const y of [.48,.63]){
        line(k,[.56,y,-2.39],[1.23,y,-2.39],.051,y>.55?clay:C.cold);
      }
      k.label('Topné okruhy nad izolací',[-2.15,.18,1.49],clay,'Trubky zůstávají vidět před zkouškou a položením potěru.');
      k.label('Rozdělovač topení',[.90,.57,-2.34],C.cold,'Přívod a zpátečka propojují podlahové okruhy se soustavou.');
    }
    if(phase>=15)deck(k,0,0,8.52,4.95,.236,.163,'concrete');
    if(phase===15)k.label('Potěr bez krytiny',[-1.92,.239,1.53],sage,'Zakryl topné trubky. Stav a zbytková vlhkost se ověřují před položením krytiny.');
  }
  function finish(k,phase){
    if(phase>=16){
      deck(k,3.12,-1.66,1.42,1.48,.252,.237,'#548c91');
      deck(k,3.12,-2.35,1.42,.022,2.03,.236,'#548c91');
      line(k,[2.41,.263,-2.33],[3.82,.263,-2.33],.064,'#9cc0bf');
      deck(k,3.12,-1.97,.88,.14,.278,.252,'metal');
    }
    if(phase===16)k.label('Těsnění u sprchy',[3.37,.29,-2.24],C.fresh,'Páska v koutě a napojení odtoku musí fungovat před položením dlažby.');
    if(phase>=17){
      deck(k,-2.06,0,5.02,4.94,.274,.238,'wood');
      deck(k,2.40,0,3.95,4.94,.274,.238,'tile');
      deck(k,2.88,-.43,.77,.086,2.094,1.99,'wood');
      for(const x of [2.478,3.279]) deck(k,x,-.43,.060,.094,2.09,.274,'wood');
      deck(k,2.54,-.74,.073,.68,2.043,.283,'darkWood');
      k.box([2.57,1.12,-1.00],[.081,.031,.13],'metal');
      deck(k,3.25,-1.37,.47,.68,.67,.273,'porcelain');
      k.sphere([3.25,.693,-1.39],.21,'porcelain',[.97,.31,1.24]);
    }
    if(phase===17)k.label('Výška hotové podlahy',[2.55,.274,1.07],sage,'Dveře, práh a první stupeň navazují na hotový povrch, včetně krytiny.');
    if(phase===18)k.label('Chodník a sokl',[4.62,.073,2.97],C.cold,'Výška povrchu navazuje na sokl a práh. Konečný odtok se ověřuje podle návrhu terénu.');
    if(phase===19)k.label('Dokončený dům před nastěhováním',[-1.18,.296,.95],sage,'Při přejímce se ověřuje funkce vybavení a techniky a přebírají se záznamy o skrytých rozvodech.');
  }

  function inHouseServices(k,details){
    const ducts=[[3.09,2.43,-2.10],[2.50,2.44,-2.12],[-.43,2.44,-2.13],[-.56,2.44,-1.27],[-2.92,2.44,-1.27],[-2.92,2.44,.71]];
    const water=[[-2.41,.13,-.38],[-2.36,.18,-1.43],[1.87,.19,-1.43],[2.51,.19,-1.65],[2.72,.24,-1.72],[2.72,1.08,-1.72]];
    k.pipe(ducts,.09,C.fresh,1,details);
    k.pipe(water,.065,C.cold,1,details);
    k.pipe([[-2.06,.21,-1.22],[3.01,.22,-1.22],[3.01,.24,1.41],[3.01,1.45,1.41]],.037,C.power,1,details);
    if(details){
      k.label('Přívod vzduchu v podhledu',[-2.93,2.44,.71],C.fresh,'Vzduchotechnika potřebuje průchod pod stropem, přístup ke spojům a prostor pro navazující profese.');
      k.label('Vodovod před zakrytím',[2.72,.63,-1.72],C.cold,'Přívod je v modelu zvýrazněný. Zkoušky a skutečné vedení se dokumentují před zaklopením.');
    }
  }
  function build(state){
    const phase=Number(state.step??0),cut=Boolean(state.cut);
    const k=M.kit();
    site(k,phase,cut);
    if(phase>=2)concreteBands(k);
    if(phase>=3){
      const reveal=Boolean(state.reveal);
      if(phase===3||phase===4||reveal)drainage(k,phase,reveal);
      if(phase===4)steel(k,false);
      if(phase>=5){
        deck(k,0,0,9.11,5.36,.036,-.205,'concrete');
        if(!reveal&&phase<12)drainage(k,phase,false);
      }
      if(phase>=6)membrane(k,phase===6||phase===7);
      if(phase>=7)walls(k,phase,cut);
      if(phase>=9)roof(k,cut,phase===9);
      if(phase>=10)envelope(k,cut,phase);
      if(phase===12||phase>=13&&reveal)inHouseServices(k,true);
      if(phase>=13)partitions(k,phase);
      if(phase>=14)heating(k,phase,reveal);
      if(phase>=16)finish(k,phase);
    }
    if(phase===2)k.label('Pás pod nosnou stěnou',[4.39,-.64,2.01],C.frame,'Pás rozkládá zatížení stěny do podloží. Nad ním je ve výukovém modelu spodní stěna z betonových tvárnic.');
    if(phase===5)k.label('Podlahová deska',[1.43,.038,1.36],C.frame,'Deska na terénu tvoří rovinu podlahy. Nosné stěny tohoto modelu předávají zatížení do pásů.');
    if(phase===6){
      k.label('Spoj hydroizolačních pásů',[-.89,.086,1.60],'#70517b','V modelu jsou pásy na desce. Před zakrytím se kontroluje každý spoj včetně napojení u stěn.');
      k.label('Manžeta vývodu',[2.45,.113,-1.62],'#70517b','Manžeta napojuje prostup na izolační rovinu. Materiál a provedení řeší projekt a zvolený systém.');
    }
    const y=phase<7?-.16:phase<9?1.02:2.06;
    return {k,view:{width:phase>=7?16.2:15.5,target:[0,y,0],eye:[10.4,8.3,14.4],front:[.001,y+.19,15],background:'#eeebe1',floor:'#dbd7c9'}};
  }

  return {build,deck,line};
})();
