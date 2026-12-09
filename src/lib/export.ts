import type {Engine} from "@/engine/Engine";
export const bus:{engine:Engine|null}={engine:null};
function download(blob:Blob,name:string){const u=URL.createObjectURL(blob),a=document.createElement("a");a.href=u;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(u),2000)}
export function exportPng(seed:number):Promise<boolean>{return new Promise(res=>{const cv=bus.engine?.cv;if(!cv)return res(false);cv.toBlob(b=>{if(b)download(b,`formless-${seed}.png`);res(!!b)},"image/png")})}
export const exportJson=(json:string,seed:number)=>download(new Blob([json],{type:"application/json"}),`formless-${seed}.json`);
