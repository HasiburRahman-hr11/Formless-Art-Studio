import {create} from "zustand";
import {DEF,PALS,type NumKey,type Params} from "@/data/modes";
const KEY="formless:v1",NUMS:NumKey[]=["count","speed","size","cx","dist","trail"];
const snap=(p:Params)=>JSON.stringify(p);
function sanitize(x:unknown):Params|null{if(!x||typeof x!=="object")return null;const o=x as Record<string,unknown>,p={...DEF};
for(const k of [...NUMS,"mode","seed","pal"] as const){if(typeof o[k]==="number"&&Number.isFinite(o[k]))p[k]=o[k] as number}
if(typeof o.rev==="boolean")p.rev=o.rev;if(typeof o.bg==="string"&&/^#[0-9a-f]{6}$/i.test(o.bg))p.bg=o.bg;
p.mode=Math.min(7,Math.max(0,Math.floor(p.mode)));p.pal=Math.min(PALS.length-1,Math.max(0,Math.floor(p.pal)));return p}
interface State{p:Params;paused:boolean;hist:string[];hi:number;toast:string;
hydrate:()=>void;patch:(x:Partial<Params>)=>void;commit:()=>void;undo:()=>void;redo:()=>void;randomize:(colorsOnly?:boolean)=>void;togglePause:()=>void;notify:(m:string)=>void;importJson:(s:string)=>boolean}
export const useArt=create<State>((set,get)=>({p:DEF,paused:false,hist:[snap(DEF)],hi:0,toast:"",
hydrate:()=>{try{const p=sanitize(JSON.parse(localStorage.getItem(KEY)??"null"));if(p)set({p,hist:[snap(p)],hi:0})}catch{localStorage.removeItem(KEY)}},
patch:x=>set(s=>({p:{...s.p,...x}})),
commit:()=>{const s=get(),n=snap(s.p);if(s.hist[s.hi]===n)return;const hist=[...s.hist.slice(0,s.hi+1),n].slice(-80);set({hist,hi:hist.length-1});try{localStorage.setItem(KEY,n)}catch{}},
undo:()=>{const s=get();if(s.hi>0)set({hi:s.hi-1,p:JSON.parse(s.hist[s.hi-1]) as Params});else get().notify("Nothing to undo")},
redo:()=>{const s=get();if(s.hi<s.hist.length-1)set({hi:s.hi+1,p:JSON.parse(s.hist[s.hi+1]) as Params});else get().notify("Nothing to redo")},
randomize:colorsOnly=>{const r=Math.random,x:Partial<Params>={pal:Math.floor(r()*PALS.length),rev:r()<.3};if(!colorsOnly){x.seed=Math.floor(r()*1e6);for(const k of NUMS)x[k]=Math.floor(25+r()*55)}get().patch(x);get().commit()},
togglePause:()=>set(s=>({paused:!s.paused})),
notify:m=>{set({toast:m});setTimeout(()=>{if(get().toast===m)set({toast:""})},1800)},
importJson:s=>{try{const p=sanitize(JSON.parse(s));if(!p)return false;get().patch(p);get().commit();return true}catch{return false}}}));
