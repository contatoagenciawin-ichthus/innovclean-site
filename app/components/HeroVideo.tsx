"use client";
import { useEffect, useRef, useState } from "react";

export default function HeroVideo() {
  const video = useRef<HTMLVideoElement>(null);
  const [enabled,setEnabled] = useState(false);
  const [playing,setPlaying] = useState(false);
  useEffect(()=>{
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const connection = (navigator as Navigator & {connection?:{saveData?:boolean}}).connection;
    const update = () => setEnabled(!media.matches && !connection?.saveData);
    update(); media.addEventListener("change",update);
    return ()=>media.removeEventListener("change",update);
  },[]);
  useEffect(()=>{
    if(!enabled || !video.current) return;
    video.current.play().catch(()=>setPlaying(false));
  },[enabled]);
  function toggle(){
    if(!video.current) return;
    if(video.current.paused) video.current.play().catch(()=>setPlaying(false));
    else video.current.pause();
  }
  return <div className="hero-visual">
    <div className="hero-poster" aria-hidden="true"/>
    {enabled && <><video ref={video} muted playsInline loop autoPlay preload="metadata" poster="/media/hero-poster.webp" aria-hidden="true" onPlay={()=>setPlaying(true)} onPause={()=>setPlaying(false)}>
      <source src="/media/hero.webm" type="video/webm"/><source src="/media/hero.mp4" type="video/mp4"/>
    </video><button type="button" className="video-toggle" onClick={toggle} aria-label={playing?"Pause background video":"Play background video"}>{playing?"Ⅱ":"▶"}</button></>}
  </div>;
}
