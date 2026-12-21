'use strict';

window.HouseModel = (() => {
  const T = window.HouseThree;
  const palette = {
    fresh: '#078b83', used: '#b84153', intake: '#217dc1', outlet: '#8b558a',
    transfer: '#e49d38', cold: '#217caf', hot: '#c23d30', drain: '#745451', power: '#9a5c14',
    frame: '#514947', structure: '#a15a28', amber: '#cd7924', water: '#2488c4', violet: '#804e99',
  };
  const names = {
    ivory: ['#ebe3d0', 'plaster', 1], plaster: ['#fbf2da','plaster',1],
    wood: ['#bc8b53','wood',1.8], darkWood: ['#8e653f','wood',1.5], concrete: ['#abaeab','stone',1.6],
    brick: ['#b86845','brick',1.5], soil: ['#8e6e52','soil',1.5], gravel: ['#787367','gravel',1.5],
    grass: ['#87915d','grass',2], insulation: ['#dfad5b','fiber',1.5], roof: ['#475462','metal',1],
    tile: ['#9facaa','tile',1], frame: ['#4c4540',null,1], cloud: ['#f8f2e7',null,1],
    metal: ['#adbabc',null,1], porcelain: ['#f5f2e7',null,1], sofa: ['#69817a','fiber',1.5],
    linen: ['#c5ad8a','fiber',1.5], plant: ['#627849',null,1], wire: [palette.power,null,1],
    glass: ['#9fc9d3',null,1],
  };
  const textures = new Map();
  function texture(kind, repeat) {
    const key = kind + ':' + repeat;
    if (textures.has(key)) return textures.get(key);
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = 128;
    const c = canvas.getContext('2d');
    c.fillStyle = '#e4dfd8';
    c.fillRect(0,0,128,128);
    let seed = 43;
    function random() {
      seed = (1664525*seed+1013904223)>>>0;
      return seed/4294967296;
    }
    const tone = (value,opacity) => 'rgba('+[value,value,value,opacity].join(',')+')';
    for (let i=0;i<980;i++) {
      const x=random()*128,y=random()*128;
      c.fillStyle=tone(i%3===0?255:73,.13+random()*.23);
      if (kind==='wood' || kind==='fiber') {
        c.fillRect(x,y,kind==='wood'?1+random()*30:1+random()*8,.5+random()*1.25);
      } else {
        const size=kind==='gravel'?2+random()*5:1+random()*2;
        c.fillRect(x,y,size,size);
      }
    }
    if (kind==='wood') for(let y=0;y<128;y+=24) {
      c.fillStyle=tone(40,.42); c.fillRect(0,y,128,1);
      const offset=(y*11)%112; c.fillRect(offset,y,1,24);
    }
    if (kind==='metal') for(let x=0;x<128;x+=22) {
      c.fillStyle=tone(35,.5);c.fillRect(x,0,2,128);
      c.fillStyle=tone(255,.72);c.fillRect(x+2,0,1.3,128);
    }
    if (kind==='brick') for(let y=0;y<128;y+=27) {
      c.fillStyle=tone(248,.65);c.fillRect(0,y,128,2);
      for(let x=(y/27%2)*30;x<128;x+=61)c.fillRect(x,y,2,27);
    }
    if (kind==='tile') for (let i=0;i<128;i+=32) {
      c.fillStyle=tone(250,.75);c.fillRect(i,0,1.9,128);c.fillRect(0,i,128,1.9);
    }
    const result = new T.CanvasTexture(canvas);
    result.wrapS=result.wrapT=T.RepeatWrapping;
    result.repeat.set(repeat,repeat);
    result.colorSpace=T.SRGBColorSpace;
    textures.set(key,result);
    return result;
  }
  function materials() {
    const cache=new Map();
    return (kind,opacity=1,reveal=false)=>{
      const key=kind+':'+opacity+':'+reveal;
      if(cache.has(key)) return cache.get(key);
      const [color,map,repeats]=names[kind] || [kind,null,1];
      const glass=kind==='glass';
      const material=new T.MeshStandardMaterial({
        color, map:map?texture(map,repeats):null,
        roughness:glass ? .13 : kind==='metal' ? .32 : .78,
        metalness:kind==='metal' ? .28 : 0,
        opacity:glass ? .28 : opacity,transparent:glass || opacity<1 || reveal,
        depthTest:!reveal,depthWrite:!glass&&opacity===1&&!reveal,
      });
      cache.set(key,material);
      return material;
    };
  }
  const v=p=>new T.Vector3(...p);
  function kit() {
    const group=new T.Group();
    const material=materials();
    const labels=[];
    const flows=[];
    function mesh(geo,kind,position,opacity=1,reveal=false) {
      const result=new T.Mesh(geo,material(kind,opacity,reveal));
      if(reveal)result.renderOrder=12;
      if(position) result.position.set(...position);
      result.castShadow=opacity===1&&kind!=='glass'&&!reveal;
      result.receiveShadow=true;
      group.add(result);
      return result;
    }
    function box(position,size,kind,opacity=1) {
      return mesh(new T.BoxGeometry(...size),kind,position,opacity);
    }
    function sphere(position,r,kind,scale=[1,1,1]) {
      const result=mesh(new T.SphereGeometry(r,16,10),kind,position);
      result.scale.set(...scale);
      return result;
    }
    function pipe(points,r,kind,opacity=1,reveal=false) {
      const curve=new T.CatmullRomCurve3(points.map(v),false,'centripetal');
      const result=mesh(new T.TubeGeometry(curve,Math.max(14,points.length*7),r,8,false),kind,null,opacity,reveal);
      return curve;
    }
    function directed(points,color,{radius=0.075,tube=true,animate=true,density=4,reveal=false}={}) {
      const path=tube?pipe(points,radius,color,reveal ? .96 : .74,reveal):new T.CatmullRomCurve3(points.map(v),false,'centripetal');
      for(let i=0;i<density;i++){
        const tip=mesh(new T.ConeGeometry(radius*1.28+.052,radius*2+.13,9),color,null,1,reveal);
        if(reveal)tip.renderOrder=13;
        tip.material.emissive=new T.Color(color);
        tip.material.emissiveIntensity=.20;
        tip.castShadow=false;
        flows.push({path,tip,start:(i+.45)/density,animate});
      }
      return path;
    }
    function beam(p,q,width,depth,kind) {
      const axis=v(q).sub(v(p));
      const object=box(p,[width,axis.length(),depth],kind);
      object.position.addScaledVector(axis,.5);
      object.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),axis.normalize());
      return object;
    }
    function cylinder(position,r,h,kind){
      return mesh(new T.CylinderGeometry(r,r,h,18),kind,position);
    }
    function slab(position,size,kind) { return box(position,size,kind); }
    function shape(points,depth,position,kind) {
      const s=new T.Shape();
      for(const [i,[x,y]] of points.entries()) i?s.lineTo(x,y):s.moveTo(x,y);
      s.closePath();
      return mesh(new T.ExtrudeGeometry(s,{depth,bevelEnabled:false}),kind,position);
    }
    function label(name,position,color=palette.frame,detail='') {
      labels.push({name,position:v(position),color,detail});
    }
    return {group,box,mesh,sphere,pipe,directed,beam,cylinder,slab,shape,label,labels,flows};
  }

  function windowAt(k,x,y,z,w,h,orientation=0,kind='wood') {
    // The local width runs along X. Rotate the assembled pieces for a side wall.
    const add=(a,b,c,ww,hh,dd,material,alpha=1)=>{
      const cos=Math.cos(orientation),sin=Math.sin(orientation);
      const item=k.box([x+a*cos+c*sin,y+b,z-a*sin+c*cos],[ww,hh,dd],material,alpha);
      item.rotation.y=orientation;
    };
    add(0,0,0,w-.08,h-.08,.032,'glass');
    for(const sign of [-1,1]){
      add(sign*w/2,0,0,.082,h+.08,.14,kind);
      add(0,sign*h/2,0,w+.08,.081,.14,kind);
    }
    add(0,0,0,.043,h,.10,kind);
    add(0,-h/2-.055,.035,w+.20,.06,.36,'concrete');
  }
  function rearWall(k) {
    // Real openings: separate bands and piers surround the two windows.
    const z=-2.56;
    k.box([0,.42,z],[9.2,.84,.29],'plaster');
    k.box([0,2.52,z],[9.2,.52,.29],'plaster');
    [[-4.25,.68],[-.65,3.04],[3.77,1.64]].forEach(([x,w])=>k.box([x,1.55,z],[w,1.43,.29],'plaster'));
    windowAt(k,-2.91,1.52,z,1.93,1.30);
    windowAt(k,1.9,1.52,z,2.04,1.30);
    k.box([0,3.46,z],[9.18,1.35,.27],'plaster');
  }
  function sideWall(k,x,amount=1) {
    const opacity=amount;
    const end=-1.42;
    k.box([x,1.38,end],[.32,2.77,2.33],'plaster',opacity);
    k.box([x,.49,.59],[.32,.97,1.68],'plaster',opacity);
    k.box([x,2.51,.59],[.32,.52,1.68],'plaster',opacity);
    if(amount===1) windowAt(k,x,1.54,.56,1.63,1.12,Math.PI/2);
    k.box([x,1.39,1.73],[.32,2.72,.59],'plaster',opacity);
    k.box([x,3.46,-1.28],[.28,1.37,2.56],'plaster',opacity);
  }
  function roof(k,cover=true) {
    for(let i=0;i<8;i++){
      const z=-2.74+i*.78;
      for(const sign of [-1,1]){
        k.beam([0,5.67,z],[sign*4.85,3.84,z],.145,.15,'wood');
      }
    }
    k.beam([0,5.65,-2.85],[0,5.65,2.89],.21,.26,'darkWood');
    if(cover){
      for(const sign of [-1,1]){
        const sheet=k.box([sign*2.45,4.82,-1.53],[5.35,.105,2.83],'roof');
        sheet.rotation.z=-sign*Math.atan(.38);
        const lip=k.box([sign*4.77,3.93,-1.49],[.19,.15,2.86],'frame');
        lip.rotation.z=-sign*.05;
      }
    }
  }
  function furniture(k,upper=true) {
    // Living room, kitchen, bathroom and the two upper rooms.
    k.box([-2.93,.035,.78],[2.65,.032,1.70],'linen');
    k.box([-3.04,.36,1.68],[2.16,.52,.77],'sofa');
    k.box([-3.04,.68,2.02],[2.17,.54,.19],'sofa');
    for(const x of [-4.02,-2.04])k.box([x,.54,1.68],[.20,.52,.77],'sofa');
    k.box([-2.96,.28,.62],[1.04,.09,.55],'wood');
    for(const x of [-3.35,-2.57])for(const z of [.43,.80])
      k.box([x,.14,z],[.06,.27,.06],'darkWood');
    k.box([-3.0,.48,-2.05],[2.0,.95,.53],'cloud');
    k.box([-3.0,1,-2.04],[2.08,.065,.62],'darkWood');
    for(const x of [-3.65,-3.03,-2.4])k.box([x,.53,-1.766],[.022,.70,.022],'ivory');
    k.box([-3.50,1.038,-2.04],[.52,.012,.39],'metal');
    k.box([1.62,.50,-1.38],[.81,.94,.46],'porcelain');
    k.sphere([1.62,1.012,-1.38],.23,'metal',[1.28,.08,.77]);
    k.beam([1.83,1.04,-1.57],[1.83,1.19,-1.57],.034,.034,'metal');
    k.box([1.83,1.188,-1.49],[.032,.03,.17],'metal');
    k.box([.89,.44,-.58],[.45,.76,.22],'porcelain');
    k.sphere([.89,.31,-.39],.27,'porcelain',[.85,.54,1.12]);
    k.box([1.94,.087,-2.13],[1.02,.16,.50],'porcelain');
    k.box([1.97,.78,-2.42],[1.06,1.48,.027],'glass');
    k.box([-4.15,.135,-.11],[.34,.27,.34],'ivory');
    k.sphere([-4.15,.45,-.11],.27,'plant',[.7,1.2,.75]);
    if(!upper) return;
    for(const [x,z] of [[-2.52,.75],[2.51,-.03]]){
      k.box([x,2.96,z],[1.47,.15,1.92],'darkWood');
      k.box([x,3.09,z],[1.41,.15,1.85],'cloud');
      k.box([x,3.20,z-.23],[1.42,.09,1.37],'linen');
      k.box([x,3.21,z+.63],[1.04,.12,.34],'porcelain');
      k.box([x,3.26,z+.93],[1.49,.51,.10],'wood');
    }
    k.box([3.47,3.13,-2.14],[.98,.59,.56],'wood');
  }
  function stairs(k) {
    for(let i=0;i<12;i++){
      const h=.23*(i+1),z=1.98-i*.254;
      k.box([.01,h-.058,z],[.82,.116,.27],'wood');
      if(i%3===0)k.box([-.46,h+.36,z],[.027,.71,.027],'metal');
    }
    k.beam([-.46,.93,2.10],[-.46,3.58,-.87],.045,.045,'darkWood');
  }
  function ground(k,kind='grass') {
    k.box([0,-.745,-.04],[11.3,.46,7.63],'soil');
    k.box([0,-.498,-.04],[11.3,.035,7.63],kind);
    k.box([0,-.479,2.99],[9.72,.027,.41],'gravel');
    for(const [x,z,s] of [[-5,-2.9,.45],[-4.88,2.92,.31],[4.92,2.97,.34],[5.12,-2.95,.42]]){
      k.sphere([x,-.42+s*.38,z],s,'plant',[.96,.88,1.10]);
    }
  }
  function foundations(k,kind=0) {
    if(kind===1){
      k.box([0,-.23,-.01],[9.25,.30,5.35],'concrete');
      k.box([0,-.41,-.01],[9.36,.10,5.48],'gravel');
      return;
    }
    for(const x of [-4.39,0,4.39]){
      k.box([x,-.36,0],[.62,.24,5.35],'concrete');
      k.box([x,-.196,0],[.28,.21,5.35],'concrete');
    }
    k.box([0,-.231,0],[8.65,.078,5.22],'gravel');
  }
  function house(k,{level=6,upper=true,covered=true,side=.84,items=true,partition=true,terrain=true,base=0}={}) {
    if(terrain) ground(k,level<3?'soil':'grass');
    if(level<1) return;
    foundations(k,base);
    if(level<2) return;
    k.box([0,-.115,0],[9.14,.13,5.30],'insulation');
    k.box([0,-.036,0],[9.12,.11,5.29],'concrete');
    if(level<3) return;
    rearWall(k);
    if(!upper){
      // Low cutaway exposes the actual ground-floor plan from above.
      for(const x of [-4.50,4.50])k.box([x,.51,0],[.275,1.03,5.1],'plaster');
    } else {
      sideWall(k,-4.5,side);sideWall(k,4.5,side);
    }
    k.box([-2.44,.028,0],[3.98,.050,4.91],'wood');
    k.box([2.31,.026,0],[4.31,.048,4.91],'tile');
    if(partition){
      // At the cut line, short returns leave doorways and transitions legible.
      k.box([.53,.61,-1.15],[.17,1.22,2.59],'plaster');
      k.box([2.52,.57,-.61],[1.33,1.16,.14],'plaster');
      k.box([2.22,.61,-1.98],[.14,1.23,1.14],'plaster');
      k.box([3.75,.50,-.65],[1.25,1.03,.15],'plaster');
      k.box([2.90,.063,-.61],[.66,.08,.18],'darkWood');
    }
    if(upper){
      k.box([-2.61,2.743,0],[3.80,.212,5.08],'concrete');
      k.box([2.53,2.743,0],[3.99,.212,5.08],'concrete');
      k.box([-.15,2.743,-1.88],[1.03,.212,1.32],'concrete');
      k.box([-2.61,2.866,0],[3.77,.035,5.06],'wood');
      k.box([2.53,2.866,0],[3.96,.035,5.06],'wood');
      stairs(k);
      if(partition) k.box([.47,3.46,-1.45],[.18,1.18,2.04],'plaster');
    }
    if(level>=4&&upper) roof(k,covered);
    if(items && level>=5) furniture(k,upper);
  }
  return {kit,house,ground,foundations,windowAt,furniture,palette};
})();
