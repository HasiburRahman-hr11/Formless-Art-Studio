import {PALS,type Params} from "@/data/modes";
import {TAU,mul,makeNoise} from "./core";
import {R} from "./modes";
export type Particle=Record<string,number>;
export class Engine{
ctx:CanvasRenderingContext2D;W=0;H=0;t=0;paused=false;mouse:{x:number;y:number}|null=null;down=false;P:Particle[]=[];
rng=mul(1);n2=makeNoise(1);RGB:number[][]=[];private raf=0;private last=0;
constructor(public cv:HTMLCanvasElement,private get:()=>Params){const c=cv.getContext("2d");if(!c)throw new Error("Canvas 2D unavailable");this.ctx=c}
get S(){return this.get()}
rgba=(i:number,a:number)=>{const c=this.RGB[((i%4)+4)%4];return`rgba(${c[0]},${c[1]},${c[2]},${a})`};
cm=(u:number,a:number)=>{u=(((u%1)+1)%1)*4;const i=Math.floor(u),f=u-i,x=this.RGB[i%4],y=this.RGB[(i+1)%4];return`rgba(${(x[0]+(y[0]-x[0])*f)|0},${(x[1]+(y[1]-x[1])*f)|0},${(x[2]+(y[2]-x[2])*f)|0},${a})`};
tr=()=>1-this.S.trail/110;
clear=()=>{this.ctx.globalCompositeOperation="source-over";this.ctx.fillStyle=this.S.bg;this.ctx.fillRect(0,0,this.W,this.H)};
fade=(a:number)=>{const c=this.ctx;c.globalCompositeOperation="source-over";c.fillStyle=this.S.bg+Math.round(Math.max(.02,Math.min(1,a))*255).toString(16).padStart(2,"0");c.fillRect(0,0,this.W,this.H)};
resize(){const p=this.cv.parentElement;if(!p)return;const r=p.getBoundingClientRect(),d=Math.min(window.devicePixelRatio||1,2);this.W=r.width;this.H=r.height;this.cv.width=r.width*d;this.cv.height=r.height*d;this.ctx.setTransform(d,0,0,d,0,0);this.clear()}
init(){const S=this.S,{W,H}=this,rng=(this.rng=mul(S.seed)),m=S.mode,c=S.count,l=W<700?.5:1;this.n2=makeNoise(S.seed);
const cols=[...(PALS[S.pal]??PALS[0])[1]];if(S.rev)cols.reverse();this.RGB=cols.map(h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)));
this.clear();const P:Particle[]=(this.P=[]);
if(m===0)for(let i=0;i<Math.floor((20+c*5)*l);i++)P.push({x:rng()*W,y:rng()*H,vx:rng()-.5,vy:rng()-.5,c:i%4});
if(m===1)for(let i=0;i<Math.floor((100+c*25)*l);i++)P.push({x:rng()*W,y:rng()*H,c:i%4,u:rng()});
if(m===2)for(let i=0;i<3+Math.floor(c/8);i++)P.push({a:rng()*TAU,b:rng()*TAU,fa:.3+rng()*.7,fb:.3+rng()*.7,r:.6+rng()*.6,c:i%4,x:0,y:0});
if(m===7)for(let i=0;i<Math.floor((400+c*40)*l);i++)P.push({r:Math.pow(rng(),.7),a:rng()*TAU,arm:Math.floor(rng()*8),j:rng()-.5,c:rng(),s:rng()})}
start(){this.last=performance.now();const f=(now:number)=>{this.raf=requestAnimationFrame(f);const dt=Math.min(.05,(now-this.last)/1e3);this.last=now;if(this.paused||document.hidden)return;this.t+=dt*(.3+this.S.speed/40);R[this.S.mode](this)};this.raf=requestAnimationFrame(f)}
stop(){cancelAnimationFrame(this.raf)}
}
