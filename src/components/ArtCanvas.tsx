"use client";
import {useEffect,useRef} from "react";
import {Engine} from "@/engine/Engine";
import {useArt} from "@/store/artworkStore";
import {bus} from "@/lib/export";
export default function ArtCanvas(){
const ref=useRef<HTMLCanvasElement>(null);
useEffect(()=>{const cv=ref.current;if(!cv||!cv.parentElement)return;const e=new Engine(cv,()=>useArt.getState().p);bus.engine=e;e.resize();e.init();e.start();
const unsub=useArt.subscribe((s,prev)=>{const a=s.p,b=prev.p;e.paused=s.paused;if(a.mode!==b.mode||a.seed!==b.seed||a.pal!==b.pal||a.rev!==b.rev||a.count!==b.count)e.init();else if(a.bg!==b.bg)e.clear()});
const ro=new ResizeObserver(()=>{e.resize();e.init()});ro.observe(cv.parentElement);
const pos=(ev:PointerEvent)=>{const r=cv.getBoundingClientRect();e.mouse={x:ev.clientX-r.left,y:ev.clientY-r.top}};
const mv=(ev:PointerEvent)=>pos(ev),dn=(ev:PointerEvent)=>{e.down=true;pos(ev);cv.setPointerCapture(ev.pointerId)},up=()=>{e.down=false},lv=()=>{if(!e.down)e.mouse=null};
cv.addEventListener("pointermove",mv);cv.addEventListener("pointerdown",dn);cv.addEventListener("pointerup",up);cv.addEventListener("pointerleave",lv);
return()=>{unsub();ro.disconnect();e.stop();bus.engine=null;cv.removeEventListener("pointermove",mv);cv.removeEventListener("pointerdown",dn);cv.removeEventListener("pointerup",up);cv.removeEventListener("pointerleave",lv)}},[]);
return <canvas ref={ref} aria-label="Generative artwork canvas" className="absolute inset-0 h-full w-full cursor-crosshair touch-none"/>}
