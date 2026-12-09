export interface Params{mode:number;seed:number;pal:number;rev:boolean;bg:string;count:number;speed:number;size:number;cx:number;dist:number;trail:number}
export type NumKey="count"|"speed"|"size"|"cx"|"dist"|"trail";
export const DEF:Params={mode:0,seed:7,pal:0,rev:false,bg:"#0a0a0b",count:50,speed:45,size:50,cx:50,dist:50,trail:60};
export const PALS:[string,string[]][]=[["Aurora",["#7CFFCB","#4ADEDE","#7B6CFF","#C86BFF"]],["Ember",["#FFD166","#FF8F3F","#F2451C","#8C1C13"]],["Ocean",["#C2F5FF","#4CC9F0","#4361EE","#3A0CA3"]],["Sunset",["#FFE066","#FF9770","#FF4D6D","#7B2CBF"]],["Neon",["#F72585","#7209B7","#3A86FF","#00F5D4"]],["Mono",["#FFFFFF","#C9C9D1","#8A8A96","#4A4A55"]],["Synthwave",["#FF6AD5","#C774E8","#94D0FF","#FFD319"]],["Pastel",["#FFC8DD","#BDE0FE","#CDB4DB","#B9FBC0"]]];
export const MODES:{n:string;k:[NumKey,string][]}[]=[
{n:"Particle Field",k:[["count","Density"],["speed","Speed"],["size","Size"],["dist","Interaction radius"],["trail","Trail length"],["cx","Connections"]]},
{n:"Flow Field",k:[["count","Particle density"],["speed","Flow intensity"],["size","Line weight"],["cx","Noise scale"],["trail","Trail length"],["dist","Turbulence"]]},
{n:"Liquid Distortion",k:[["count","Blob count"],["speed","Viscosity (speed)"],["size","Blob size"],["dist","Distortion"],["trail","Smear"]]},
{n:"Geometric Morph",k:[["cx","Complexity"],["speed","Rotation speed"],["size","Scale"],["dist","Twist / morph"],["count","Symmetry"],["trail","Trail"]]},
{n:"Organic Forms",k:[["cx","Layers"],["speed","Movement"],["size","Scale"],["dist","Distortion"],["count","Lobes"],["trail","Trail"]]},
{n:"Noise Landscape",k:[["cx","Layers"],["speed","Wave speed"],["size","Height"],["dist","Noise scale"],["count","Contour lines"]]},
{n:"Wave Symphony",k:[["cx","Wave density"],["speed","Phase speed"],["size","Amplitude"],["dist","Frequency"],["count","Thickness"],["trail","Trail"]]},
{n:"Spiral Universe",k:[["count","Star density"],["speed","Rotation"],["size","Galaxy radius"],["cx","Arms"],["dist","Spiral tightness"],["trail","Trail"]]}];
