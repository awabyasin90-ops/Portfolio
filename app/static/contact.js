import {handwriting} from './handwriting.js?v=5';

export function setupContact(form,profile,{isStatic=false,fetcher=fetch}={}){
 const status=form.querySelector('.form-status'),button=form.querySelector('button[type=submit]'),success=form.querySelector('.contact-success');
 const formId=profile.formspree_id||'',remote=/^[a-zA-Z0-9]{6,32}$/.test(formId);
 const endpoint=remote?`https://formspree.io/f/${formId}`:'/api/contact';
 const face=setupSubmissionFace(success.querySelector('.submission-face'));
 let animation;
 if(isStatic&&!remote){button.textContent='Open email draft';form.querySelector('.form-note').textContent='Opens your email app. Send the draft there to contact me.'}
 else if(remote)form.querySelector('.form-note').textContent='Your name, email and message are processed by Formspree so I can respond.';
 form.onsubmit=async event=>{
  event.preventDefault();if(button.disabled)return;
  const data=Object.fromEntries(new FormData(form));
  if(data.website)return;
  success.hidden=true;face.reset();animation?.destroy();animation=null;
  if(isStatic&&!remote){location.href=`mailto:${profile.email}?subject=${encodeURIComponent('Portfolio enquiry from '+data.name)}&body=${encodeURIComponent(data.message+'\n\n'+data.name+'\n'+data.email)}`;status.textContent='Send the draft in your email app to contact me.';return}
  button.disabled=true;button.textContent='Sending…';status.textContent='Sending your message…';
  const controller=new AbortController(),timeout=setTimeout(()=>controller.abort(),20000);
  try{
   const response=await fetcher(endpoint,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({name:data.name,email:data.email,message:data.message}),signal:controller.signal});
   const result=await response.json().catch(()=>({}));
   if(!response.ok){const detail=result.errors?.map(e=>e.message).join(' ')||result.detail;throw Error(typeof detail==='string'?detail:'Your message could not be sent. Please try again or email me directly.')}
   form.reset();status.textContent=remote?'Thank you. Your message was submitted successfully.':'Thank you. Your message is in my portfolio inbox.';
   success.hidden=false;success.scrollIntoView?.({block:'nearest'});animation=handwriting(success.querySelector('svg'),['Submitted'],false,{once:true,speed:2.4,onComplete:()=>face.reveal(),onReplay:()=>face.reset()});
  }catch(error){status.textContent=error.name==='AbortError'?'The service took too long to respond. Your text is still here; check before retrying.':error.message||'Unable to send. Please try again or email me directly.'}
  finally{clearTimeout(timeout);button.disabled=false;button.textContent='Send message'}
 };
}

// A real button supports mouse, touch, Enter and Space without a playback control.
export function setupSubmissionFace(button){
 const eyes=button.querySelector('.smile-eyes');
 let winkTimer;
 const center=()=>{eyes.style.transform='translate(0px, 0px)'};
 button.onpointermove=event=>{
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const rect=button.getBoundingClientRect();
  const x=Math.max(-3,Math.min(3,(event.clientX-rect.left-rect.width/2)/8));
  const y=Math.max(-2,Math.min(2,(event.clientY-rect.top-rect.height/2)/8));
  eyes.style.transform=`translate(${x}px, ${y}px)`
 };
 button.onpointerleave=center;
 button.onclick=()=>{
  clearTimeout(winkTimer);button.classList.remove('is-winking');
  // Restart the wink on repeated clicks, without replaying the success message.
  void button.offsetWidth;button.classList.add('is-winking');
  winkTimer=setTimeout(()=>button.classList.remove('is-winking'),500)
 };
 return {
  reset(){clearTimeout(winkTimer);button.hidden=true;button.classList.remove('is-drawn','is-winking');center()},
  reveal(){button.hidden=false;button.classList.add('is-drawn')}
 }
}
