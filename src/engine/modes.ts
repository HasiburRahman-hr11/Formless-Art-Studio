import {TAU,lerp} from "./core";
import type {Engine} from "./Engine";
function poly(c:CanvasRenderingContext2D,cx:number,cy:number,r:number,n:number,rot:number){c.beginPath();for(let i=0;i<=n;i++){const a=rot+i/n*TAU,x=cx+Math.cos(a)*r,y=cy+Math.sin(a)*r;if(i)c.lineTo(x,y);else c.moveTo(x,y)}}
export const R:((e:Engine)=>void)[]=[
// 0 Particle Field
e=>{const{ctx,S,W,H,mouse,down,P,rng,rgba,fade,tr}=e;fade(tr());const rad=40+S.dist*2.5,sz=.5+S.size/25,sp=.4+S.speed/25,pw=down?-1:1;ctx.globalCompositeOperation="lighter";
for(const p of P){if(mouse){const dx=mouse.x-p.x,dy=mouse.y-p.y,d=Math.hypot(dx,dy);if(d<rad&&d>1){const f=(1-d/rad)*.5*pw;p.vx+=dx/d*f;p.vy+=dy/d*f}}
p.vx=(p.vx+(rng()-.5)*.06)*.985;p.vy=(p.vy+(rng()-.5)*.06)*.985;p.x+=p.vx*sp;p.y+=p.vy*sp;if(p.x<0)p.x=W;if(p.x>W)p.x=0;if(p.y<0)p.y=H;if(p.y>H)p.y=0;
ctx.fillStyle=rgba(p.c,.9);ctx.beginPath();ctx.arc(p.x,p.y,sz,0,TAU);ctx.fill()}
const n=Math.min(P.length,220),lim=S.cx*1.2;if(lim>5){ctx.lineWidth=.6;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){const a=P[i],b=P[j],d=Math.hypot(a.x-b.x,a.y-b.y);if(d<lim){ctx.strokeStyle=rgba(a.c,(1-d/lim)*.35);ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke()}}}},
// 1 Flow Field
e=>{const{ctx,S,W,H,t,mouse,down,P,rng,n2,cm,fade,tr}=e;fade(tr()*.5);ctx.globalCompositeOperation="lighter";const sc=.0015+S.cx*.00006,sp=S.speed/12,tb=S.dist/20;ctx.lineWidth=.4+S.size/40;
for(const p of P){const a=n2(p.x*sc*30+t*.1,p.y*sc*30)*TAU*(1.5+tb*.2)+(mouse?Math.atan2(mouse.y-p.y,mouse.x-p.x)*.15*(down?-1:1):0),ox=p.x,oy=p.y;p.x+=Math.cos(a)*sp;p.y+=Math.sin(a)*sp;
ctx.strokeStyle=cm(p.u+p.x/W*.3,.45);ctx.beginPath();ctx.moveTo(ox,oy);ctx.lineTo(p.x,p.y);ctx.stroke();if(p.x<0||p.x>W||p.y<0||p.y>H){p.x=rng()*W;p.y=rng()*H}}},
// 2 Liquid Distortion
e=>{const{ctx,S,W,H,t,mouse,P,rgba,fade,tr}=e;fade(tr()*.6+.04);ctx.globalCompositeOperation="lighter";const D=S.dist/50,R0=Math.min(W,H)*(.12+S.size/250);
for(const p of P){const tx=W/2+Math.sin(t*p.fa+p.a)*W*.3*D+Math.sin(t*.7*p.fb)*W*.1,ty=H/2+Math.cos(t*p.fb+p.b)*H*.3*D;let dx=0,dy=0;if(mouse){const mx=mouse.x-tx,my=mouse.y-ty,d=Math.hypot(mx,my)+1;if(d<300){dx=mx/d*(300-d)*.3;dy=my/d*(300-d)*.3}}
p.x=lerp(p.x||tx,tx+dx,.08);p.y=lerp(p.y||ty,ty+dy,.08);const r=R0*p.r*(1+.25*Math.sin(t*2+p.a)),g=ctx.createRadialGradient(p.x,p.y,0,p.x,p.y,r);g.addColorStop(0,rgba(p.c,.55));g.addColorStop(.5,rgba(p.c+1,.2));g.addColorStop(1,rgba(p.c,0));ctx.fillStyle=g;ctx.fillRect(p.x-r,p.y-r,r*2,r*2)}},
// 3 Geometric Morph
e=>{const{ctx,S,W,H,t,cm,fade,tr}=e;fade(tr());ctx.globalCompositeOperation="lighter";const L=3+Math.floor(S.cx/4),sym=2+Math.floor(S.count/12),R0=Math.min(W,H)*(.2+S.size/160),tw=(S.dist-50)/200;ctx.lineWidth=1.2;
for(let i=0;i<L;i++){const u=i/L,r=R0*(.15+u*.85)*(1+.06*Math.sin(t*2+i)),n=3+(i%5);ctx.strokeStyle=cm(u+t*.03,.7);
for(let k=0;k<sym;k++){const a=k/sym*TAU;poly(ctx,W/2+Math.cos(a)*R0*.25*u,H/2+Math.sin(a)*R0*.25*u,r*.6,n,t*(i%2?1:-1)*.5+i*tw);ctx.stroke()}}},
// 4 Organic Forms
e=>{const{ctx,S,W,H,t,n2,cm,fade,tr}=e;fade(tr()*.7+.05);ctx.globalCompositeOperation="lighter";const L=2+Math.floor(S.cx/8),lo=3+Math.floor(S.count/10),R0=Math.min(W,H)*(.1+S.size/260),D=S.dist/60;
for(let l=0;l<L;l++){const pts:number[][]=[],N=Math.max(6,lo+4);for(let i=0;i<N;i++){const a=i/N*TAU,rr=R0*(1+l*.25)*(1+D*.8*(n2(Math.cos(a)*1.5+l*5+10,Math.sin(a)*1.5+t*.3)-.5));pts.push([W/2+Math.cos(a)*rr,H/2+Math.sin(a)*rr*.9])}
ctx.beginPath();for(let i=0;i<N;i++){const p=pts[i],q=pts[(i+1)%N],mx=(p[0]+q[0])/2,my=(p[1]+q[1])/2;if(i)ctx.quadraticCurveTo(p[0],p[1],mx,my);else ctx.moveTo(mx,my)}const p=pts[0],q=pts[1];ctx.quadraticCurveTo(p[0],p[1],(p[0]+q[0])/2,(p[1]+q[1])/2);
ctx.fillStyle=cm(l/L,.12);ctx.fill();ctx.strokeStyle=cm(l/L,.6);ctx.lineWidth=1.2;ctx.stroke()}},
// 5 Noise Landscape
e=>{const{ctx,S,W,H,t,mouse,n2,cm,clear}=e;clear();const L=4+Math.floor(S.cx/8),sc=.004+S.dist*.00012,amp=H*(.1+S.size/300);
for(let l=0;l<L;l++){const u=l/(L-1),by=H*(.35+.6*u),hy=(x:number)=>by-n2(x*sc*20+l*7,t*.25+l)*amp*(.5+u);ctx.beginPath();ctx.moveTo(0,H);for(let x=0;x<=W+6;x+=6){let y=hy(x);if(mouse)y-=Math.max(0,1-Math.abs(x-mouse.x)/150)*20*u;ctx.lineTo(x,y)}ctx.lineTo(W,H);ctx.closePath();
const g=ctx.createLinearGradient(0,by-amp,0,H);g.addColorStop(0,cm(u*.7+.05,.95));g.addColorStop(1,S.bg);ctx.fillStyle=g;ctx.fill();ctx.strokeStyle=cm(u*.7+.2,.9);ctx.lineWidth=1.2;ctx.stroke();
if(S.count>20){ctx.strokeStyle="rgba(255,255,255,.07)";const k=Math.floor(S.count/20);for(let c=1;c<=k;c++){ctx.beginPath();for(let x=0;x<=W+6;x+=6){const y=hy(x)+c*10;if(x)ctx.lineTo(x,y);else ctx.moveTo(x,y)}ctx.stroke()}}}},
// 6 Wave Symphony
e=>{const{ctx,S,W,H,t,mouse,cm,fade,tr}=e;fade(tr()*.8+.05);ctx.globalCompositeOperation="lighter";const L=3+Math.floor(S.cx/4),amp=H*(.04+S.size/700),fr=.003+S.dist*.00012;ctx.lineWidth=.6+S.count/30;
for(let i=0;i<L;i++){const u=i/L,by=H*(.15+.7*u);ctx.strokeStyle=cm(u+t*.02,.55);ctx.beginPath();for(let x=0;x<=W+4;x+=4){let y=by+Math.sin(x*fr*2+t+i*.5)*amp+Math.sin(x*fr*3.1-t*1.3+i)*amp*.5+Math.sin(x*fr*.7+t*.4+i*.2)*amp*.8;if(mouse){const d=x-mouse.x;y+=Math.exp(-d*d/20000)*(mouse.y-by)*.35}if(x)ctx.lineTo(x,y);else ctx.moveTo(x,y)}ctx.stroke()}},
// 7 Spiral Universe
e=>{const{ctx,S,W,H,t,mouse,down,P,rgba,cm,fade,tr}=e;fade(tr()*.5+.03);ctx.globalCompositeOperation="lighter";const R0=Math.min(W,H)*(.2+S.size/160),arms=2+Math.floor(S.cx/16),tw=2+S.dist/12,sp=S.speed/600;
for(const p of P){const r=p.r*R0,a=p.arm%arms/arms*TAU+Math.log(1+p.r*tw*3)*tw*.35+p.j*.5*(1-p.r*.5)+t*sp*60/(1+r*.02);let x=W/2+Math.cos(a)*r;const y=H/2+Math.sin(a)*r*.62;if(mouse){const d=Math.hypot(mouse.x-x,mouse.y-y);if(d<90)x+=(x-mouse.x)*(1-d/90)*.3*(down?-1:1)}
ctx.fillStyle=cm(p.c*.6+p.r*.4,.3+p.s*.6);const s=p.s>.97?2.2:1.1;ctx.fillRect(x,y,s,s)}
const g=ctx.createRadialGradient(W/2,H/2,0,W/2,H/2,R0*.25);g.addColorStop(0,rgba(0,.5));g.addColorStop(1,rgba(0,0));ctx.fillStyle=g;ctx.fillRect(0,0,W,H)}];
