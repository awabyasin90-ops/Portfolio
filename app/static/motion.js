// Reveal the new palette across the page; use a gentle color fade where view transitions are unavailable.
export async function transitionTheme(button, update, reduced = matchMedia('(prefers-reduced-motion: reduce)').matches) {
 if (button.disabled) return;
 button.disabled = true;
 let updated = false;
 const apply = () => { update(); updated = true };
 try {
  if (reduced) apply();
  else if (typeof document.startViewTransition === 'function') {
   const transition = document.startViewTransition(apply);
   await transition.finished;
  } else {
   document.documentElement.classList.add('theme-fade');
   apply();
   await new Promise(resolve => setTimeout(resolve, 550));
  }
 } catch {
  if (!updated) apply();
 } finally {
  document.documentElement.classList.remove('theme-fade');
  button.disabled = false;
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
