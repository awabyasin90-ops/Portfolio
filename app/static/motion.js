// The new appearance enters from the left with a soft, rounded leading edge.
export async function transitionTheme(button,update,reduced=false){
 if(button.disabled)return;
 if(reduced){update();return}
 const root=document.documentElement;
 if(!document.startViewTransition){
  root.classList.add('theme-fade');update();
  setTimeout(()=>root.classList.remove('theme-fade'),700);return
 }
 button.disabled=true;
 let transition;
 try{
  transition=document.startViewTransition(update);
  await transition.ready;
  const sweep=root.animate([
   {clipPath:'inset(0 100% 0 0 round 0 0 0 0)',filter:'blur(0px)',offset:0},
   {clipPath:'inset(0 84% 0 0 round 0 12vh 12vh 0)',filter:'blur(3px)',offset:.2},
   {clipPath:'inset(0 38% 0 0 round 0 50vh 50vh 0)',filter:'blur(3px)',offset:.5},
   {clipPath:'inset(0 0% 0 0 round 0 14vh 14vh 0)',filter:'blur(1px)',offset:.82},
   {clipPath:'inset(0 0% 0 0 round 0 0 0 0)',filter:'blur(0px)',offset:1}
  ],{duration:700,easing:'cubic-bezier(.45,0,.2,1)',pseudoElement:'::view-transition-new(root)',fill:'both'});
  await sweep.finished;
 }catch{
  // The selected appearance still applies if snapshot animation is unsupported.
  if(!transition)update();
 }finally{
  if(transition)await transition.finished.catch(()=>{});
  button.disabled=false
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
