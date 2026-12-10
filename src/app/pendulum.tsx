'use client';
import {useEffect,useRef} from 'react';
export default function Pendulum(){
 const ref=useRef<SVGSVGElement>(null);
 useEffect(()=>{
  const svg=ref.current;if(!svg)return;
  const section=svg.closest('section');if(!section)return;
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const rope=svg.querySelector('.chain-rope'),pin=svg.querySelector('.chain-pin'),star=svg.querySelector('.chain-star');
  const n=24;let w=1,h=1,ax=0,ay=0,L=1,frame=0,last=0;
  let target:{x:number;y:number}|null=null;
  let points:{x:number;y:number;px:number;py:number}[]=[];
  function resize(){const r=section!.getBoundingClientRect();w=r.width;h=r.height;ax=w*.83;ay=Math.min(h*.22,150);L=Math.hypot(Math.max(ax,w-ax),h-ay)/n;svg!.setAttribute('viewBox',`0 0 ${w} ${h}`);star?.setAttribute('transform',`translate(${ax} ${ay})`);points=Array.from({length:n+1},(_,i)=>{const y=ay+i*Math.min(L,(h-ay-50)/n);return{x:ax,y,px:ax,py:y}});}
  function move(e:PointerEvent){const r=section!.getBoundingClientRect();target={x:Math.max(35,Math.min(w-35,e.clientX-r.left)),y:Math.max(40,Math.min(h-40,e.clientY-r.top))};}
  function leave(){target=null;}
  function draw(t:number){const dt=Math.min(1.5,(t-last)/16.67||1);last=t;const rest=Math.max(1,Math.min(h*.47,h-ay-65)/n);const len=target?Math.max(rest,Math.hypot(target.x-ax,target.y-ay)/n*1.03):rest;
   if(!reduced.matches){for(let i=1;i<=n;i++){const p=points[i],vx=(p.x-p.px)*.96,vy=(p.y-p.py)*.96;p.px=p.x;p.py=p.y;p.x+=vx;p.y+=vy+.35*dt*dt;if(target&&i===n){p.x+=(target.x-p.x)*.13;p.y+=(target.y-p.y)*.13;}}
   for(let k=0;k<32;k++){for(let i=1;i<=n;i++){const a=points[i-1],b=points[i],dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy)||1,f=(d-len)/d;if(i>1){a.x+=dx*f*.5;a.y+=dy*f*.5;}b.x-=dx*f*(i===1?1:.5);b.y-=dy*f*(i===1?1:.5);b.x=Math.max(i===n?35:0,Math.min(w-(i===n?35:0),b.x));b.y=Math.max(i===n?40:0,Math.min(h-(i===n?40:0),b.y));}}}else points.forEach((p,i)=>{p.x=p.px=ax;p.y=p.py=ay+i*rest;});
   rope?.setAttribute('points',points.map(p=>`${p.x},${p.y}`).join(' '));const b=points[n];pin?.setAttribute('transform',`translate(${b.x} ${b.y})`);frame=requestAnimationFrame(draw);}
  resize();const observer=new ResizeObserver(resize);observer.observe(section);section.addEventListener('pointermove',move);section.addEventListener('pointerleave',leave);frame=requestAnimationFrame(draw);return()=>{observer.disconnect();cancelAnimationFrame(frame);section.removeEventListener('pointermove',move);section.removeEventListener('pointerleave',leave);};
 },[]);
 return <svg ref={ref} className="sl-pendulum" aria-hidden="true"><polyline className="chain-rope" fill="none" stroke="#111" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/><g className="chain-star"><path d="M0 -10 L2.8 -3 L10 0 L2.8 3 L0 10 L-2.8 3 L-10 0 L-2.8 -3Z" fill="#111"/></g><g className="chain-pin"><text x="0" y="0" dominantBaseline="central" textAnchor="middle" fontFamily="Arial, sans-serif" fontWeight="900" fontSize="64" fill="#111">$</text></g></svg>;
}
