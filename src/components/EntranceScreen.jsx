import { useProgress } from '@react-three/drei';
import { useEffect, useRef, useState } from 'react';
import { COPY } from '../content/experience-copy.js';
/** Editorial, accessible bilingual gateway inspired by the user's fashion layout.
 * All major models are prepared behind the page; entry unlocks only on actual
 * avatar + room mounts and no active/failed transfers.
 */
export default function EntranceScreen({ready,entered,unlock,onEnter,reducedMotion,lang,onLanguageChange}){
  const {active,progress,loaded,total,errors}=useProgress();
  const [exiting,setExiting]=useState(false);
  const enterTimer=useRef(null);
  useEffect(()=>()=>window.clearTimeout(enterTimer.current),[]);
  if(entered)return null;
  const t=COPY[lang];
  const failed=errors?.length>0;
  const canEnter=ready&&!active&&!failed;
  const value=canEnter?100:active?Math.max(0,Math.min(99,Math.floor(progress))):total>0?99:0;
  const beginEntry=(mode='free')=>{
    if(!canEnter || exiting)return;
    unlock();
    if(reducedMotion){onEnter(mode);return;}
    setExiting(true);
    enterTimer.current=window.setTimeout(()=>onEnter(mode),700);
  };
  return <section className={'editorial-landing'+(reducedMotion?' editorial-landing--reduced':'')+(exiting?' editorial-landing--exit':'')} aria-label="Welcome to NEXUS">
    <div className="editorial-shell">
      <header className="editorial-header">
        <a href="#landing-intro" className="editorial-logo">NEXUS<span>®</span></a>
        <nav aria-label="Landing navigation">
          <a href="#landing-intro">{lang==='es'?'INICIO':'HOME'}</a>
          <a href="#landing-entry">{lang==='es'?'EXPLORAR':'EXPLORE'}</a>
          <a href="https://www.linkedin.com/in/hassen-ortiz/" target="_blank" rel="noopener noreferrer">LINKEDIN</a>
        </nav>
        <div className="language-switch language-switch--light" aria-label="Language / Idioma">
          <button type="button" aria-pressed={lang==='en'} className={lang==='en'?'is-active':''} onClick={()=>onLanguageChange('en')}>EN</button>
          <span>/</span><button type="button" aria-pressed={lang==='es'} className={lang==='es'?'is-active':''} onClick={()=>onLanguageChange('es')}>ES</button>
        </div>
      </header>
      <div className="editorial-hero" id="landing-intro">
        <div className="editorial-ambient" aria-hidden="true">
          <div className="editorial-portal"><i/><i/><i/><i/><span>THE WORLD BEYOND THE SCREEN</span></div>
          <div className="editorial-floorgrid"/>
        </div>
        <div className="editorial-hero-title" aria-hidden="true">NEXUS</div>
        <div className="editorial-hero-deck" aria-hidden="true">3D / 2026</div>
        <img src="/images/hassen-portrait.webp" className="editorial-portrait" alt="Portrait of Hassen, creator of NEXUS" width="1086" height="1448" fetchPriority="high"/>
        <div className="editorial-hero-left"><span className="editorial-index">01 / PORTFOLIO 2026</span>
          <span className="editorial-statement">{t.landingLabel}</span><h1>{t.landingTitle}<br/>{t.landingAccent}</h1>
          <p>{t.landingStory}</p></div>
        <div className="editorial-hero-right"><span className="editorial-index">HASSEN ORTIZ · SOFTWARE ENGINEERING</span>
          <h2>{t.landingAboutTitle}</h2><p>{t.landingAbout}</p></div>
      </div>
      <section className="editorial-bottom" id="landing-entry">
        <div className="editorial-overview"><span className="editorial-index">{t.landingRooms}</span>
          <div className="editorial-disciplines"><span>01 <b>{t.systems}</b></span><span>02 <b>{t.analytics}</b></span><span>03 <b>{t.projects}</b></span></div>
        </div>
        <div className="editorial-entry">
          <div className="editorial-status"><span>{failed?t.landingError:canEnter?t.landingReady:t.landingLoading}</span><b>{failed?'ERROR':`${value}%`}</b></div>
          <div className="editorial-meter" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={value} aria-label={t.landingStatus}><i style={{width:`${value}%`}}/></div>
          <button className="editorial-enter" type="button" disabled={!canEnter||exiting} onClick={()=>beginEntry('free')}>
            <span>{failed?t.landingError:canEnter?t.landingEnter:t.landingWait}</span><strong aria-hidden="true">↗</strong></button>
          <button className="editorial-tour-enter" type="button" disabled={!canEnter||exiting}
            onClick={()=>beginEntry('guided')}>{lang==='es'?'RECORRIDO GUIADO · ~74 S':'TAKE THE GUIDED TOUR · ~74 S'} <span aria-hidden="true">↗</span></button>
          <small>{failed?t.landingErrorHint:canEnter?t.landingHint:total?`${loaded}/${total} ASSETS`:'INITIALIZING / 3D WORLD'}</small>
        </div>
      </section>
      <footer className="editorial-footer"><span>{t.landingFooter}</span><span>{reducedMotion?'REDUCED MOTION':'DESIGN × CODE × SPACE'}</span></footer>
    </div>
  </section>;
}
