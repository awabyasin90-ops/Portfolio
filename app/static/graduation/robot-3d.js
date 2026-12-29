import * as THREE from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';

let currentView='placement-viewport';
let mount=document.getElementById(currentView);
const status=document.getElementById('robot-status');
const scene=new THREE.Scene();
scene.background=new THREE.Color(0x151515);
const camera=new THREE.PerspectiveCamera(38,1,1,3500);
const robot=new THREE.Group();scene.add(robot);
const renderer=new THREE.WebGLRenderer({antialias:true,alpha:false});
renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2));
renderer.outputColorSpace=THREE.SRGBColorSpace;
renderer.shadowMap.enabled=true;
renderer.shadowMap.type=THREE.PCFSoftShadowMap;
mount.append(renderer.domElement);
const controls=new OrbitControls(camera,renderer.domElement);
controls.enableDamping=true;controls.dampingFactor=.1;
controls.minDistance=210;controls.maxDistance=900;
controls.enablePan=false;
let following=true,cameraGoal=new THREE.Vector3(-390,275,-390);
const motionCameraOffset=new THREE.Vector3(0,680,.01);
let focusHeight=110,focusGoal=new THREE.Vector3(0,112,0);
camera.position.copy(cameraGoal);controls.target.copy(focusGoal);
controls.addEventListener('start',()=>{following=false;if(currentView==='robot-viewport')document.querySelector('.motion-viewport-wrap')?.classList.add('is-orbiting')});
scene.add(new THREE.HemisphereLight(0xffffff,0x202532,2.2));
const key=new THREE.DirectionalLight(0xfff6ec,3.8);
key.position.set(-220,430,-250);key.castShadow=true;key.shadow.mapSize.set(2048,2048);
Object.assign(key.shadow.camera,{left:-430,right:430,top:430,bottom:-430,near:1,far:1100});
scene.add(key);
const rim=new THREE.DirectionalLight(0x9bb2c2,2.4);rim.position.set(220,320,270);scene.add(rim);
const underFill=new THREE.DirectionalLight(0xe6edf4,3.2);
underFill.position.set(-110,-240,-110);underFill.visible=false;scene.add(underFill);
const floor=new THREE.Mesh(new THREE.PlaneGeometry(3000,3000),new THREE.MeshStandardMaterial({color:0x111111,roughness:1}));
floor.rotation.x=-Math.PI/2;floor.position.y=-1;floor.receiveShadow=true;scene.add(floor);
const motionGrid=new THREE.GridHelper(3000,75,0x7a8791,0x47525a);
motionGrid.position.y=.1;motionGrid.material.transparent=true;motionGrid.material.opacity=.56;
motionGrid.visible=false;scene.add(motionGrid);

const modelParts=[];
try{
 const gltf=await new GLTFLoader().loadAsync(new URL('./placement-assets/graduation-preview.glb',import.meta.url).href);
 robot.add(gltf.scene);
 gltf.scene.traverse(o=>{
  if(o.isMesh){o.castShadow=true;o.receiveShadow=true;
   const mats=Array.isArray(o.material)?o.material:[o.material];
   o.material=mats.length===1?mats[0].clone():mats.map(m=>m.clone());
   const arr=Array.isArray(o.material)?o.material:[o.material];
   arr.forEach(m=>{m.side=THREE.DoubleSide;m.roughness=.79});
   o.userData.assembledPosition=o.position.clone();modelParts.push(o);
  }
 });
 status.textContent='Source CAD guided by finished photos · reconstructed wheels and visible hardware · drag to inspect.';
}catch(e){status.textContent='The model could not load. Open this page through the local web address.';console.error(e)}

