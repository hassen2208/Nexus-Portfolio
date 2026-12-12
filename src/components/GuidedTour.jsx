import { useEffect, useState } from 'react';
import { TOUR_STOPS, TOUR_COPY, TOUR_TOTAL_SECONDS } from '../content/guided-tour.js';

export default function GuidedTour({ index, lang='en', onSetIndex, onExit, reducedMotion=false }) {
  const [paused,setPaused]=useState(false);
  const stop=TOUR_STOPS[index];
  const t=TOUR_COPY[lang]||TOUR_COPY.en;
  const item=t[stop.id];
  useEffect(()=>{
    if (paused || reducedMotion || document.hidden) return;
    const timer=window.setTimeout(()=>{
      if (index>=TOUR_STOPS.length-1) onExit();
      else onSetIndex(index+1);
    },stop.duration);
    return ()=>window.clearTimeout(timer);
  },[paused,index,onSetIndex,onExit,stop.duration,reducedMotion]);
  useEffect(()=>{
    const onKey=e=>{
      if(e.key==='Escape') { e.preventDefault(); onExit(); }
      else if(e.key==='ArrowRight') {e.preventDefault();index<TOUR_STOPS.length-1?onSetIndex(index+1):onExit();}
      else if(e.key==='ArrowLeft') {e.preventDefault();onSetIndex(Math.max(0,index-1));}
    };
    document.addEventListener('keydown',onKey);
    return ()=>document.removeEventListener('keydown',onKey);
  },[index,onSetIndex,onExit]);
  return <div className="nexus-guided" role="region" aria-label={t.eyebrow}>
    <div key={'wipe-'+index} className="nexus-guided__wipe" aria-hidden="true"/>
    <div key={stop.id} className="nexus-guided__panel" style={{'--guided-accent':stop.accent}}>
      <div className="nexus-guided__top"><span>{t.eyebrow}</span><span>{index+1} / {TOUR_STOPS.length}</span></div>
      <div className="nexus-guided__index">{item.kicker}</div>
      <h2>{item.title}</h2>
      <p>{item.body}</p>
      <div className="nexus-guided__tags">{item.tags.map(s=><span key={s}>{s}</span>)}</div>
      <div className="nexus-guided__actions">
        <button type="button" onClick={()=>onSetIndex(Math.max(index-1,0))} disabled={index===0}>{t.previous}</button>
        <button type="button" onClick={()=>{if(index===TOUR_STOPS.length-1)onExit();else onSetIndex(index+1);}}>{index===TOUR_STOPS.length-1?t.finishLabel:t.next} <span aria-hidden="true">→</span></button>
      </div>
      <div className="nexus-guided__meta"><button type="button" onClick={()=>setPaused(p=>!p)}>{paused?t.resume:t.pause}</button><button type="button" onClick={onExit}>{t.skip}</button></div>
      <div className="nexus-guided__segments" aria-label={`Scene ${index+1} / ${TOUR_STOPS.length}`}>{TOUR_STOPS.map((s,i)=><i key={s.id} className={i<=index?'is-on':''}/>)}</div>
      <small>{t.note} · {TOUR_TOTAL_SECONDS}s</small>
    </div>
  </div>;
}
