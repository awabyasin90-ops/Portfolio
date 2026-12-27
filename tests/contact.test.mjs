import test from 'node:test';
import assert from 'node:assert/strict';
import {setupContact} from '../app/static/contact.js';

// DOM boundary fakes: no real requests or inbox messages are created.
globalThis.FormData=class{constructor(form){return Object.entries(form.values)}};
globalThis.requestAnimationFrame=()=>1;globalThis.cancelAnimationFrame=()=>{};
globalThis.IntersectionObserver=class{observe(){}disconnect(){}};
globalThis.document={createElementNS:()=>({style:{},setAttribute(){},animate(){return {pause(){},cancel(){}}}})};
function fixture(){
 const svg={style:{},append(){},replaceChildren(){}};
 const nodes={'.form-status':{textContent:''},'button[type=submit]':{disabled:false,textContent:'Send message'},'.contact-success':{hidden:true,querySelector:()=>svg},'.form-note':{textContent:''}};
 const form={values:{name:'Test',email:'example@example.com',message:'A mock message only.',website:''},resets:0,querySelector:s=>nodes[s],reset(){this.resets++}};
 return {form,nodes};
}
test('success reuses old Formspree endpoint, clears input and reveals handwriting',async()=>{
 const {form,nodes}=fixture();let call;
 setupContact(form,{formspree_id:'mzezdevo'},{isStatic:true,fetcher:async(url,options)=>{call={url,options};assert.equal(nodes['button[type=submit]'].disabled,true);return {ok:true,json:async()=>({ok:true})}}});
 await form.onsubmit({preventDefault(){}});
 assert.equal(call.url,'https://formspree.io/f/mzezdevo');assert.equal(call.options.headers.Accept,'application/json');
 assert.deepEqual(JSON.parse(call.options.body),{name:'Test',email:'example@example.com',message:'A mock message only.'});
 assert.equal(form.resets,1);assert.equal(nodes['.contact-success'].hidden,false);assert.equal(nodes['button[type=submit]'].disabled,false);
});
test('service rejection preserves text and never displays submission animation',async()=>{
 const {form,nodes}=fixture();setupContact(form,{formspree_id:'mzezdevo'},{fetcher:async()=>({ok:false,json:async()=>({errors:[{message:'Please check your email.'}]})})});
 await form.onsubmit({preventDefault(){}});assert.equal(form.resets,0);assert.equal(nodes['.contact-success'].hidden,true);assert.equal(nodes['.form-status'].textContent,'Please check your email.');assert.equal(nodes['button[type=submit]'].disabled,false);
});
test('network failure preserves input and restores the submit button',async()=>{
 const {form,nodes}=fixture();setupContact(form,{formspree_id:'mzezdevo'},{fetcher:async()=>{throw Error('Network unavailable')}});
 await form.onsubmit({preventDefault(){}});assert.equal(form.resets,0);assert.equal(nodes['.contact-success'].hidden,true);assert.equal(nodes['button[type=submit]'].disabled,false);
});
test('honeypot blocks outbound requests',async()=>{
 const {form,nodes}=fixture();form.values.website='spam';setupContact(form,{formspree_id:'mzezdevo'},{fetcher:async()=>{throw Error('Must not send')}});
 await form.onsubmit({preventDefault(){}});assert.equal(form.resets,0);assert.equal(nodes['.form-status'].textContent,'');
});
