'use strict';

window.HouseView = (() => {
  const T=window.HouseThree;
  const motion=window.matchMedia('(prefers-reduced-motion: reduce)');
  const up=new T.Vector3(0,1,0);
  let current;
  const controlsMarkup =
    '<div class="house-view-tools" aria-label="Ovládání 3D modelu">'+
    '<div class="house-view-turn"><button type="button" class="button" data-house-camera="left" aria-label="Otočit model doleva">↶</button>'+
    '<button type="button" class="button" data-house-camera="right" aria-label="Otočit model doprava">↷</button>'+
    '<button type="button" class="button" data-house-camera="near" aria-label="Přiblížit model">+</button>'+
    '<button type="button" class="button" data-house-camera="far" aria-label="Oddálit model">−</button></div>'+
    '<div class="house-view-presets"><button type="button" class="button" data-house-camera="home">Prostorový pohled</button>'+
    '<button type="button" class="button" data-house-camera="front">Zepředu</button>'+
    '<button type="button" class="button" data-house-camera="top">Shora</button></div></div>';
  function markup() {
    return '<div class="house-view" data-house-view hidden>'+
      '<div class="house-view-canvas" data-house-canvas aria-label="Interaktivní prostorový model">'+
      '<div class="house-view-anchors" data-house-anchors aria-hidden="true"></div>'+
      '<span class="house-view-tag">Výukový 3D model</span></div>'+
      controlsMarkup+'<div class="house-view-points" data-house-points></div></div>';
  }

  function disposeContent(root) {
    if(!root) return;
    const mats=new Set();
    root.traverse(object=>{
      object.geometry?.dispose();
      if(object.material) mats.add(object.material);
    });
    for(const material of mats)material.dispose();
    root.removeFromParent();
  }

  function init(pane,host,build,usesGraph) {
    const viewport=host.querySelector('[data-house-canvas]');
    const anchors=host.querySelector('[data-house-anchors]');
    const points=host.querySelector('[data-house-points]');
    const renderer=new T.WebGLRenderer({antialias:true,alpha:false});
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1,1.65));
    renderer.setClearColor('#e8e4da',1);
    renderer.toneMapping=T.ACESFilmicToneMapping;
    renderer.toneMappingExposure=1.28;
    renderer.shadowMap.enabled=true;
    renderer.shadowMap.type=T.PCFShadowMap;
    renderer.shadowMap.autoUpdate=false;
    viewport.prepend(renderer.domElement);
    renderer.domElement.setAttribute('aria-hidden','true');
    const scene=new T.Scene();
    scene.add(new T.HemisphereLight('#fff6df','#8193a6',2.30));
    const key=new T.DirectionalLight('#fff0d6',2.75);
    key.position.set(-5.4,11,8.5);
    key.castShadow=true;
    key.shadow.mapSize.set(1024,1024);
    Object.assign(key.shadow.camera,{left:-10,right:10,top:9,bottom:-9,near:.4,far:30});
    key.shadow.normalBias=.027;
    key.shadow.bias=-.0002;
    scene.add(key);
    const fill=new T.DirectionalLight('#c3d6ff',1.14);
    fill.position.set(6,5,-5);
    scene.add(fill);
    const floor=new T.Mesh(new T.PlaneGeometry(200,200),new T.MeshStandardMaterial({color:'#dedbd2',roughness:1}));
    floor.rotation.x=-Math.PI/2;
    floor.position.y=-1.021;
    floor.receiveShadow=true;
    scene.add(floor);
    const camera=new T.OrthographicCamera(-7.3,7.3,5,-5,.1,95);
    const orbit=new T.OrbitControls(camera,renderer.domElement);
    orbit.minZoom=.72;
    orbit.maxZoom=3.0;
    orbit.maxPolarAngle=Math.PI*.509;
    orbit.minPolarAngle=.009;
    orbit.enableDamping=false;
    orbit.enablePan=false;
    orbit.rotateSpeed=.68;
    orbit.zoomSpeed=.62;
    orbit.mouseButtons.RIGHT=null;
    renderer.domElement.addEventListener('wheel',event=>{
      if(!event.ctrlKey && !event.metaKey) event.stopImmediatePropagation();
    },{capture:true});
    host.hidden=false;
    pane.classList.add('house-has-model');
    pane.classList.toggle('house-has-graph',usesGraph);
    let state,view,objects=[],flows=[],pin,selected=-1,inView=false,dirty=true,raf=0,pending,last=0;
    const projected=new T.Vector3();
    const tangent=new T.Vector3();

    function fit() {
      const w=viewport.clientWidth,h=viewport.clientHeight;
      if(!w||!h||!view) return;
      const width=view.width*(w<480?1.12:1);
      const vertical=width*h/w;
      renderer.setSize(w,h,false);
      Object.assign(camera,{left:-width/2,right:width/2,top:vertical/2,bottom:-vertical/2});
      camera.updateProjectionMatrix();
      dirty=true;
      request();
    }
    function reframe(kind) {
      if(!view) return;
      const focus=new T.Vector3(...view.target);
      const span=view.width;
      const presets={
        home:view.eye, front:view.front ?? [focus.x+.025,focus.y+2.6,focus.z+span],
        top:[focus.x,focus.y+span,focus.z+.08],
      };
      orbit.target.copy(focus);
      camera.position.set(...presets[kind]);
      camera.zoom=1;
      camera.updateProjectionMatrix();
      selected=-1;
      paintSelection();
      orbit.update();
      fit();
    }
    function request() {
      if(!raf)raf=requestAnimationFrame(draw);
    }
    function paintSelection() {
      for(const button of points.querySelectorAll('button')){
        button.setAttribute('aria-pressed',String(Number(button.dataset.housePoint)===selected));
      }
    }
    function setupPoints(labels) {
      anchors.replaceChildren();
      points.replaceChildren();
      objects=labels.map((label,i)=>{
        const anchor=document.createElement('span');
        anchor.textContent=String(i+1);
        anchor.className='house-view-anchor';
        anchor.style.setProperty('--pin',label.color);
        anchors.append(anchor);
        const point=document.createElement('button');
        point.type='button';
        point.className='house-view-point';
        point.dataset.housePoint=String(i);
        point.style.setProperty('--pin',label.color);
        point.setAttribute('aria-pressed','false');
        const index=document.createElement('span');
        index.textContent=String(i+1);
        const name=document.createElement('span');
        name.textContent=label.name;
        if(label.detail) {
          const detail=document.createElement('small');
          detail.textContent=label.detail;
          name.append(detail);
        }
        point.append(index,name);
        points.append(point);
        return {...label,anchor};
      });
    }
    function placePoints() {
      const w=viewport.clientWidth,h=viewport.clientHeight;
      const already=[];
      for(const [i,label] of objects.entries()){
        projected.copy(label.position).project(camera);
        const x=(projected.x+1)*w/2,y=(1-projected.y)*h/2;
        const show=projected.z>=-1&&projected.z<=1&&x>17&&x<w-17&&y>16&&y<h-17;
        const overlap=already.some(([ax,ay])=>Math.hypot(ax-x,ay-y)<30);
        label.anchor.hidden=!show||(overlap&&selected!==i);
        if(!label.anchor.hidden)already.push([x,y]);
        label.anchor.style.transform='translate('+x+'px,'+y+'px) translate(-50%,-50%)';
        label.anchor.dataset.selected=String(selected===i);
      }
    }
    function moveFlow(time,animate) {
      for(const {path,tip,start,animate:enabled} of flows){
        const position=(start+(animate&&enabled?(time*.000109)%1:0))%1;
        path.getPointAt(position,tip.position);
        path.getTangentAt(position,tangent);
        tip.quaternion.setFromUnitVectors(up,tangent.normalize());
      }
    }
    function rebuild(values) {
      const model=build(values);
      const earlier=view;
      view=model.view;
      renderer.setClearColor(view.background ?? '#e8e4da');
      renderer.toneMappingExposure=view.exposure??1.28;
      floor.material.color.set(view.floor ?? '#dedbd2');
      disposeContent(state);
      state=model.k.group;
      scene.add(state);
      flows=model.k.flows;
      selected=-1;
      if(pin){pin.removeFromParent();pin.geometry.dispose();pin.material.dispose();pin=null;}
      setupPoints(model.k.labels);
      if(!earlier || earlier.eye.some((coordinate,index)=>coordinate!==view.eye[index]))reframe('home');
      else{
        const shift=new T.Vector3(...view.target).sub(new T.Vector3(...earlier.target));
        camera.position.add(shift);
        orbit.target.add(shift);
        orbit.update();
        fit();
      }
      renderer.shadowMap.needsUpdate=true;
    }
    function draw(time) {
      raf=0;
      if(!host.isConnected)return;
      if(pending&&time-last>30){
        const values=pending;pending=null;
        try {
          rebuild(values);
        } catch (error) {
          showFallback(error);
          return;
        }
        dirty=true;
      }
      const animate=inView&&!motion.matches&&!document.hidden&&flows.length>0;
      if(dirty||(animate&&time-last>=30)){
        moveFlow(time,animate);
        renderer.render(scene,camera);
        placePoints();
        last=time;
        dirty=false;
      }
      if(animate||pending)request();
    }
    const observer=new ResizeObserver(fit);
    observer.observe(viewport);
    const visibility=new IntersectionObserver(([entry])=>{
      inView=entry.isIntersecting;
      dirty=true;
      request();
    });
    visibility.observe(viewport);
    orbit.addEventListener('change',()=>{dirty=true;request();});
    function action(event) {
      const preset=event.target.closest('[data-house-camera]')?.dataset.houseCamera;
      const point=event.target.closest('[data-house-point]')?.dataset.housePoint;
      if(preset){
        if(preset==='left'||preset==='right'){
          camera.position.sub(orbit.target).applyAxisAngle(up,preset==='left'?-.39:.39).add(orbit.target);
          orbit.update();
        }else if(preset==='near'||preset==='far'){
          const ratio=preset==='near'?1.2:1/1.2;
          camera.zoom=Math.max(orbit.minZoom,Math.min(orbit.maxZoom,camera.zoom*ratio));
          camera.updateProjectionMatrix();
          orbit.update();
        }else reframe(preset);
        dirty=true;request();
      }
      if(point!==undefined && objects[Number(point)]){
        const label=objects[Number(point)];
        selected=Number(point);
        if(!pin){
          pin=new T.Mesh(new T.SphereGeometry(.12,12,8),new T.MeshBasicMaterial({depthTest:false}));
          pin.renderOrder=10;
          scene.add(pin);
        }
        pin.position.copy(label.position);
        pin.material.color.set(label.color);
        const target=orbit.target.clone().lerp(label.position,.50);
        camera.position.add(target.clone().sub(orbit.target));
        orbit.target.copy(target);
        orbit.update();
        camera.zoom=Math.max(1.34,camera.zoom);
        camera.updateProjectionMatrix();
        paintSelection();
        dirty=true;request();
      }
    }
    host.addEventListener('click',action);
    const instance={
      pane,
      update(values){pending=values;request();},
      stop(){
        cancelAnimationFrame(raf);
        observer.disconnect();
        visibility.disconnect();
        host.removeEventListener('click',action);
        renderer.domElement.removeEventListener('webglcontextlost',lost);
        orbit.dispose();
        disposeContent(state);
        disposeContent(floor);
        disposeContent(pin);
        renderer.dispose();
        renderer.forceContextLoss();
        renderer.domElement.remove();
      },
    };
    function showFallback(error){
      host.hidden=true;
      pane.classList.remove('house-has-model','house-has-graph');
      if(current===instance)current=null;
      instance.stop();
      if(error)console.warn('3D model není v tomto prohlížeči dostupný.',error.message);
    }
    function lost(event){
      event.preventDefault();
      showFallback();
    }
    renderer.domElement.addEventListener('webglcontextlost',lost);
    return instance;
  }

  function sync() {
    const selector='[data-house-model],[data-course-model]';
    const pane=document.querySelector('[data-house-model] [data-house-view],[data-course-model] [data-house-view]')?.closest(selector);
    if(current?.pane===pane)return;
    current?.stop();
    current=null;
    if(!pane)return;
    const host=pane.querySelector('[data-house-view]');
    try {
      const course=pane.dataset.courseModel;
      const name=course ?? pane.dataset.houseModel;
      const models=course ? window.CourseModels : window.HouseScenes;
      const controls=course ? models : window.HouseVisuals;
      current=init(pane,host,values=>models.build(name,values),Boolean(models.usesGraph?.has(name)));
      current.update(controls.read(pane));
    } catch (error) {
      host.hidden=true;
      pane.classList.remove('house-has-model','house-has-graph');
      console.warn('3D model není v tomto prohlížeči dostupný.',error.message);
    }
  }
  return {markup,sync,update:(pane,values)=>{if(current?.pane===pane)current.update(values);}};
})();