const bodyMat=new THREE.MeshStandardMaterial({color:0x191b1d,roughness:.72});
const rollerMat=new THREE.MeshStandardMaterial({color:0x464b50,roughness:.86});
const metal=new THREE.MeshStandardMaterial({color:0xc6ccd0,metalness:.68,roughness:.3});
const hubFace=new THREE.MeshStandardMaterial({color:0xd7dcdf,metalness:.38,roughness:.34,emissive:0x343434,emissiveIntensity:.2});
const edgeMetal=new THREE.MeshStandardMaterial({color:0x899398,metalness:.65,roughness:.35});
const rollerCap=new THREE.MeshStandardMaterial({color:0xd4d7d4,roughness:.65});
const hubRecess=new THREE.MeshStandardMaterial({color:0x657077,metalness:.5,roughness:.42,side:THREE.DoubleSide});
const warm=new THREE.MeshStandardMaterial({color:0xff9b65,emissive:0x301309,roughness:.5});
const dark=new THREE.MeshStandardMaterial({color:0x171a1d,roughness:.78});
const wheels=[],motorParts=[];
// Robot coordinates +X forward, +Y left, +Z up map to Three:
// front -world Z, left -world X, up +world Y.
const stations=[
 {id:'FL',x:-91,z:-95,hand:-1},{id:'FR',x:91,z:-95,hand:1},
 {id:'RR',x:91,z:95,hand:-1},{id:'RL',x:-91,z:95,hand:1}
];
stations.forEach((s,i)=>{
 const sign=Math.sign(s.x);
 const motor=new THREE.Mesh(new THREE.CylinderGeometry(11,11,38,24),metal);
 motor.rotation.z=Math.PI/2;motor.position.set(sign*66,40,s.z);motor.castShadow=true;robot.add(motor);motorParts.push(motor);
 const encoder=new THREE.Mesh(new THREE.CylinderGeometry(8,8,8,20),dark.clone());
 encoder.rotation.z=Math.PI/2;encoder.position.set(sign*45,40,s.z);encoder.castShadow=true;robot.add(encoder);motorParts.push(encoder);
 const shaft=new THREE.Mesh(new THREE.CylinderGeometry(4,4,18,16),edgeMetal.clone());
 shaft.rotation.z=Math.PI/2;shaft.position.set(sign*86,40,s.z);robot.add(shaft);motorParts.push(shaft);
 const wheel=new THREE.Group();wheel.name='wheel-'+s.id;wheel.position.set(s.x,40,s.z);robot.add(wheel);wheels.push(wheel);
 wheel.userData.assembledPosition=wheel.position.clone();
 const core=new THREE.Mesh(new THREE.CylinderGeometry(29,29,35,40),bodyMat.clone());
 core.rotation.z=Math.PI/2;wheel.add(core);core.castShadow=true;
 const hub=new THREE.Mesh(new THREE.CylinderGeometry(23.5,23.5,38,48),hubFace.clone());
 hub.rotation.z=Math.PI/2;wheel.add(hub);hub.castShadow=true;
 for(const face of [-1,1]){
  // The finished side photographs show a silver fan-cast face, rather than
  // open straight spokes. These shallow swept recesses keep that silhouette.
  for(let k=0;k<8;k++){
   const a=k*Math.PI/4;
   const point=(r,angle)=>[r*Math.cos(angle),r*Math.sin(angle)];
   const p0=point(5.5,a),p1=point(13,a+.10),p2=point(20,a+.34);
   const p3=point(20,a+.48),p4=point(13,a+.27),p5=point(5.5,a+.18);
   const groove=new THREE.Shape();groove.moveTo(...p0);
   groove.quadraticCurveTo(...p1,...p2);groove.lineTo(...p3);
   groove.quadraticCurveTo(...p4,...p5);groove.closePath();
   const recess=new THREE.Mesh(new THREE.ShapeGeometry(groove),hubRecess.clone());
   recess.rotation.y=face*Math.PI/2;recess.position.x=face*19.08;wheel.add(recess);
  }
  const ring=new THREE.Mesh(new THREE.TorusGeometry(23.5,1.2,8,48),edgeMetal.clone());
  ring.rotation.y=Math.PI/2;ring.position.x=face*19.1;wheel.add(ring);
  for(let k=0;k<10;k++){
   const a=k*2*Math.PI/10;
   const bolt=new THREE.Mesh(new THREE.SphereGeometry(.8,8,6),edgeMetal.clone());
   bolt.position.set(face*19.75,22.6*Math.sin(a),22.6*Math.cos(a));wheel.add(bolt);
  }
  const bore=new THREE.Mesh(new THREE.CylinderGeometry(3.2,3.2,.8,24),dark.clone());
  bore.rotation.z=Math.PI/2;bore.position.x=face*19.6;wheel.add(bore);
 }
 const axle=new THREE.Mesh(new THREE.CylinderGeometry(3.5,3.5,40,18),dark.clone());
 axle.rotation.z=Math.PI/2;wheel.add(axle);
 for(let k=0;k<9;k++){
  const angle=k*2*Math.PI/9;
  const tangent=new THREE.Vector3(0,Math.cos(angle),-Math.sin(angle));
  const axis=new THREE.Vector3(s.hand*.71,tangent.y*.71,tangent.z*.71).normalize();
  const barrel=[[-15,4.8],[-13,6.3],[-9,7.6],[0,8],[9,7.6],[13,6.3],[15,4.8]];
  const roller=new THREE.Mesh(new THREE.LatheGeometry(barrel.map(([y,r])=>new THREE.Vector2(r,y)),18),rollerMat.clone());
  roller.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),axis);
  roller.position.set(0,33*Math.sin(angle),33*Math.cos(angle));roller.castShadow=true;wheel.add(roller);
  for(const endSign of [-1,1]){
   const cap=new THREE.Mesh(new THREE.CylinderGeometry(4.9,4.9,1.6,16),rollerCap.clone());
   cap.quaternion.copy(roller.quaternion);
   cap.position.copy(roller.position).addScaledVector(axis,endSign*15.4);wheel.add(cap);
   const pin=new THREE.Mesh(new THREE.CylinderGeometry(2.2,2.2,2,12),edgeMetal.clone());
   pin.quaternion.copy(roller.quaternion);
   pin.position.copy(roller.position).addScaledVector(axis,endSign*16.8);wheel.add(pin);
  }
 }
});
motorParts.forEach(p=>p.userData.assembledPosition=p.position.clone());
function partName(o){
 let p=o;while(p&&p!==robot){const n=p.name||'';
  if(n.startsWith('roof-shell')||n.startsWith('roof-window'))return 'roof-shell';
  if(n.startsWith('front-nose'))return 'front-nose';
  if(n.startsWith('lower-frame'))return 'lower-frame';
  if(['main-deck','battery-support'].includes(n))return n;
  if(n.startsWith('power-cell')||n.startsWith('power-holder'))return 'batteries';
  if(n.startsWith('power-bms'))return 'bms';
  if(n.startsWith('power-boost'))return 'boost';
  if(n.startsWith('power-buck'))return 'buck';
  if(n.startsWith('power-charge'))return 'charger';
  if(n.startsWith('power-voltage'))return 'voltage';
  if(n.startsWith('power-switch'))return 'switch';
  if(n.startsWith('control-arduino'))return 'arduino';
  if(n.startsWith('control-shield'))return 'shield';
  if(n.startsWith('compute-pi'))return 'pi';
  if(n.startsWith('compute-cooler'))return 'cooler';
  if(n.startsWith('rear-acrylic')||n.startsWith('rear-post'))return 'shelf';
  if(n.startsWith('wiring-'))return 'cables';
  if(n.startsWith('fastener-'))return 'fasteners';
  if(n.startsWith('lidar-'))return 'lidar';
  p=p.parent;
 }return '';
}
let selected=window.selectedRobotPart||'';
const focusBox=new THREE.Box3Helper(new THREE.Box3(),0xff9b65);
focusBox.material.transparent=true;focusBox.material.opacity=.78;
focusBox.visible=false;scene.add(focusBox);
const outlinedParts=new Set(['bms','boost','buck','charger','voltage','switch','arduino','shield','pi','cooler','lidar']);
function updateFocusBox(){
 const box=focusBox.box;box.makeEmpty();
 if(!outlinedParts.has(selected)){focusBox.visible=false;return}
 robot.updateMatrixWorld(true);
 modelParts.forEach(o=>{if(partName(o)===selected)box.expandByObject(o)});
 focusBox.visible=!box.isEmpty();
}
function highlight(){
 const powerGroups=['battery-support','batteries','bms','boost','buck','charger','voltage','switch'];
 const power=powerGroups.includes(selected);
 const control=['arduino','shield'].includes(selected);
 const compute=['shelf','pi','cooler','cables'].includes(selected);
 const interior=power||control||compute||selected==='motors';
 modelParts.forEach(o=>{
  const id=partName(o),active=selected===id;
  const acrylicPlate=/^rear-acrylic-\d+$/.test(o.name);
  const blueLead=o.name.startsWith('wiring-usb-blue');
  const upperControlOccluder=control&&['shelf','pi','cooler','cables'].includes(id);
  const accentSelected=active&&!['roof-shell','front-nose','lower-frame','main-deck'].includes(id);
  const occludes=!active&&((interior&&['roof-shell','front-nose'].includes(id))||
   (power&&['lower-frame','main-deck'].includes(id))||
   (power&&powerGroups.includes(id))||
   (selected==='arduino'&&id==='shield')||
   upperControlOccluder||
   (selected==='motors'&&id==='lower-frame'));
  const mats=Array.isArray(o.material)?o.material:[o.material];
  mats.forEach(m=>{m.transparent=occludes||acrylicPlate;
   m.opacity=occludes?(upperControlOccluder ? .035 : (power ? .08 : .16)):(acrylicPlate?(active?.54:.34):1);
   m.depthWrite=!occludes&&!acrylicPlate;
   if('emissive' in m){m.emissive.setHex(accentSelected?0x8b5a2c:(blueLead?0x0b3159:0x000000));
    m.emissiveIntensity=accentSelected?.16:(blueLead?.32:0)}});
 });
 wheels.forEach(w=>w.traverse(o=>{if(o.isMesh&&'emissive' in o.material){o.material.emissive.setHex(selected==='wheels'?0x6f3017:0x000000);o.material.emissiveIntensity=selected==='wheels'?.32:0}}));
 motorParts.forEach(o=>o.material.emissive.setHex(selected==='motors'?0x543122:0x000000));
 updateFocusBox();
}
highlight();
window.addEventListener('robot-part',e=>{selected=e.detail.id;highlight()});

