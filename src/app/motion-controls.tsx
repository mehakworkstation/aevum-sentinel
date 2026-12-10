'use client';
import {useEffect,useRef,useState} from 'react';
import './motion-controls.css';
export default function MotionControls(){
 const [sound,S]=useState(true); const enabled=useRef(true); const audio=useRef<AudioContext|null>(null);
 useEffect(()=>{const root=document.querySelector('.sl,.dash');if(!root)return;const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('motion-visible');observer.unobserve(e.target)}}),{threshold:.12});root.querySelectorAll('h1,h2,h3').forEach(e=>{e.classList.add('motion-title');observer.observe(e)});function click(e:Event){if(!enabled.current||!(e.target instanceof Element)||!e.target.closest('button:not(:disabled),a[href]'))return;try{const ctx=audio.current??(audio.current=new AudioContext());void ctx.resume().catch(()=>{});const o=ctx.createOscillator(),g=ctx.createGain();o.type='sine';o.frequency.setValueAtTime(680,ctx.currentTime);o.frequency.exponentialRampToValueAtTime(260,ctx.currentTime+.075);g.gain.setValueAtTime(.035,ctx.currentTime);g.gain.exponentialRampToValueAtTime(.0001,ctx.currentTime+.1);o.connect(g);g.connect(ctx.destination);o.start();o.stop(ctx.currentTime+.11)}catch{}}root.addEventListener('click',click);return()=>{observer.disconnect();root.removeEventListener('click',click);void audio.current?.close().catch(()=>{})}},[]);
 return <button type="button" className="motion-sound" aria-pressed={sound} onClick={()=>{enabled.current=!sound;S(!sound)}}>{sound?'Sound on':'Sound off'}</button>;
}
