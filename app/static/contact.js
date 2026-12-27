import {handwriting} from './handwriting.js?v=4';

export function setupContact(form,profile,{isStatic=false,fetcher=fetch}={}){
 const status=form.querySelector('.form-status'),button=form.querySelector('button[type=submit]'),success=form.querySelector('.contact-success');
 const formId=profile.formspree_id||'',remote=/^[a-zA-Z0-9]{6,32}$/.test(formId);
 const endpoint=remote?`https://formspree.io/f/${formId}`:'/api/contact';
 let animation;
 if(isStatic&&!remote){button.textContent='Open email draft';form.querySelector('.form-note').textContent='Opens your email app. Send the draft there to contact me.'}
 else if(remote)form.querySelector('.form-note').textContent='Your name, email and message are processed by Formspree so I can respond.';
 form.onsubmit=async event=>{
  event.preventDefault();if(button.disabled)return;
  const data=Object.fromEntries(new FormData(form));
  if(data.website)return;
  success.hidden=true;animation?.destroy();animation=null;
  if(isStatic&&!remote){location.href=`mailto:${profile.email}?subject=${encodeURIComponent('Portfolio enquiry from '+data.name)}&body=${encodeURIComponent(data.message+'\n\n'+data.name+'\n'+data.email)}`;status.textContent='Send the draft in your email app to contact me.';return}
  button.disabled=true;button.textContent='Sending…';status.textContent='Sending your message…';
  const controller=new AbortController(),timeout=setTimeout(()=>controller.abort(),20000);
  try{
   const response=await fetcher(endpoint,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({name:data.name,email:data.email,message:data.message}),signal:controller.signal});
   const result=await response.json().catch(()=>({}));
   if(!response.ok){const detail=result.errors?.map(e=>e.message).join(' ')||result.detail;throw Error(typeof detail==='string'?detail:'Your message could not be sent. Please try again or email me directly.')}
   form.reset();status.textContent=remote?'Thank you. Your message was submitted successfully.':'Thank you. Your message is in my portfolio inbox.';
   success.hidden=false;animation=handwriting(success.querySelector('svg'),['Submitted'],false,{once:true});
  }catch(error){status.textContent=error.name==='AbortError'?'The service took too long to respond. Your text is still here; check before retrying.':error.message||'Unable to send. Please try again or email me directly.'}
  finally{clearTimeout(timeout);button.disabled=false;button.textContent='Send message'}
 };
}
