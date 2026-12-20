'use strict';

window.CourseObjects = (() => {
  const T=window.HouseThree;
  const stone='#a5a297', rail='#c5cbbe', asphalt='#414b50';
  const blue='#277b91', aqua='#60d8ed', amber='#e69b35', chalk='#f2ebd5';
  const vector=point=>new T.Vector3(...point);
  const clamp=value=>Math.max(0,Math.min(1,value));
  const mix=(a,b,t)=>a+(b-a)*t;

  function surface(k,points,color,options={}) {
    const geometry=new T.BufferGeometry().setFromPoints(points.map(vector));
    geometry.computeVertexNormals();
    const material=new T.MeshStandardMaterial({color,side:T.DoubleSide,roughness:.88,...options});
    const mesh=new T.Mesh(geometry,material);
    mesh.receiveShadow=!options.transparent;
    mesh.renderOrder=options.transparent?2:0;
    k.group.add(mesh);
    return mesh;
  }
  function quad(k,a,b,c,d,color,options) {
    return surface(k,[a,b,c,a,c,d],color,options);
  }
  function span(k,a,b,r,color) {
    return k.beam(a,b,r,r,color);
  }
  function view(width=15.4,eye=[9,7,10],target=[0,1.05,0]) {
    return {width,eye,target,front:[target[0]+.001,target[1]+.05,target[2]+16],background:'#e7ecea',floor:'#d4dcd7'};
  }
  function craft(k,position,heading=0,scale=1,kind='boat') {
    const [x,y,z]=position;
    const sub=window.HouseModel.kit();
    if(kind==='plane'){
      const fuselage=sub.mesh(new T.SphereGeometry(1,20,10),chalk,[0,.02,0]);
      fuselage.scale.set(.62,.10,.10);
      for(const side of [-1,1]){
        quad(sub,[-.21,.029,0],[.19,.027,0],[.02,.04,side*.73],[-.18,.038,side*.69],chalk);
        quad(sub,[-.18,.041,side*.68],[.03,.043,side*.68],[.02,.043,side*.74],[-.18,.041,side*.71],'#2f6579');
      }
      sub.box([-.44,.035,0],[.24,.035,.50],chalk);
      sub.box([-.45,.11,0],[.16,.19,.042],'#2f6579');
      sub.mesh(new T.SphereGeometry(1,12,8),'#33849c',[.12,.088,0]).scale.set(.22,.067,.078);
      sub.cylinder([.51,.025,0],.115,.035,'#384a53').rotation.z=Math.PI/2;
      sub.cylinder([.14,-.095,-.16],.06,.044,'#2d3940').rotation.x=Math.PI/2;
      sub.cylinder([.14,-.095,.16],.06,.044,'#2d3940').rotation.x=Math.PI/2;
    }else{
      const rim=[[-.84,-.29],[.29,-.32],[.68,-.25],[.96,0],[.68,.25],[.29,.32],[-.84,.29]];
      for(let i=0;i<rim.length;i++){
        const [a,b]=rim[i], [c,d]=rim[(i+1)%rim.length];
        quad(sub,[a,.16,b],[c,.16,d],[c*.91,-.14,d*.68],[a*.91,-.14,b*.68],'#1b4c63');
        surface(sub,[[0,.163,0],[a,.163,b],[c,.163,d]],chalk);
        span(sub,[a,.166,b],[c,.166,d],.025,'#ede5cf');
      }
      sub.box([-.20,.26,0],[.61,.21,.45],'#ede8d5');
      sub.box([-.20,.375,0],[.66,.08,.51],amber);
      sub.box([.108,.29,0],[.036,.10,.39],'#2d586b');
      for(const zEdge of [-.23,.23]) sub.box([-.18,.29,zEdge],[.36,.082,.021],'#2d586b');
      sub.cylinder([-.32,.49,0],.012,.16,rail);
      sub.box([-.81,.22,0],[.10,.14,.12],asphalt);
    }
    sub.group.position.set(x,y,z);
    sub.group.rotation.y=heading;
    sub.group.scale.setScalar(scale);
    k.group.add(sub.group);
    return sub.group;
  }
  function runway(k,x,z,y,length=3.15,width=.54) {
    k.box([x,y,z],[length,.021,width],asphalt);
    for(const edge of [-1,1]){
      k.box([x,y+.015,z+edge*(width/2-.034)],[length-.07,.006,.02],chalk);
      for(let i=0;i<5;i++){
        k.box([x+edge*(length/2-.16),y+.015,z+(i-2)*width*.123],[.16,.006,.028],chalk);
      }
    }
    for(let i=-5;i<=5;i++)k.box([x+i*length/13,y+.015,z],[.10,.006,.023],chalk);
    k.box([x+.45,y-.004,z+width/2+.24],[.14,.022,.49],asphalt);
    k.box([x+.71,y-.004,z+width/2+.48],[.94,.022,.48],asphalt);
    k.box([x+.86,y+.09,z+width/2+.57],[.28,.19,.18],'#d2d0b6');
    k.box([x+1.00,y+.16,z+width/2+.66],[.20,.31,.16],'#aeafb0');
    k.box([x+1.00,y+.32,z+width/2+.66],[.24,.10,.20],'#49788b');
  }
  function water(k,x,z,width,length,y,base,color=blue,filled=true) {
    if(filled&&y>base) k.box([x,(y+base)/2,z],[width,y-base,length],color,.54);
    const options={transparent:true,opacity:.91,depthWrite:false,roughness:.36};
    const surface=quad(k,[x-width/2,y,z-length/2],[x-width/2,y,z+length/2],[x+width/2,y,z+length/2],[x+width/2,y,z-length/2],color,options);
    surface.renderOrder=3;
    for(let i=0;i<27;i++){
      const u=((i*43)%109)/109, v=((i*29+6)%113)/113;
      const x0=x+(u-.48)*(width-.14), z0=z+(v-.50)*(length-.12);
      const r=Math.min(width*.13,.60);
      const ripple=span(k,[x0-r/2,y+.016,z0],[x0+r/2,y+.016,z0],.012,i%3?'#549eac':'#8fc5c8');
      ripple.castShadow=false;
    }
  }
  return {surface,quad,span,view,vector,clamp,mix,craft,runway,water,stone,rail,asphalt,blue,aqua,amber,chalk};
})();
