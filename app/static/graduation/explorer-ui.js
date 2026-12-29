const parts=[
 {id:'roof-shell',label:'Roof and sides',photo:58,shape:'<polygon class="focus" points="30,29 91,32 94,69 31,68 30,49 9,50 17,39"/>',note:'The completed robot shows the roof, side walls, horizontal window and sloping front extensions as one assembly.',description:'This is the roof you identified. Its side panels are attached, with a long horizontal opening on the left and vertical openings on the right. It stays open at the rear.',source:'Drawing3_new.stl supplies the roof and right side. Its incorrect left slots were replaced in this review model with a photo-matched long window; the source file remains untouched.'},
 {id:'front-nose',label:'Front bumper',photo:42,shape:'<polygon class="focus" points="0,47 31,40 52,52 42,79 9,82"/>',note:'The sloping bumper is the robot’s forward direction.',description:'The angled nose is separate from the roof. Its small front opening stays visible and is not labelled as a sensor without evidence.',source:'Photo reconstruction from finished photos 42, 66 and 68. The local front.3mf export is preserved for comparison but its layout did not fit this final assembly.'},
 {id:'lower-frame',label:'Motor frame',photo:46,shape:'<polygon class="focus" points="5,24 50,18 79,28 97,48 96,85 26,92 2,68"/>',note:'The printed lower frame carries the four motor mounting areas.',description:'One lower-frame revision is used. The four wheel axles align with motor locations near its outer corners.',source:'Candidate CAD: ROSMASTER+M1-V1.01 2.STL; photos 21, 46 and 74. Authorship still needs confirmation.'},
 {id:'main-deck',label:'Main deck',photo:21,shape:'<polygon class="focus" points="35,40 69,39 68,79 36,80"/><polygon class="dashed" points="2,39 34,39 34,80 2,80"/>',note:'The loose deck at left sits over the motor frame shown at center.',description:'The long deck bridges the lower chassis. Its upright flange is registered below the open rear electronics bay in this review model.',source:'Source CAD: Body1619.3mf; photos 21, 31 and 63. Attachment height is photo-inferred.'},
 {id:'battery-support',label:'Battery support',photo:74,shape:'<polygon class="focus" points="30,36 69,36 69,70 30,70"/>',note:'The battery system occupies the center of the lower frame.',description:'A compact support keeps the power system in the lower chassis, between the wheel pairs.',source:'Source CAD: Body1620.3mf; photos 1, 2 and 74.'},
 {id:'wheels',label:'Four mecanum wheels',photo:55,shape:'<ellipse class="focus" cx="19" cy="24" rx="17" ry="19"/><ellipse class="focus" cx="77" cy="25" rx="17" ry="19"/><ellipse class="focus" cx="19" cy="72" rx="17" ry="19"/><ellipse class="focus" cx="77" cy="72" rx="17" ry="19"/>',note:'The loose wheels show two distinct roller handednesses; installed photos set their positions.',description:'Each of the four wheels has its own axle, dark angled rollers and metallic hub. The nominal size in the thesis is 80 mm diameter by 37 mm wide.',source:'Photo reconstruction from 55 and finished robot photos; thesis p. 26. No matching part-level wheel mesh found.'},
 {id:'rear-electronics',label:'Open rear electronics',photo:31,shape:'<polygon class="focus" points="24,22 76,21 77,75 23,75"/>',note:'The rear remains open, with stacked clear plates, standoffs, boards and visible ports.',description:'The rear compartment is deliberately open in the completed build. The model uses simplified parts to preserve its silhouette and visible layer structure.',source:'Photo reconstruction from 31, 35, 53 and 63. Internal geometry is illustrative.'},
 {id:'lidar',label:'Roof LiDAR',photo:66,shape:'<ellipse class="focus" cx="51" cy="20" rx="17" ry="12"/>',note:'The LiDAR sits on the roof surface, slightly forward of the roof center.',description:'The scanner has a rectangular base and a cylindrical upper drum. The roof below it is a source mesh; the LiDAR itself is reconstructed from photos.',source:'Photo reconstruction from 42, 58, 66 and 68.'}
];
parts.splice(4,0,
 {id:'motors',label:'Motors + encoders',photo:22,note:'Four geared motors sit inside the lower frame, with each axle aligned to a mecanum wheel.',description:'The motors and encoder units are separate from the wheels. Each side receives independent commands from the controller.',source:'Photo 22 and thesis Fig. 3.17; motor geometry and encoder housings are photo-based visual estimates.'},
 {id:'batteries',label:'Holders + four cells',photo:74,note:'Photo 74 shows two black two-cell holders with four blue cells installed in the lower chassis.',description:'The four-cell 2S2P pack sits below the main deck, between the motor pairs.',source:'Photo 74 and thesis Figs. 3.16–3.18. Holder fit and cell positions are reconstructed, not measured.'},
 {id:'bms',label:'Battery management',photo:22,note:'The slender green protection board is at the side of the central battery holders.',description:'The BMS protects and manages the four-cell battery pack.',source:'Photos 22 and 74; thesis Fig. 3.15 and power diagram.'},
 {id:'boost',label:'Boost converter',photo:22,note:'The green board with a copper coil is visible beside the forward battery wiring.',description:'This converter supplies the boosted motor-power branch.',source:'Photo 22; thesis Fig. 3.12. Mount is visually inferred.'},
 {id:'buck',label:'Buck converter',photo:22,note:'The thesis identifies a separate red dual-USB buck board; its exact finished mount is obscured in this photograph.',description:'The buck converter regulates a 5 V branch for the compute system. Its pictured position is a labelled estimate.',source:'Thesis Fig. 3.13 and Table 4.1. Exact physical mounting is unverified.'},
 {id:'charger',label:'Type-C charging',photo:22,note:'The charging module and connector sit toward the rear connector end of the lower frame.',description:'The charging module interfaces with the installed battery system.',source:'Photo 22; thesis Fig. 3.14. Connector appearance is reconstructed.'},
 {id:'voltage',label:'Voltage sensor',photo:22,note:'The small blue two-terminal board appears near the forward pair of motors.',description:'This board measures pack voltage for the control system.',source:'Photo 22; thesis Fig. 3.19.'},
 {id:'switch',label:'Power switch',photo:22,note:'A red switch projects from the chassis side.',description:'This is the visible manual power control.',source:'Photos 22 and 58; placement is approximate.'},
 {id:'arduino',label:'Arduino Mega',photo:5,note:'The Arduino Mega is mounted on the upper deck under the motor shield.',description:'The Mega receives commands and connects to motor and encoder channels.',source:'Photo 5; thesis Fig. 3.7; official Arduino Mega drawing used for scale.'},
 {id:'shield',label:'Motor driver shield',photo:5,note:'The blue controller board, terminal blocks and two gold heat sinks sit directly on the Mega.',description:'The shield is a plug-in layer on the Arduino, not a Raspberry Pi HAT.',source:'Photo 5; thesis Fig. 3.8. Heatsinks and terminals reconstructed from the exposed build.'},
 {id:'shelf',label:'Clear plates + brass posts',photo:35,note:'Rear photo 35 shows the transparent raised shelf, four brass supports and the open electronics compartment.',description:'The clear upper plate carries the Pi above the controller and leaves the rear ports accessible.',source:'Photos 35, 43 and 63. Plate thickness and post height are visual estimates.'},
 {id:'pi',label:'Raspberry Pi 4',photo:35,note:'The Pi sits on the raised clear plate with USB and Ethernet connectors facing the open rear.',description:'The Pi runs the higher-level robotics software and connects to the lower controller.',source:'Photos 35 and 63; thesis Fig. 3.9; official Pi 4 footprint used for scale.'},
 {id:'cooler',label:'Pi fan + heat sink',photo:35,note:'The thesis identifies a fan and heat sink on the Pi. It does not verify another electronic HAT.',description:'A compact cooling assembly is shown above the Pi board.',source:'Thesis Fig. 3.10; visually reconstructed. No unverified HAT PCB added.'},
 {id:'cables',label:'Major cable runs',photo:35,note:'The blue USB loop is especially clear in this rear view.',description:'The replay shows the visible blue USB loop and representative battery cabling after their endpoints are installed.',source:'Photos 22, 35, 63 and 74. Routes are explanatory, not exact pin-level wiring.'},
 {id:'fasteners',label:'Screws + fixings',photo:35,note:'Photo 35 shows shelf screws and posts; hidden fixing counts cannot be read from all views.',description:'Visible heads and estimated board, deck and LiDAR fixings close the layered assembly.',source:'Photos 22, 35 and 63; official board drawings. Unseen screw count and thread size remain estimates.'}
);
const photoFocus={
 motors:'<rect class="focus" x="17" y="15" width="23" height="13"/><rect class="focus" x="53" y="15" width="26" height="13"/><rect class="focus" x="17" y="77" width="23" height="12"/><rect class="focus" x="53" y="77" width="26" height="12"/>',
 batteries:'<rect class="focus" x="31" y="42" width="39" height="27"/>',
 bms:'<rect class="focus" x="21" y="51" width="10" height="17"/>',
 boost:'<rect class="focus" x="60" y="30" width="17" height="12"/>',
 charger:'<rect class="focus" x="42" y="75" width="13" height="15"/>',
 voltage:'<rect class="focus" x="43" y="22" width="9" height="12"/>',
 switch:'<rect class="focus" x="80" y="50" width="7" height="8"/>',
 arduino:'<rect class="focus" x="35" y="44" width="29" height="35"/>',
 shield:'<rect class="focus" x="38" y="46" width="24" height="30"/>',
 shelf:'<rect class="focus" x="34" y="33" width="32" height="23"/>',
 pi:'<rect class="focus" x="43" y="29" width="19" height="9"/>',
 cables:'<ellipse class="focus" cx="59" cy="38" rx="13" ry="19"/>',
 fasteners:'<circle class="focus" cx="35" cy="37" r="2"/><circle class="focus" cx="65" cy="37" r="2"/>'
};
for(const p of parts)if(photoFocus[p.id])p.shape=photoFocus[p.id];
parts.splice(parts.findIndex(p=>p.id==='rear-electronics'),1);
const partChoices=document.getElementById('part-choices');
const groups=[
 ['Body',['roof-shell','front-nose','lower-frame','main-deck']],
 ['Drive',['motors','wheels']],
 ['Power',['battery-support','batteries','bms','boost','buck','charger','voltage','switch']],
 ['Electronics',['arduino','shield','shelf','pi','cooler','cables']],
 ['Details',['lidar','fasteners']]
];
const groupChoices=document.createElement('div');groupChoices.className='part-groups';
groupChoices.setAttribute('role','group');groupChoices.setAttribute('aria-label','Robot component groups');
partChoices.before(groupChoices);
let activeGroup=0,selectedPart=0;
function showGroup(index,selectFirst=true){
 activeGroup=index;groupChoices.replaceChildren();partChoices.replaceChildren();
 groups.forEach(([label],i)=>{const b=document.createElement('button');b.type='button';b.textContent=label;
  b.setAttribute('aria-pressed',String(i===index));b.onclick=()=>showGroup(i);groupChoices.append(b)});
 groups[index][1].forEach(id=>{const i=parts.findIndex(p=>p.id===id),b=document.createElement('button');
  b.type='button';b.textContent=parts[i].label;b.dataset.partIndex=String(i);
  b.onclick=()=>selectPart(i);partChoices.append(b)});
 if(selectFirst)selectPart(parts.findIndex(p=>p.id===groups[index][1][0]));
 else [...partChoices.children].forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.partIndex)===selectedPart)));
}
function selectPart(i){
 selectedPart=i;const p=parts[i];[...partChoices.children].forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.partIndex)===i)));
 document.getElementById('photo-title').textContent=p.label;
 const img=document.getElementById('evidence-photo');img.src=new URL(`./placement-assets/photo-${p.photo}.jpg`,import.meta.url).href;img.alt=`Original graduation robot photo ${p.photo}, highlighting ${p.label.toLowerCase()}`;
 document.getElementById('highlight').innerHTML=p.shape||'';
 document.getElementById('photo-note').textContent=p.note;
 document.getElementById('part-name').textContent=p.label;
 document.getElementById('part-description').textContent=p.description;
 document.getElementById('mesh-note').textContent=p.source;
 window.selectedRobotPart=p.id;
 window.dispatchEvent(new CustomEvent('robot-part',{detail:{id:p.id}}));
 const view=['battery-support','batteries','bms','boost','buck','charger','voltage','switch','motors'].includes(p.id)?'underside':
  ['shelf','pi','cooler','cables'].includes(p.id)?'rear-top':
  ['arduino','shield','main-deck'].includes(p.id)?'control-top':
  p.id==='front-nose'?'front':'hero';
 window.dispatchEvent(new CustomEvent('robot-camera',{detail:{view}}));
}
showGroup(0);
const layerOrder=['drive','power','control','compute','cover'];
const layerFor=id=>['lower-frame','motors','wheels'].includes(id)?'drive':
 ['battery-support','batteries','bms','boost','buck','charger','voltage','switch'].includes(id)?'power':
 ['main-deck','arduino','shield'].includes(id)?'control':
 ['shelf','pi','cooler','cables'].includes(id)?'compute':'cover';
