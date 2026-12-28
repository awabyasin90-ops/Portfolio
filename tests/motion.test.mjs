import test from 'node:test';
import assert from 'node:assert/strict';
import {setupAssemblyScroll,transitionTheme} from '../app/static/motion.js';
import {handwriting} from '../app/static/handwriting.js';

test('assembly separates with scroll, recombines, and has a reduced-motion still',()=>{
 let observer,scroll,top=0;
 globalThis.innerHeight=800;globalThis.addEventListener=(event,cb)=>{if(event==='scroll')scroll=cb};globalThis.removeEventListener=()=>{};globalThis.requestAnimationFrame=cb=>cb();
 globalThis.IntersectionObserver=class{constructor(cb){observer=cb}observe(){}};
 const layers=Array.from({length:3},()=>({style:{}})),labels=Array.from({length:3},()=>({style:{}})),meter={style:{}},caption={};
 const root={getBoundingClientRect:()=>({top,height:1600}),querySelectorAll:s=>s==='[data-layer]'?layers:labels,querySelector:s=>s==='.assembly-progress'?meter:caption};
 setupAssemblyScroll(root);observer([{isIntersecting:true}]);top=-800;scroll();assert.equal(layers[0].style.transform,'translateY(-90px)');assert.equal(layers[2].style.transform,'translateY(90px)');top=0;scroll();assert.equal(layers[0].style.transform,'translateY(0px)');top=-800;setupAssemblyScroll(root,true);assert.equal(layers[0].style.transform,'translateY(0px)');
});
test('theme sweeps from the left with a rounded edge and reduced motion skips animation',async()=>{
 globalThis.innerWidth=1000;globalThis.innerHeight=800;let options,keyframes,updates=0;
 globalThis.document={documentElement:{animate:(keys,opts)=>{keyframes=keys;options=opts;return {finished:Promise.resolve()}}},startViewTransition:update=>{update();return {ready:Promise.resolve(),finished:Promise.resolve()}}};
 const button={disabled:false,getBoundingClientRect:()=>({left:10,top:20,width:40,height:40})};
 await transitionTheme(button,()=>updates++);assert.equal(keyframes[0].clipPath,'inset(0 100% 0 0 round 0 0 0 0)');assert.ok(keyframes[2].clipPath.includes('50vh'));assert.equal(keyframes.at(-1).filter,'blur(0px)');assert.equal(options.duration,700);assert.equal(button.disabled,false);
 document.startViewTransition=()=>{throw Error('Must not animate')};await transitionTheme(button,()=>updates++,true);assert.equal(updates,2);
});
test('slower handwriting loops automatically, while Submitted plays only once',()=>{
 let frame,observer,time=0;
 globalThis.requestAnimationFrame=cb=>{frame=cb;return 1};globalThis.cancelAnimationFrame=()=>{};
 globalThis.IntersectionObserver=class{constructor(cb){observer=cb}observe(){}disconnect(){}};
 const durations=[];globalThis.document={hidden:false,createElementNS:()=>({style:{},setAttribute(){},animate(_,options){durations.push(options.duration);return {pause(){},cancel(){}}}})};
 const canvas=()=>({style:{},builds:0,append(){},replaceChildren(){this.builds++}});
 const advance=ms=>{for(let i=0;i<ms;i+=16)frame(time+=16)};
 const role=canvas();handwriting(role,['Design','Developer']);observer([{isIntersecting:true}]);advance(4000);assert.equal(role.builds,1);advance(3300);assert.equal(role.builds,2);assert.ok(durations.includes(300));assert.ok(durations.includes(650));
 const submitted=canvas(),control=handwriting(submitted,['Submitted'],false,{once:true});observer([{isIntersecting:true}]);advance(16000);assert.equal(submitted.builds,1);assert.equal(submitted.style.opacity,1);control.destroy();
});

test('fast Submitted completes before the smile and restarts their sequence on re-entry',()=>{
 let frame,observer,time=0,complete=0,replay=0;
 globalThis.requestAnimationFrame=cb=>{frame=cb;return 1};globalThis.cancelAnimationFrame=()=>{};
 globalThis.IntersectionObserver=class{constructor(cb){observer=cb}observe(){}disconnect(){}};
 globalThis.document={hidden:false,createElementNS:()=>({style:{},setAttribute(){},animate(){return {pause(){},cancel(){}}}})};
 const svg={style:{},append(){},replaceChildren(){}},advance=ms=>{for(let i=0;i<ms;i+=16)frame(time+=16)};
 const control=handwriting(svg,['Submitted'],false,{once:true,speed:2.4,onComplete:()=>complete++,onReplay:()=>replay++});
 observer([{isIntersecting:true}]);advance(1400);assert.equal(complete,0);
 advance(500);assert.equal(complete,1);advance(2000);assert.equal(complete,1);
 observer([{isIntersecting:false}]);observer([{isIntersecting:true}]);assert.equal(replay,2);
 advance(1900);assert.equal(complete,2);control.destroy();
});
