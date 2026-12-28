import test from 'node:test';
import assert from 'node:assert/strict';
import {setupContact,setupSubmissionFace} from '../app/static/contact.js';

// DOM boundary fakes: no real requests or inbox messages are created.
globalThis.FormData=class{constructor(form){return Object.entries(form.values)}};
globalThis.requestAnimationFrame=()=>1;globalThis.cancelAnimationFrame=()=>{};
globalThis.IntersectionObserver=class{observe(){}disconnect(){}};
globalThis.document={createElementNS:()=>({style:{},setAttribute(){},animate(){return {pause(){},cancel(){}}}})};
function fixture(){
 const svg={style:{},append(){},replaceChildren(){}};
 const eyes={style:{}},classes=new Set(),face={hidden:true,querySelector:()=>eyes,classList:{add(...items){items.forEach(x=>classes.add(x))},remove(...items){items.forEach(x=>classes.delete(x))}},getBoundingClientRect:()=>({left:0,top:0,width:60,height:60})};
 const nodes={'.form-status':{textContent:''},'button[type=submit]':{disabled:false,textContent:'Send message'},'.contact-success':{hidden:true,querySelector:s=>s==='.submission-face'?face:svg},'.form-note':{textContent:''}};
 const form={values:{name:'Test',email:'example@example.com',message:'A mock message only.',website:''},resets:0,querySelector:s=>nodes[s],reset(){this.resets++}};
 return {form,nodes,face,eyes,classes};
}
test('static success uses the replacement Formspree endpoint, clears input and reveals handwriting',async()=>{
 const {form,nodes}=fixture();let call;
 setupContact(form,{formspree_id:'xpprbarq'},{isStatic:true,fetcher:async(url,options)=>{call={url,options};assert.equal(nodes['button[type=submit]'].disabled,true);return {ok:true,json:async()=>({ok:true})}}});
 await form.onsubmit({preventDefault(){}});
 assert.equal(call.url,'https://formspree.io/f/xpprbarq');assert.equal(call.options.headers.Accept,'application/json');
 assert.deepEqual(JSON.parse(call.options.body),{name:'Test',email:'example@example.com',message:'A mock message only.'});
 assert.equal(form.resets,1);assert.equal(nodes['.contact-success'].hidden,false);assert.equal(nodes['button[type=submit]'].disabled,false);
});
test('service rejection preserves text and never displays submission animation',async()=>{
 const {form,nodes}=fixture();setupContact(form,{formspree_id:'xpprbarq'},{fetcher:async()=>({ok:false,json:async()=>({errors:[{message:'Please check your email.'}]})})});
 await form.onsubmit({preventDefault(){}});assert.equal(form.resets,0);assert.equal(nodes['.contact-success'].hidden,true);assert.equal(nodes['.form-status'].textContent,'Please check your email.');assert.equal(nodes['button[type=submit]'].disabled,false);
});
test('Python preview uses the same replacement Formspree form as the public site',async()=>{
 const {form,nodes}=fixture();let endpoint;
 setupContact(form,{formspree_id:'xpprbarq'},{fetcher:async url=>{endpoint=url;return {ok:true,json:async()=>({ok:true})}}});
 await form.onsubmit({preventDefault(){}});
 assert.equal(endpoint,'https://formspree.io/f/xpprbarq');assert.equal(form.resets,1);
 assert.equal(nodes['.form-status'].textContent,'Thank you. Your message was submitted successfully.');
});
test('Python inbox is used only when no Formspree form is configured',async()=>{
 const {form,nodes}=fixture();let endpoint;
 setupContact(form,{formspree_id:''},{fetcher:async url=>{endpoint=url;return {ok:true,json:async()=>({ok:true})}}});
 await form.onsubmit({preventDefault(){}});
 assert.equal(endpoint,'/api/contact');assert.equal(form.resets,1);
 assert.equal(nodes['.form-status'].textContent,'Thank you. Your message is in my portfolio inbox.');
});
test('network failure preserves input and restores the submit button',async()=>{
 const {form,nodes}=fixture();setupContact(form,{formspree_id:'xpprbarq'},{fetcher:async()=>{throw Error('Network unavailable')}});
 await form.onsubmit({preventDefault(){}});assert.equal(form.resets,0);assert.equal(nodes['.contact-success'].hidden,true);assert.equal(nodes['button[type=submit]'].disabled,false);
});
test('honeypot blocks outbound requests',async()=>{
 const {form,nodes}=fixture();form.values.website='spam';setupContact(form,{formspree_id:'xpprbarq'},{fetcher:async()=>{throw Error('Must not send')}});
 await form.onsubmit({preventDefault(){}});assert.equal(form.resets,0);assert.equal(nodes['.form-status'].textContent,'');
});

test('drawn smile tracks the pointer, winks on activation and resets for the next submission',()=>{
 globalThis.matchMedia=()=>({matches:false});
 const {face,eyes,classes}=fixture(),control=setupSubmissionFace(face);
 control.reveal();assert.equal(face.hidden,false);assert.ok(classes.has('is-drawn'));
 face.onpointermove({clientX:54,clientY:46});assert.equal(eyes.style.transform,'translate(3px, 2px)');
 face.onpointerleave();assert.equal(eyes.style.transform,'translate(0px, 0px)');
 face.onclick();assert.ok(classes.has('is-winking'));control.reset();
 assert.equal(face.hidden,true);assert.equal(classes.size,0);
});