function resize(){
 const w=Math.max(100,mount.clientWidth),h=Math.max(100,mount.clientHeight);
 renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();
}
new ResizeObserver(resize).observe(document.getElementById('placement-viewport'));
new ResizeObserver(resize).observe(document.getElementById('robot-viewport'));
window.addEventListener('robot-view',e=>{
 currentView=e.detail.target;
 mount=document.getElementById(e.detail.target);mount.append(renderer.domElement);resize();
 controls.enabled=true;
 selected=e.detail.target==='robot-viewport'?'':window.selectedRobotPart||'roof-shell';highlight();
 motionGrid.visible=e.detail.target==='robot-viewport';
 robot.position.set(0,0,0);robot.rotation.y=0;wheels.forEach(w=>w.rotation.x=0);
 runTime=0;setPath();
 assemblyStart=e.detail.target==='placement-viewport'?performance.now():-Infinity;
 const inspectBelow=e.detail.target==='placement-viewport'&&
  ['battery-support','batteries','bms','boost','buck','charger','voltage','switch','motors'].includes(selected);
 focusHeight=e.detail.target==='robot-viewport'?45:inspectBelow?65:110;underFill.visible=inspectBelow;
 focusGoal.set(robot.position.x,focusHeight,robot.position.z);
 camera.up.set(0,e.detail.target==='robot-viewport'?0:1,e.detail.target==='robot-viewport'?-1:0);
 if(e.detail.target==='robot-viewport')cameraGoal.copy(robot.position).add(motionCameraOffset);
 if(e.detail.target==='robot-viewport')document.querySelector('.motion-viewport-wrap')?.classList.remove('is-orbiting');
 if(inspectBelow)cameraGoal.set(-80,-390,-80);
 following=true;
});
const presets={
 hero:[-390,275,-390],front:[0,190,-480],left:[-480,190,0],
 right:[480,190,0],rear:[0,190,480],'rear-top':[0,340,420],
 'control-top':[0,500,240],top:[-70,610,-80],'motion-top':[0,680,.01],underside:[-80,-390,-80]
};
const initialView=new URLSearchParams(location.search).get('view');
if(initialView&&presets[initialView]){
 cameraGoal.set(...presets[initialView]);camera.position.copy(cameraGoal);
 underFill.visible=initialView==='underside';
}
window.addEventListener('robot-camera',e=>{
 cameraGoal.set(...(presets[e.detail.view]||presets.hero)).add(robot.position);
 if(e.detail.view==='motion-top')camera.up.set(0,0,-1);
 if(e.detail.view==='motion-top')document.querySelector('.motion-viewport-wrap')?.classList.remove('is-orbiting');
 focusHeight=e.detail.view==='underside'?65:e.detail.view==='motion-top'?45:110;
 underFill.visible=e.detail.view==='underside';
 focusGoal.set(robot.position.x,focusHeight,robot.position.z);following=true;
});

