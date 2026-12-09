"use client";
import {useEffect,useRef,useState} from "react";
import {AnimatePresence,motion} from "framer-motion";
import {Download,FileJson,Maximize,Palette,Pause,Play,Redo2,Shuffle,SlidersHorizontal,Undo2,Layers,Upload} from "lucide-react";
import ArtCanvas from "./ArtCanvas";
import {MODES,PALS} from "@/data/modes";
import {useArt} from "@/store/artworkStore";
import {exportJson,exportPng} from "@/lib/export";
const btn="flex items-center gap-1.5 whitespace-nowrap rounded-md border border-[#222227] px-3 py-1.5 text-[#ececef] hover:border-[#44444c] hover:bg-[#17171b]";
export default function Studio(){
const {p,paused,toast,patch,commit,undo,redo,randomize,togglePause,notify,hydrate,importJson}=useArt();
const [open,setOpen]=useState<"L"|"R"|null>(null);const file=useRef<HTMLInputElement>(null);
const fs=()=>{if(document.fullscreenElement)void document.exitFullscreen();else void document.documentElement.requestFullscreen().catch(()=>notify("Fullscreen unavailable"))};
const png=async()=>notify((await exportPng(p.seed))?"Exported PNG":"Export failed");
useEffect(()=>{hydrate()},[hydrate]);
useEffect(()=>{const h=(ev:KeyboardEvent)=>{const t=ev.target as HTMLElement,k=ev.key.toLowerCase(),typing=t.tagName==="INPUT"&&(t as HTMLInputElement).type!=="range"&&(t as HTMLInputElement).type!=="checkbox";if(typing)return;
if((ev.ctrlKey||ev.metaKey)&&k==="z"){ev.preventDefault();if(ev.shiftKey)redo();else undo()}else if((ev.ctrlKey||ev.metaKey)&&k==="s"){ev.preventDefault();commit();notify("Saved")}else if(ev.ctrlKey||ev.metaKey||ev.altKey)return;
else if(k===" "&&t.tagName!=="BUTTON"){ev.preventDefault();togglePause()}else if(k==="r")randomize();else if(k==="f")fs();else if(k==="e")void png()};
window.addEventListener("keydown",h);return()=>window.removeEventListener("keydown",h)});
const panel=(s:"L"|"R")=>`overflow-y-auto bg-[#101013] p-4 max-md:fixed max-md:inset-x-0 max-md:bottom-[calc(52px+env(safe-area-inset-bottom,0px))] max-md:z-20 max-md:max-h-[55vh] max-md:border-t max-md:border-[#222227] max-md:transition-transform ${open===s?"":"max-md:translate-y-[120%]"} ${s==="L"?"md:border-r":"md:border-l"} md:border-[#222227]`;
const mode=MODES[p.mode];
return <div className="grid h-full grid-cols-1 grid-rows-[48px_1fr_52px] pt-[env(safe-area-inset-top,0px)] md:grid-cols-[210px_1fr_250px]">
<header className="flex items-center gap-2 border-b border-[#222227] bg-[#101013] px-3.5 md:col-span-3">
<button className={`${btn} md:hidden`} aria-label="Open modes" onClick={()=>setOpen(open==="L"?null:"L")}><Layers size={15}/>Modes</button>
<h1 className="mr-auto font-display text-[22px] italic max-md:mx-auto">Formless<span className="ml-3 font-sans text-[11px] not-italic text-[#8b8b95] max-md:hidden">Make something out of nothing.</span></h1>
<button className={`${btn} md:hidden`} aria-label="Open properties" onClick={()=>setOpen(open==="R"?null:"R")}><SlidersHorizontal size={15}/>Props</button></header>
<aside className={panel("L")} aria-label="Creative modes"><h2 className="mb-2.5 text-[10px] font-medium uppercase tracking-[.14em] text-[#8b8b95]">Modes</h2>
{MODES.map((m,i)=><button key={m.n} aria-pressed={i===p.mode} onClick={()=>{patch({mode:i});commit();setOpen(null)}} className={`mb-0.5 block w-full rounded-md px-2.5 py-2.5 text-left ${i===p.mode?"bg-[#1a1a20] text-[#ececef] shadow-[inset_2px_0_#8affd0]":"text-[#8b8b95] hover:bg-[#14141a]"}`}><span className="mr-2 tabular-nums opacity-50">0{i+1}</span>{m.n}</button>)}</aside>
<main className="relative min-h-0 min-w-0"><ArtCanvas/><p className="pointer-events-none absolute bottom-3 left-3.5 text-[11px] text-white/60">Move to interact · hold to repel · Space pause · R randomize</p></main>
<aside className={panel("R")} aria-label="Properties"><h2 className="mb-2.5 text-[10px] font-medium uppercase tracking-[.14em] text-[#8b8b95]">{mode.n}</h2>
<AnimatePresence mode="wait"><motion.div key={p.mode} initial={{opacity:0,y:6}} animate={{opacity:1,y:0}} exit={{opacity:0}} transition={{duration:.15}}>
{mode.k.map(([k,l])=><div key={k} className="mb-3.5"><label htmlFor={`s_${k}`} className="mb-1.5 flex justify-between text-[#8b8b95]">{l}<output className="tabular-nums text-[#ececef]">{p[k]}</output></label>
<input id={`s_${k}`} type="range" min={0} max={100} value={p[k]} onChange={e=>patch({[k]:Number(e.target.value)})} onPointerUp={commit} onKeyUp={commit}/></div>)}</motion.div></AnimatePresence>
<h2 className="mb-2.5 mt-5 text-[10px] font-medium uppercase tracking-[.14em] text-[#8b8b95]">Palette</h2>
<div className="grid grid-cols-2 gap-1.5">{PALS.map(([n,c],i)=><button key={n} aria-label={`Palette ${n}`} aria-pressed={i===p.pal} onClick={()=>{patch({pal:i});commit()}} className={`flex flex-col gap-1 rounded-md border p-1.5 text-left text-[11px] ${i===p.pal?"border-[#8affd0] text-[#ececef]":"border-[#222227] text-[#8b8b95]"}`}><span className="flex h-3.5 overflow-hidden rounded-sm">{c.map(x=><b key={x} className="flex-1" style={{background:x}}/>)}</span>{n}</button>)}</div>
<label className="my-3 flex items-center gap-2 text-[#8b8b95]"><input type="checkbox" checked={p.rev} onChange={e=>{patch({rev:e.target.checked});commit()}}/>Reverse palette</label>
<label htmlFor="bg" className="mb-1.5 block text-[#8b8b95]">Background</label><input id="bg" type="color" value={p.bg} onChange={e=>patch({bg:e.target.value})} onBlur={commit} className="h-8 w-full rounded-md border border-[#222227] bg-transparent p-0.5"/></aside>
<footer className="flex items-center justify-start gap-2 overflow-x-auto border-t border-[#222227] bg-[#101013] px-3.5 md:col-span-3 md:justify-center">
<button className={btn} onClick={togglePause} aria-label={paused?"Resume":"Pause"}>{paused?<Play size={15}/>:<Pause size={15}/>}{paused?"Resume":"Pause"}</button>
<button className={btn} onClick={()=>randomize()}><Shuffle size={15}/>Randomize</button>
<button className={btn} onClick={()=>randomize(true)}><Palette size={15}/>Colors</button>
<button className={btn} onClick={undo} aria-label="Undo"><Undo2 size={15}/></button><button className={btn} onClick={redo} aria-label="Redo"><Redo2 size={15}/></button>
<button className={btn} onClick={()=>void png()}><Download size={15}/>PNG</button>
<button className={btn} onClick={()=>{exportJson(JSON.stringify(p,null,2),p.seed);notify("Saved configuration")}}><FileJson size={15}/>JSON</button>
<button className={btn} onClick={()=>file.current?.click()}><Upload size={15}/>Import</button>
<input ref={file} type="file" accept="application/json" hidden onChange={async e=>{const f=e.target.files?.[0];e.target.value="";if(f)notify(importJson(await f.text())?"Imported":"Invalid configuration file")}}/>
<button className={btn} onClick={fs} aria-label="Fullscreen"><Maximize size={15}/></button></footer>
<AnimatePresence>{toast&&<motion.div role="status" initial={{opacity:0,y:-8}} animate={{opacity:1,y:0}} exit={{opacity:0}} className="fixed left-1/2 top-14 z-30 -translate-x-1/2 rounded-md border border-[#222227] bg-[#1d1d23] px-3.5 py-2">{toast}</motion.div>}</AnimatePresence>
</div>}
