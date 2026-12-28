// Grow the rounded theme wave from the appearance icon, wherever it is on screen.
export function themeSweepFrames(width,height,origin){
 const x=Math.min(width,Math.max(0,origin.x)),y=Math.min(height,Math.max(0,origin.y));
 const radius=Math.hypot(Math.max(x,width-x),Math.max(y,height-y))+2;
 return [[0,0,0],[.14,.08,2],[.38,.38,3],[.62,.75,2],[.84,.98,0],[1,1,0]].map(([offset,scale,blur])=>({
  offset,clipPath:`circle(${radius*scale}px at ${x}px ${y}px)`,filter:`blur(${blur}px)`
 }))
}

function snapshot(){
 const root=document.documentElement,frame=document.createElement('div'),copy=document.body.cloneNode(true);
 frame.className='theme-snapshot';frame.inert=true;frame.setAttribute('aria-hidden','true');
 // Freeze theme variables before the live page changes; these copies last 620 ms.
 const computed=getComputedStyle(root);
 for(const name of computed)if(name.startsWith('--'))frame.style.setProperty(name,computed.getPropertyValue(name));
 frame.style.backgroundColor=getComputedStyle(document.body).backgroundColor;
 frame.style.color=getComputedStyle(document.body).color;
 copy.querySelectorAll('script,.theme-snapshot').forEach(node=>node.remove());
 copy.style.cssText+=`;position:absolute;top:${-scrollY}px;left:${-scrollX}px;width:${innerWidth}px;margin:0;pointer-events:none`;
 frame.append(copy);return frame
}

// Draw each frame directly: CSS reduced-motion rules and native transition
// availability cannot skip this explicitly requested appearance animation.
export function animateThemeWave(frame,frames,duration=620){
 return new Promise(resolve=>{
  let started;
  function draw(now){
   if(started===undefined)started=now;
   const progress=Math.min(1,(now-started)/duration);
   const next=frames.findIndex(key=>key.offset>=progress);
   const to=frames[Math.max(1,next)],from=frames[Math.max(0,next-1)];
   const t=(progress-from.offset)/(to.offset-from.offset);
   const number=key=>Number(key.clipPath.match(/circle\(([^p]+)/)[1]);
   const radius=number(from)+(number(to)-number(from))*t;
   const origin=to.clipPath.slice(to.clipPath.indexOf(' at '));
   const blur=key=>Number(key.filter.match(/blur\(([^p]+)/)[1]);
   frame.style.clipPath=`circle(${radius}px${origin}`;
   frame.style.filter=`blur(${blur(from)+(blur(to)-blur(from))*t}px)`;
   if(progress<1)requestAnimationFrame(draw);else resolve();
  }
  requestAnimationFrame(draw)
 })
}

// Owner-requested theme motion always runs, including with OS Reduce Motion enabled.
export async function transitionTheme(button,update){
 if(button.disabled)return;
 const icon=button.querySelector?.('.theme-icon')||button,rect=icon.getBoundingClientRect();
 const origin={x:rect.left+rect.width/2,y:rect.top+rect.height/2};
 const frames=themeSweepFrames(innerWidth,innerHeight,origin);
 button.disabled=true;
 let oldFrame,newFrame;
 try{
  oldFrame=snapshot();update();newFrame=snapshot();
  newFrame.style.clipPath=frames[0].clipPath;
  document.body.append(oldFrame,newFrame);
  await animateThemeWave(newFrame,frames);
 }catch{
  if(!oldFrame)update();
 }finally{
  oldFrame?.remove();newFrame?.remove();button.disabled=false
 }
}

export function setupAssemblyScroll(root,reduced=false){
 if(!root)return;
 const layers=[...root.querySelectorAll('[data-layer]')],labels=[...root.querySelectorAll('[data-layer-label]')],meter=root.querySelector('.assembly-progress'),caption=root.querySelector('[data-assembly-caption]');
 let queued=false;
 function render(){
  queued=false;
  const rect=root.getBoundingClientRect(),range=Math.max(1,rect.height-innerHeight),p=reduced?0:Math.min(1,Math.max(0,-rect.top/range));
  layers.forEach((layer,i)=>{layer.style.transform=`translateY(${(i-1)*p*90}px)`});
  labels.forEach(label=>label.style.opacity=reduced?1:String(Math.min(1,Math.max(0,(p-.15)*2))));
  meter.style.transform=`scaleX(${p})`;caption.textContent=p<.2?'One connected system.':p<.75?'Look between the layers.':'Hardware. Control. Software.';
 }
 function schedule(){if(!queued){queued=true;requestAnimationFrame(render)}}
 const observer=new IntersectionObserver(([entry])=>{if(entry.isIntersecting){addEventListener('scroll',schedule,{passive:true});render()}else removeEventListener('scroll',schedule)});
 observer.observe(root);addEventListener('resize',schedule);render();
}
