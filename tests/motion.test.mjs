import test from 'node:test';
import assert from 'node:assert/strict';
import {setupAssemblyScroll,transitionTheme,themeSweepFrames} from '../app/static/motion.js';
import {handwriting} from '../app/static/handwriting.js';

test('assembly separates with scroll, recombines, and has a reduced-motion still',()=>{
 let observer,scroll,top=0;
 globalThis.innerHeight=800;globalThis.addEventListener=(event,cb)=>{if(event==='scroll')scroll=cb};globalThis.removeEventListener=()=>{};globalThis.requestAnimationFrame=cb=>cb();
 globalThis.IntersectionObserver=class{constructor(cb){observer=cb}observe(){}};
 const layers=Array.from({length:3},()=>({style:{}})),labels=Array.from({length:3},()=>({style:{}})),meter={style:{}},caption={};
 const root={getBoundingClientRect:()=>({top,height:1600}),querySelectorAll:s=>s==='[data-layer]'?layers:labels,querySelector:s=>s==='.assembly-progress'?meter:caption};
 setupAssemblyScroll(root);observer([{isIntersecting:true}]);top=-800;scroll();assert.equal(layers[0].style.transform,'translateY(-90px)');assert.equal(layers[2].style.transform,'translateY(90px)');top=0;scroll();assert.equal(layers[0].style.transform,'translateY(0px)');top=-800;setupAssemblyScroll(root,true);assert.equal(layers[0].style.transform,'translateY(0px)');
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

test('Submitted uses the normal cadence and draws the smile afterward on each entry',()=>{
 let frame,observer,time=0,complete=0,replay=0;
 globalThis.requestAnimationFrame=cb=>{frame=cb;return 1};globalThis.cancelAnimationFrame=()=>{};
 globalThis.IntersectionObserver=class{constructor(cb){observer=cb}observe(){}disconnect(){}};
 globalThis.document={hidden:false,createElementNS:()=>({style:{},setAttribute(){},animate(){return {pause(){},cancel(){}}}})};
 const svg={style:{},append(){},replaceChildren(){}},advance=ms=>{for(let i=0;i<ms;i+=16)frame(time+=16)};
 const control=handwriting(svg,['Submitted'],false,{once:true,onComplete:()=>complete++,onReplay:()=>replay++});
 observer([{isIntersecting:true}]);advance(3600);assert.equal(complete,0);
 advance(700);assert.equal(complete,1);advance(2000);assert.equal(complete,1);
 observer([{isIntersecting:false}]);observer([{isIntersecting:true}]);assert.equal(replay,2);
 advance(4300);assert.equal(complete,2);control.destroy();
});

for(const interrupted of [false,true])test(`direct theme animation ignores Reduce Motion and cleans up (interrupted: ${interrupted})`,async()=>{
 let theme='light',mounted=[],created=[],draw;
 globalThis.innerWidth=1000;globalThis.innerHeight=800;globalThis.scrollY=350;globalThis.scrollX=0;
 globalThis.matchMedia=()=>({matches:true});
 globalThis.requestAnimationFrame=cb=>{if(interrupted)throw Error('Animation interrupted');draw=cb};
 globalThis.getComputedStyle=()=>({*[Symbol.iterator](){yield '--paper'},getPropertyValue:()=>theme,backgroundColor:theme,color:theme});
 const body={cloneNode:()=>({style:{cssText:''},querySelectorAll:()=>[]}),append(...frames){mounted.push(...frames)}};
 globalThis.document={body,documentElement:{},startViewTransition(){throw Error('Must not use native transitions')},createElement:()=>{
  const frame={style:{setProperty(){}},setAttribute(){},append(){},remove(){mounted=mounted.filter(x=>x!==frame)}};created.push(frame);return frame
 }};
 const button={disabled:false,getBoundingClientRect:()=>({left:30,top:700,width:230,height:40}),querySelector:()=>({getBoundingClientRect:()=>({left:30,top:700,width:40,height:40})})};
 const running=transitionTheme(button,()=>theme='dark',true);
 if(!interrupted){
  assert.equal(mounted.length,2);assert.equal(button.disabled,true);
  draw(1000);assert.equal(created[1].style.clipPath,'circle(0px at 50px 720px)');
  draw(1310);assert.notEqual(created[1].style.clipPath,'circle(0px at 50px 720px)');assert.equal(button.disabled,true);
  draw(1620);
 }
 await running;
 assert.equal(created[0].style.backgroundColor,'light');assert.equal(created[1].style.backgroundColor,'dark');
 assert.equal(created[0].inert,true);assert.equal(created[1].inert,true);
 assert.equal(theme,'dark');assert.equal(mounted.length,0);assert.equal(button.disabled,false);
});

test('theme circle covers every corner from desktop and mobile icon positions',()=>{
 for(const [w,h,x,y] of [[1200,860,39,760],[390,844,40,710],[860,390,800,30]]){
  const frames=themeSweepFrames(w,h,{x,y}),end=frames.at(-1),radius=Number(end.clipPath.match(/circle\(([^p]+)/)[1]);
  for(const [cx,cy] of [[0,0],[w,0],[0,h],[w,h]])assert.ok(radius>=Math.hypot(cx-x,cy-y));
  assert.ok(frames.every(frame=>frame.clipPath.endsWith(`at ${x}px ${y}px)`)));
 }
});
