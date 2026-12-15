const $ = id => document.getElementById(id);

const pad=$('pad'),ctx=pad.getContext('2d');
const tiny=document.createElement('canvas');
tiny.width=tiny.height=28;
const t=tiny.getContext('2d');
ctx.lineWidth=23;ctx.lineCap='round';ctx.lineJoin='round';ctx.strokeStyle='white';
let drawing=false;
function dense(x,w,b){return w.map((row,i)=>row.reduce((sum,v,j)=>sum+v*x[j],b[i]))}
function predict(){
 t.clearRect(0,0,28,28);
 t.drawImage(pad,0,0,28,28);
 const data=t.getImageData(0,0,28,28).data;
 const x=Array.from({length:784},(_,i)=>data[4*i+3]/255);
 const h=dense(x,model[0],model[1]).map(z=>Math.max(0,z));
 const y=dense(h,model[2],model[3]);
 const exp=y.map(z=>Math.exp(z-Math.max(...y)));
 const sum=exp.reduce((a,b)=>a+b);
 const blank=!x.some(Boolean);
 $('guess').textContent=blank?'—':y.indexOf(Math.max(...y));
 $('bars').replaceChildren(...exp.map((v,i)=>{
 const row=document.createElement('div'),bar=document.createElement('progress');
 bar.value=blank?0:v/sum;
 row.append(i,bar,Math.round(bar.value*100)+'%');return row;
 }));
}
function point(e){
 const r=pad.getBoundingClientRect();
 return [(e.clientX-r.left)*280/r.width,(e.clientY-r.top)*280/r.height];
}
pad.onpointerdown=e=>{
 pad.setPointerCapture(e.pointerId);drawing=true;ctx.beginPath();ctx.moveTo(...point(e));ctx.lineTo(...point(e));ctx.stroke();predict();
};
pad.onpointermove=e=>{if(drawing){ctx.lineTo(...point(e));ctx.stroke();predict()}};
pad.onlostpointercapture=()=>drawing=false;
$('clear').onclick=()=>{ctx.clearRect(0,0,280,280);predict()};
$('sample').onclick=()=>{
 ctx.clearRect(0,0,280,280);ctx.beginPath();ctx.moveTo(62,65);ctx.lineTo(215,65);ctx.lineTo(110,240);ctx.stroke();predict();
};
predict();