// Every visual uses the same wheel commands published by explorer-ui.js.
// This is an illustrative ideal kinematic translation, not measured telemetry.
const MAX_SURFACE_MM_PER_SEC=70,WHEEL_RADIUS_MM=40,TURN_ARM_MM=95+91;
let last=performance.now(),activeIndex=0,runTime=0;
let assemblyStart=new URLSearchParams(location.search).get('assembly')==='complete'||
 currentView==='robot-viewport'?-Infinity:performance.now();
let reverseStart=-Infinity;
window.addEventListener('robot-assembly-replay',()=>{reverseStart=performance.now();reportedStage=''});
const stages={
 'lower-frame':[0,850,[0,-38,0]],motors:[420,850,[62,5,0]],
 wheels:[950,900,[62,10,52]],'battery-support':[1650,720,[0,110,0]],
 batteries:[2150,950,[0,100,0]],bms:[2900,700,[0,80,0]],
 boost:[3200,760,[0,88,0]],buck:[3500,780,[0,95,0]],
 charger:[3800,720,[0,85,0]],voltage:[4100,720,[0,85,0]],
 switch:[4400,650,[45,0,0]],'main-deck':[4900,900,[0,140,0]],
 arduino:[5700,850,[0,120,0]],shield:[6350,760,[0,125,0]],
 shelf:[7050,900,[165,130,0]],pi:[7800,850,[165,145,0]],
 cooler:[8400,700,[165,130,0]],cables:[8950,850,[165,95,0]],
 'front-nose':[9600,900,[0,15,-130]],'roof-shell':[10300,1100,[0,170,0]],
 lidar:[11300,900,[0,145,0]],complete:[12400,1,[0,0,0]]
};
const stageOrder=[['lower-frame','Printed chassis'],['motors','Four geared motors and encoders'],['wheels','Four handed mecanum wheels'],['battery-support','Battery tray'],['batteries','Two holders and four cells'],['bms','Battery management board'],['boost','Boost converter'],['buck','Buck converter'],['charger','Type-C charging module'],['voltage','Voltage sensor'],['switch','Power switch'],['main-deck','Structural deck'],['arduino','Arduino Mega on its lower clear support'],['shield','Motor driver shield seats on the Arduino Mega'],['shelf','Upper clear Pi plate and brass standoffs'],['pi','Raspberry Pi 4'],['cooler','Pi cooler'],['cables','Observed cable runs'],['front-nose','Forward bumper'],['roof-shell','Roof and side cover'],['lidar','Roof LiDAR'],['complete','Assembly complete · inspect any part']];
const totalAssemblyMs=12600;
let reportedStage='';
function stageForMesh(o){const n=o.name||'';
 if(n.startsWith('fastener-frame'))return 'main-deck';
 if(n.startsWith('fastener-arduino'))return 'arduino';
 if(n.startsWith('fastener-pi'))return 'pi';
 if(n.startsWith('fastener-shelf'))return 'shelf';
 if(n.startsWith('fastener-lidar'))return 'lidar';
 if(n.startsWith('fastener-nose'))return 'front-nose';
 return partName(o);
}
function animateAssembly(now){
 let elapsed=now-assemblyStart;
 if(reverseStart!==-Infinity){
  const t=Math.max(0,Math.min(1,(now-reverseStart)/2400));
  elapsed=totalAssemblyMs*(1-t);
  if(t===1){reverseStart=-Infinity;assemblyStart=now;elapsed=0;reportedStage=''}
 }
 for(const part of modelParts){
  const id=stageForMesh(part),stage=stages[id];if(!stage)continue;
  const [begin,duration,offset]=stage;
  const t=Math.max(0,Math.min(1,(elapsed-begin)/duration));
  const settle=1-t*t*(3-2*t);
  part.position.copy(part.userData.assembledPosition).addScaledVector(new THREE.Vector3(...offset),settle);
 }
 motorParts.forEach((motor,i)=>{
  const [begin,duration]=stages.motors;
  const t=Math.max(0,Math.min(1,(elapsed-begin)/duration));
  const settle=1-t*t*(3-2*t),side=Math.sign(motor.userData.assembledPosition.x);
  motor.position.copy(motor.userData.assembledPosition).addScaledVector(new THREE.Vector3(side*55,8,0),settle);
 });
 wheels.forEach((wheel,i)=>{
  const [begin,duration]=stages.wheels;
  const t=Math.max(0,Math.min(1,(elapsed-begin)/duration));
  const settle=1-t*t*(3-2*t);
  const side=i===0||i===3?-1:1,front=i<2?-1:1;
  wheel.position.copy(wheel.userData.assembledPosition).addScaledVector(new THREE.Vector3(side*65,12,front*55),settle);
 });
 const current=stageOrder.filter(([id])=>elapsed>=stages[id][0]);
 const stage=current.at(-1)?.[0]||'lower-frame';
 const inspectController=stage==='arduino'||stage==='shield';
 modelParts.forEach(part=>{part.visible=!(inspectController&&['shelf','pi','cooler','cables'].includes(stageForMesh(part)))});
 if(stage!==reportedStage){reportedStage=stage;
  if(mount.id==='placement-viewport'&&stage==='arduino'){
   cameraGoal.copy(robot.position).add(new THREE.Vector3(...presets['control-top']));following=true;
  }
  if(mount.id==='placement-viewport'&&stage==='roof-shell'){
   cameraGoal.copy(robot.position).add(new THREE.Vector3(...presets.hero));following=true;
  }
  window.dispatchEvent(new CustomEvent('robot-assembly-stage',{detail:{id:stage,label:stageOrder.find(([id])=>id===stage)[1]}}));
 }
 const progress=document.getElementById('assembly-progress');
 if(progress)progress.style.width=Math.max(0,Math.min(100,elapsed/totalAssemblyMs*100))+'%';
}
let pathPoints=[],pathLine,lastPathRobot=new THREE.Vector3();
const pathMat=new THREE.LineDashedMaterial({color:0xffaa70,dashSize:9,gapSize:5,transparent:true,opacity:.95});
const previewMat=new THREE.LineDashedMaterial({color:0xf4f2ee,dashSize:6,gapSize:6,transparent:true,opacity:.78});
const previewLine=new THREE.Line(new THREE.BufferGeometry(),previewMat);scene.add(previewLine);
const pathMarker=new THREE.Mesh(new THREE.SphereGeometry(3.5,12,8),new THREE.MeshBasicMaterial({color:0xffb47e}));
scene.add(pathMarker);
function guidePoint(){const yaw=robot.rotation.y;
 return new THREE.Vector3(robot.position.x+150*Math.cos(yaw),2,robot.position.z-150*Math.sin(yaw));
}
function setPath(){
 if(pathLine){scene.remove(pathLine);pathLine.geometry.dispose()}
 lastPathRobot.copy(robot.position);pathPoints=[guidePoint()];pathMarker.position.copy(pathPoints[0]);
 const geometry=new THREE.BufferGeometry().setFromPoints(pathPoints);
 pathLine=new THREE.Line(geometry,pathMat);scene.add(pathLine);
}
function updatePathPreview(speeds){
 const v=bodyMix(speeds),speed=MAX_SURFACE_MM_PER_SEC,points=[];
 let x=robot.position.x,z=robot.position.z,yaw=robot.rotation.y;
 for(let i=0;i<22;i++){
  points.push(new THREE.Vector3(x+150*Math.cos(yaw),2.5,z-150*Math.sin(yaw)));
  yaw+=v.yaw*speed/TURN_ARM_MM*.12;
  x-=(v.forward*Math.sin(yaw)+v.left*Math.cos(yaw))*speed*.12;
  z+=(-v.forward*Math.cos(yaw)+v.left*Math.sin(yaw))*speed*.12;
 }
 previewLine.geometry.dispose();previewLine.geometry=new THREE.BufferGeometry().setFromPoints(points);
 previewLine.computeLineDistances();
}
setPath();
function bodyMix(s){
 const [fl,fr,rr,rl]=s;
 return {forward:(fl+fr+rr+rl)/4,left:(-fl+fr-rr+rl)/4,yaw:(-fl+fr+rr-rl)/4};
}
function tick(now){
 const dt=Math.max(0,Math.min(.05,(now-last)/1000));last=now;
 const state=window.robotMotion||{speeds:[0,0,0,0],index:0,blend:1};
 const motionActive=currentView==='robot-viewport';
 if(state.index!==activeIndex){activeIndex=state.index;runTime=0;setPath()}
 const moving=motionActive&&runTime<3.5;
 if(moving){
  runTime+=dt;
  const v=bodyMix(state.speeds),speed=MAX_SURFACE_MM_PER_SEC;
  // Positive ROS yaw turns the front toward robot left (-world X).
  robot.rotation.y+=v.yaw*speed/TURN_ARM_MM*dt;
  const yaw=robot.rotation.y;
  const dx=-(v.forward*Math.sin(yaw)+v.left*Math.cos(yaw))*speed*dt;
  const dz=(-v.forward*Math.cos(yaw)+v.left*Math.sin(yaw))*speed*dt;
  robot.position.x+=dx;robot.position.z+=dz;
  wheels.forEach((w,i)=>w.rotation.x+=state.speeds[i]*speed/WHEEL_RADIUS_MM*dt);
  if(lastPathRobot.distanceToSquared(robot.position)>30){
   lastPathRobot.copy(robot.position);pathPoints.push(guidePoint());pathMarker.position.copy(pathPoints.at(-1));
   pathLine.geometry.dispose();pathLine.geometry=new THREE.BufferGeometry().setFromPoints(pathPoints);
   pathLine.computeLineDistances();
  }
 }
 // Keep a fixed world-aligned top view so turns and strafes remain legible.
 const desiredFocus=new THREE.Vector3(robot.position.x,focusHeight,robot.position.z);
 const followDelta=desiredFocus.clone().sub(focusGoal);
 focusGoal.copy(desiredFocus);cameraGoal.add(followDelta);
 if(motionActive)cameraGoal.copy(robot.position).add(motionCameraOffset);
 pathLine.visible=motionActive;pathMarker.visible=motionActive;
 previewLine.visible=motionActive;
 if(motionActive)updatePathPreview(state.speeds);
 if(following){
  camera.position.lerp(cameraGoal,Math.min(1,dt*5));
  controls.target.lerp(focusGoal,Math.min(1,dt*5));
 }
 animateAssembly(now);
 if(focusBox.visible)updateFocusBox();
 controls.update();renderer.render(scene,camera);requestAnimationFrame(tick);
}
resize();requestAnimationFrame(tick);
