export const TAU=Math.PI*2;
export const lerp=(a:number,b:number,u:number)=>a+(b-a)*u;
export const mul=(a:number)=>()=>{a|=0;a=a+0x6D2B79F5|0;let x=Math.imul(a^a>>>15,1|a);x=x+Math.imul(x^x>>>7,61|x)^x;return((x^x>>>14)>>>0)/4294967296};
export function makeNoise(seed:number){const r=mul(seed*977),perm=new Float32Array(1024).map(()=>r());
return(x:number,y:number)=>{const xi=Math.floor(x),yi=Math.floor(y),xf=x-xi,yf=y-yi,h=(a:number,b:number)=>perm[(a&31)*32+(b&31)],u=xf*xf*(3-2*xf),v=yf*yf*(3-2*yf);
return lerp(lerp(h(xi,yi),h(xi+1,yi),u),lerp(h(xi,yi+1),h(xi+1,yi+1),u),v)}}