window.addEventListener('robot-assembly-stage',e=>{
 document.getElementById('assembly-caption').textContent=e.detail.label;
 const current=layerFor(e.detail.id),at=layerOrder.indexOf(current);
 document.querySelectorAll('[data-layer-map]').forEach((n,i)=>n.classList.toggle('active',i===at));
});

const modes=[
 {name:'Forward',x:.6,y:0,z:0,description:'Four equal forward wheel commands move the bumper straight ahead.'},
 {name:'Backward',x:-.6,y:0,z:0,description:'Reverse all four wheel commands to travel backward.'},
 {name:'Strafe left',x:0,y:.6,z:0,description:'The mecanum rollers shift the body left while the bumper keeps facing ahead.'},
 {name:'Strafe right',x:0,y:-.6,z:0,description:'Reverse the sideways wheel pattern to shift right.'},
 {name:'Forward + left',x:.3,y:.3,z:0,description:'Combine forward and left commands for a diagonal path.'},
 {name:'Forward + right',x:.3,y:-.3,z:0,description:'Mirror the diagonal wheel pattern toward the right.'},
 {name:'Backward + left',x:-.3,y:.3,z:0,description:'Travel diagonally backward toward the left.'},
 {name:'Backward + right',x:-.3,y:-.3,z:0,description:'Mirror the reverse diagonal toward the right.'},
 {name:'Arc forward left',x:.5,y:0,z:.2,description:'The right pair runs faster than the left, curving the path left.'},
 {name:'Arc forward right',x:.5,y:0,z:-.2,description:'The left pair runs faster, curving the path right.'},
 {name:'Arc backward left',x:-.5,y:0,z:.2,description:'Reverse travel while maintaining a leftward turn.'},
 {name:'Arc backward right',x:-.5,y:0,z:-.2,description:'Reverse travel while maintaining a rightward turn.'},
 {name:'Rotate left',x:0,y:0,z:.6,description:'The left and right wheel pairs oppose one another to rotate on the spot.'},
 {name:'Rotate right',x:0,y:0,z:-.6,description:'Reverse both pairs to rotate on the spot in the opposite direction.'},
 {name:'Pivot left',x:.3,y:0,z:.3,description:'The left pair pauses while the right pair drives forward.'},
 {name:'Pivot right',x:.3,y:0,z:-.3,description:'The right pair pauses while the left pair drives forward.'}
];
const pathDefs=[
 'M71 140 L71 19','M71 20 L71 142',
 'M128 79 L18 79','M18 79 L128 79',
 'M120 139 L24 20','M24 139 L120 20',
 'M120 20 L24 140','M24 20 L120 140',
 'M90 139 Q96 82 37 19','M55 139 Q49 82 108 19',
 'M90 20 Q96 82 37 142','M55 20 Q49 82 108 142',
 'M72 43 A36 36 0 1 0 39 113','M72 43 A36 36 0 1 1 105 113',
 'M71 138 Q103 89 57 19','M75 138 Q42 89 89 19'
];
function mix(m){const{x,y,z}=m;return [x-y-z,x+y+z,x-y+z,x+y-z].map(v=>Math.max(-1,Math.min(1,v)))}
const choices=document.getElementById('motion-choices'),story=document.getElementById('motion-story');
const directionGlyphs=['↑','↓','←','→','↖','↗','↙','↘','⤴','⤵','⤹','⤸','↺','↻','↖','↗'];
modes.forEach((m,i)=>{
 const b=document.createElement('button');b.textContent=m.name;b.type='button';b.setAttribute('aria-pressed','false');
 b.onclick=()=>{selectMode(i);document.getElementById('motion-step-'+i).scrollIntoView({behavior:'smooth',block:'center'})};
 choices?.append(b);
 const step=document.createElement('article');step.className='motion-step';step.id='motion-step-'+i;step.dataset.mode=i;
 step.innerHTML=`<div class="eyebrow">${String(i+1).padStart(2,'0')} / ${modes.length}</div><h3>${m.name}</h3><p>${m.description}</p>`;
 story.append(step);
});
let index=0, fromIndex=0, target=mix(modes[0]), current=target.slice(), previous=target.slice(), transitionAt=performance.now()-800;
window.robotMotion={mode:modes[0],speeds:current,index:0,blend:1};
function selectMode(i){
 if(index===i)return;
 fromIndex=index;index=i;previous=current.slice();target=mix(modes[i]);transitionAt=performance.now();
 document.getElementById('motion-title').textContent=modes[i].name;
 const direction=document.getElementById('motion-direction');direction.querySelector('span').textContent=directionGlyphs[i];direction.querySelector('strong').textContent=modes[i].name;
 if(choices)[...choices.children].forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
 [...story.children].forEach((e,j)=>e.classList.toggle('active',i===j));
 window.dispatchEvent(new CustomEvent('robot-mode-start',{detail:{index:i,mode:modes[i],speeds:target}}));
}
function wheelArrow(x,y,s,label){
 if(Math.abs(s)<.025)return `<path d="M${x-5} ${y}h10" stroke="#ff9b65" stroke-width="4" stroke-linecap="round"/>`;
 const d=s>0?-1:1,start=y-d*13,end=y+d*13;
 return `<path d="M${x} ${start}V${end}" stroke="#ff9b65" stroke-width="4" stroke-linecap="round"/><path d="M${x-6} ${end-d*8}L${x} ${end}L${x+6} ${end-d*8}" fill="none" stroke="#ff9b65" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`;
}
function renderInset(blend){
 const pathA=pathDefs[fromIndex],pathB=pathDefs[index];
 const wheelLabels=['FL','FR','RR','RL'];
 document.querySelectorAll('#motion-wheel-arrows [data-wheel]').forEach(node=>{const j=Number(node.dataset.wheel),v=current[j];node.textContent=`${wheelLabels[j]} ${Math.abs(v)<.025?'−':v>0?'↑':'↓'} ${Math.round(Math.abs(v)*100)}%`});
 const arrows=[[33,51],[112,51],[112,108],[33,108]].map(([x,y],j)=>wheelArrow(x,y,current[j],['FL','FR','RR','RL'][j])).join('');
 const svg=`<svg viewBox="0 0 145 160" role="img" aria-label="Top view; front bumper at top, orange arrows show wheel direction and white dashed arrow shows the body path">
 <defs><marker id="path-head" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto"><path d="M1 1L7 4.5 1 8" fill="none" stroke="#f4f2ee" stroke-width="1.8"/></marker></defs>
 <text x="72" y="13" text-anchor="middle" fill="#f4f2ee" font-size="12" font-weight="700">FRONT / BUMPER</text>
 <path d="M53 22H92L97 30V135H48V30Z" fill="#242424" stroke="#888" stroke-width="1.5"/>
 <path d="M55 22H90" stroke="#ff9b65" stroke-width="3"/>
 <rect x="43" y="36" width="5" height="31" rx="2" fill="#777"/><rect x="97" y="36" width="5" height="31" rx="2" fill="#777"/>
 <rect x="43" y="91" width="5" height="31" rx="2" fill="#777"/><rect x="97" y="91" width="5" height="31" rx="2" fill="#777"/>
 <path d="${pathA}" fill="none" stroke="#f4f2ee" stroke-width="2.8" stroke-dasharray="5 5" marker-end="url(#path-head)" opacity="${(1-blend).toFixed(2)}"/>
 <path d="${pathB}" fill="none" stroke="#f4f2ee" stroke-width="2.8" stroke-dasharray="5 5" marker-end="url(#path-head)" opacity="${blend.toFixed(2)}"/>
 ${arrows}</svg>`;
 const labels=['FL · front left','FR · front right','RR · rear right','RL · rear left'];
 const bars=[0,1,3,2].map(j=>{const v=current[j];return `<span>${labels[j]}<b>${v>0?'+':''}${Math.round(v*100)}%</b><i style="width:${Math.max(0,Math.abs(v)*100)}%"></i></span>`}).join('');
 document.getElementById('motion-inset').innerHTML=svg+`<div><strong>${modes[index].name}</strong><div class="speed-grid">${bars}</div><small>Orange = wheel command direction. White dashes = illustrative body path. Values are command percentages, not measured RPM.</small></div>`;
 document.getElementById('velocity').textContent=`FL ${Math.round(current[0]*100)}% · FR ${Math.round(current[1]*100)}% · RL ${Math.round(current[3]*100)}% · RR ${Math.round(current[2]*100)}%`;
}
function updateUi(now){
 const t=Math.max(0,Math.min(1,(now-transitionAt)/780)),blend=t*t*(3-2*t);
 current=previous.map((v,j)=>v+(target[j]-v)*blend);
 window.robotMotion={mode:modes[index],speeds:current,index,blend};
 renderInset(blend);requestAnimationFrame(updateUi);
}
selectMode(0);[...story.children][0].classList.add('active');if(choices)choices.children[0].setAttribute('aria-pressed','true');
requestAnimationFrame(updateUi);
const observer=new IntersectionObserver(entries=>{
 for(const e of entries)if(e.isIntersecting)selectMode(Number(e.target.dataset.mode))
},{rootMargin:'-20% 0px -55% 0px',threshold:0});
[...story.children].forEach(e=>observer.observe(e));
document.getElementById('motion').classList.add('active');
const viewObserver=new IntersectionObserver(entries=>{
 for(const e of entries)if(e.isIntersecting)window.dispatchEvent(new CustomEvent('robot-view',{detail:{target:e.target.id==='case-motion'?'robot-viewport':'placement-viewport'}}));
},{rootMargin:'-20% 0px -45% 0px',threshold:0});
const placementSection=document.getElementById('case-explorer');
const motionSection=document.getElementById('case-motion');
if(placementSection&&motionSection){
 viewObserver.observe(placementSection);
 viewObserver.observe(motionSection);
}else{
 // The standalone viewer keeps its own tabs; the portfolio mounts the two views separately.
 for(const [tabId,panelId,viewportId] of [['tab-placement','placement','placement-viewport'],['tab-motion','motion','robot-viewport']]){
  const tab=document.getElementById(tabId);
  tab.onclick=()=>{
   for(const id of ['placement','motion'])document.getElementById(id).classList.toggle('active',id===panelId);
   for(const id of ['tab-placement','tab-motion'])document.getElementById(id).setAttribute('aria-selected',String(id===tabId));
   window.dispatchEvent(new CustomEvent('robot-view',{detail:{target:viewportId}}));
  };
 }
 document.getElementById('motion').classList.remove('active');
}
document.getElementById('robot-status').textContent='Top view follows the robot. Drag to inspect it, then return to top view. Orange shows the path; white dashes preview the commanded direction.';
document.querySelectorAll('[data-camera]').forEach(b=>b.onclick=()=>window.dispatchEvent(new CustomEvent('robot-camera',{detail:{view:b.dataset.camera}})));
document.getElementById('reset-motion-camera').onclick=()=>window.dispatchEvent(new CustomEvent('robot-camera',{detail:{view:'motion-top'}}));
document.getElementById('replay-assembly').onclick=()=>window.dispatchEvent(new Event('robot-assembly-replay'));
if(location.hash==='#case-motion'&&motionSection)setTimeout(()=>motionSection.scrollIntoView({block:'start'}),150);
