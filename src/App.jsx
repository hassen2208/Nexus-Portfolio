import { useCallback, useEffect, useRef, useState } from 'react';
import { useProgress } from '@react-three/drei';
import Scene from './components/Scene.jsx';
import EntranceScreen from './components/EntranceScreen.jsx';
import ProfileDialog from './components/ProfileDialog.jsx';
import { STATIONS, PLAYER_SPAWN } from './content/stations.js';
import { COPY, PORTFOLIO, ROOM_TITLES } from './content/experience-copy.js';
import { PROJECT_SHOWCASES } from './content/project-showcases.js';
import { useReducedMotion } from './hooks/useReducedMotion.js';
import { useRoomAmbience } from './hooks/useRoomAmbience.js';
import TouchJoystick from './components/TouchJoystick.jsx';
import GuidedTour from './components/GuidedTour.jsx';
import { TOUR_STOPS } from './content/guided-tour.js';

const START_SLIDES={ systems:'frontend', data:'sql', projects:'ecovision' };

function LoadStatus({lang}){
  const {active,progress}=useProgress();
  return active ? <div className="asset-loading" role="status">
    <span>{COPY[lang].dynamicLoading}</span><b>{Math.round(progress)}%</b>
    <div className="asset-loading__bar"><i style={{width:`${progress}%`}}/></div>
  </div> : null;
}
function LanguageSwitch({lang,onChange,light=false}){
  return <div className={'language-switch'+(light?' language-switch--light':'')} aria-label="Language / Idioma">
    <button type="button" className={lang==='en'?'is-active':''} onClick={()=>onChange('en')} aria-pressed={lang==='en'}>EN</button>
    <span aria-hidden="true">/</span>
    <button type="button" className={lang==='es'?'is-active':''} onClick={()=>onChange('es')} aria-pressed={lang==='es'}>ES</button>
  </div>;
}
export default function App(){
  const [language,setLanguage]=useState('en');
  const t=COPY[language];
  const [entered,setEntered]=useState(false);
  const [tourIndex,setTourIndex]=useState(null);
  const tourStop=tourIndex===null?null:TOUR_STOPS[tourIndex];
  const onEndTour=useCallback(()=>{
    setTourIndex(null);
    setEntered(false);
    setInspectionRoom(null);
    setProfileOpen(false);
    setHelp(false);
    touchDirectionRef.current={x:0,z:0};
    document.body.style.cursor='';
  },[]);
  const onStartTour=useCallback(()=>{setEntered(true);setInspectionRoom(null);setProfileOpen(false);touchDirectionRef.current={x:0,z:0};setTourIndex(0);},[]);
  const [boot3D,setBoot3D]=useState(false);
  useEffect(()=>{const t=window.setTimeout(()=>setBoot3D(true),1200);return ()=>window.clearTimeout(t);},[]);
  const [initialAssets,setInitialAssets]=useState({avatar:false,systems:false,data:false,projects:false,profile:false});
  const allAssetsReady=Object.values(initialAssets).every(Boolean);
  const onAssetReady=useCallback(key=>setInitialAssets(old=>old[key]?old:{...old,[key]:true}),[]);
  const [roomId,setRoomId]=useState(null);
  const [inspectionRoom,setInspectionRoom]=useState(null);
  const [profileOpen,setProfileOpen]=useState(false);
  const [profileNearby,setProfileNearby]=useState(false);
  const [consoleNearby,setConsoleNearby]=useState(false);
  const [analyticsNearby,setAnalyticsNearby]=useState(false);
  const [projectsNearby,setProjectsNearby]=useState(false);
  const [nearProjectId,setNearProjectId]=useState(null);
  const [selectedSlides,setSelectedSlides]=useState(START_SLIDES);
  const coordinates=useRef(null);
  const [zoomDistance,setZoomDistance]=useState(5.4);
  const [help,setHelp]=useState(false);
  const touchDirectionRef=useRef({x:0,z:0});
  const [touchRun,setTouchRun]=useState(false);
  const reducedMotion=useReducedMotion();
  const {enabled:soundEnabled,toggle:toggleSound,unlock,volume,setVolume}=useRoomAmbience({entered,roomId:tourStop?tourStop.room:roomId,reading:Boolean(inspectionRoom||profileOpen)});

  const room=STATIONS.find(s=>s.id===roomId)||null;
  const onRoomChange=useCallback(id=>{
    setRoomId(id);
    if(id!==null)setProfileNearby(false);
    if(id!=='systems')setConsoleNearby(false);
    if(id!=='data')setAnalyticsNearby(false);
    if(id!=='projects'){setProjectsNearby(false);setNearProjectId(null);}
  },[]);
  const onZoomBy=useCallback(delta=>setZoomDistance(v=>Math.min(9.5,Math.max(2.1,v+delta))),[]);
  const onPositionChange=useCallback(pos=>{
    const label = 'X '+pos.x.toFixed(1)+' / Z '+pos.z.toFixed(1);
    if (coordinates.current && coordinates.current.textContent !== label) coordinates.current.textContent = label;
  },[]);
  const nearbyForRoom=roomId==='systems'?consoleNearby:roomId==='data'?analyticsNearby:roomId==='projects'?Boolean(nearProjectId):false;
  const projectNearbyLabel=PROJECT_SHOWCASES.find(p=>p.id===nearProjectId)?.label||'';
  const openInspection=useCallback(()=>{
    const near=roomId==='systems'?consoleNearby:roomId==='data'?analyticsNearby:roomId==='projects'?Boolean(nearProjectId):false;
    if(near&&entered){
      if(roomId==='projects'&&nearProjectId)setSelectedSlides(old=>({...old,projects:nearProjectId}));
      setInspectionRoom(roomId);setHelp(false);touchDirectionRef.current={x:0,z:0};
    }
  },[roomId,consoleNearby,analyticsNearby,nearProjectId,entered]);
  const onRequestProject=useCallback(id=>{
    if(!entered||roomId!=='projects'||nearProjectId!==id)return;
    setSelectedSlides(old=>({...old,projects:id}));
    setInspectionRoom('projects');setHelp(false);touchDirectionRef.current={x:0,z:0};
  },[entered,roomId,nearProjectId]);
  const closeInspection=useCallback(()=>setInspectionRoom(null),[]);
  const openProfile=useCallback(()=>{
    if(!entered||inspectionRoom)return;
    setProfileOpen(true);
    document.body.style.cursor='';
    setHelp(false);
    touchDirectionRef.current={x:0,z:0};
  },[entered,inspectionRoom]);
  const closeProfile=useCallback(()=>setProfileOpen(false),[]);
  const onSelectSlide=useCallback(id=>setSelectedSlides(state=>inspectionRoom?{...state,[inspectionRoom]:id}:state),[inspectionRoom]);
  const cycleSlide=useCallback(delta=>{
    if(!inspectionRoom)return;
    const list=PORTFOLIO[language][inspectionRoom];
    setSelectedSlides(old=>{
      const index=list.findIndex(item=>item.id===old[inspectionRoom]);
      return {...old,[inspectionRoom]:list[(index+delta+list.length)%list.length].id};
    });
  },[inspectionRoom,language]);

  useEffect(()=>{document.documentElement.lang=language;},[language]);
  useEffect(()=>{
    const onKey=e=>{
      if(e.repeat||e.altKey||e.ctrlKey||e.metaKey||['INPUT','TEXTAREA','SELECT'].includes(document.activeElement?.tagName))return;
      const k=e.key.toLowerCase();
      if(tourStop)return;
      if(k==='escape') { if(profileOpen)closeProfile(); else if(inspectionRoom)closeInspection(); else setHelp(false); return; }
      if(profileOpen)return;
      if(inspectionRoom){
        if(k==='e'||k==='arrowright'){e.preventDefault();cycleSlide(1);}
        if(k==='arrowleft'){e.preventDefault();cycleSlide(-1);}
        return;
      }
      if(k==='e'&&roomId===null&&profileNearby){e.preventDefault();openProfile();return;}
      if(k==='e'&&nearbyForRoom){e.preventDefault();openInspection();return;}
      if(k==='h')setHelp(v=>!v);
      if(k==='+'||k==='=')onZoomBy(-0.45);
      if(k==='-'||k==='_')onZoomBy(0.45);
    };
    window.addEventListener('keydown',onKey);
    return ()=>window.removeEventListener('keydown',onKey);
  },[roomId,nearbyForRoom,inspectionRoom,profileOpen,profileNearby,openProfile,closeProfile,openInspection,closeInspection,onZoomBy,cycleSlide,tourStop]);
  useEffect(()=>()=>{document.body.style.cursor='';},[]);

  const displayedTitle=roomId?ROOM_TITLES[language][roomId]:t.room0;
  const touchActionLabel = roomId===null && profileNearby ? 'CV' : (roomId==='projects'?t.actionWarm:t.action);

  return <div className="nexus-app">
    <a className="skip-link" href="#nexus-world">{t.skip}</a>
    <main className="nexus-world" id="nexus-world" aria-label="NEXUS interactive three-dimensional portfolio">
      {boot3D && <Scene experienceStarted={entered} onAssetReady={onAssetReady} preloadAllAssets={true}
        roomId={roomId} onRoomChange={onRoomChange} onPositionChange={onPositionChange}
        onConsoleProximityChange={setConsoleNearby} consoleNearby={consoleNearby}
        onAnalyticsProximityChange={setAnalyticsNearby} analyticsNearby={analyticsNearby}
        onProjectsProximityChange={setProjectsNearby} projectsNearby={projectsNearby}
        inspectionRoom={inspectionRoom} profileOpen={profileOpen} profileNearby={profileNearby} onOpenProfile={openProfile} onProfileProximityChange={setProfileNearby} lang={language} onCloseInspection={closeInspection}
        onSelectSlide={onSelectSlide} selectedSlides={selectedSlides}
        selectedAnalyticsSkill={selectedSlides.data} onSelectAnalyticsSkill={id=>setSelectedSlides(o=>({...o,data:id}))}
        selectedNode={selectedSlides.systems} onSelectNode={id=>setSelectedSlides(o=>({...o,systems:id}))}
        onProjectFocusChange={setNearProjectId} activeProjectId={selectedSlides.projects} onRequestProject={onRequestProject}
        reducedMotion={reducedMotion} touchDirectionRef={touchDirectionRef} touchRun={touchRun} zoomDistance={zoomDistance} onZoomBy={onZoomBy} guideStop={tourStop}/>}
      {entered&&!tourStop&&<LoadStatus lang={language}/>}      
      {/* Fully unmount the welcome screen after entering. Re-mounting it at the
          end of a guided tour clears its exit animation and pointer lock;
          otherwise the old exiting=true state leaves an invisible overlay. */}
      {!entered && <EntranceScreen ready={allAssetsReady} unlock={unlock} entered={false} onEnter={mode=>{if(mode==='guided')onStartTour();else setEntered(true);}}
        reducedMotion={reducedMotion} lang={language} onLanguageChange={setLanguage}/>}
      {entered && <>
        <header className="nexus-hud-header">
          <div className="nexus-logotype">NEXUS<span>.</span><small>INTERACTIVE PORTFOLIO / HASSEN ORTIZ</small></div>
          <div className="nexus-header-actions">
            <LanguageSwitch lang={language} onChange={setLanguage}/>
            <button type="button" className={'nexus-sound-toggle'+(soundEnabled?' is-active':'')} aria-pressed={soundEnabled}
              title={soundEnabled?t.soundOff:t.soundOn} onClick={toggleSound}>{soundEnabled?'◖♫':'♪'} <span>{soundEnabled?t.soundOff:t.soundOn}</span></button>
            {soundEnabled && <input className="room-volume" type="range" min="0" max="100" value={Math.round(volume*100)}
              onPointerUp={e=>e.currentTarget.blur()} aria-label={language==='es'?'Volumen de la música':'Music volume'} onKeyDown={e=>e.stopPropagation()}
              onChange={e=>setVolume(Number(e.target.value)/100)}/>}
            {!inspectionRoom&&!tourStop&&<div className="zoom-controls" aria-label="Third-person zoom">
              <button onClick={()=>onZoomBy(0.65)} type="button" aria-label="Zoom out">−</button><span>ZOOM</span>
              <button onClick={()=>onZoomBy(-0.65)} type="button" aria-label="Zoom in">+</button>
            </div>}
            {!tourStop&&!inspectionRoom&&!profileOpen&&<button type="button" onClick={onStartTour} className="nexus-tour-button">{language==='es'?'RECORRIDO GUIADO':'GUIDED TOUR'}</button>}
            <button type="button" onClick={()=>setHelp(v=>!v)} aria-expanded={help}>{t.help} <kbd>H</kbd></button>
          </div>
        </header>
        {!inspectionRoom && !profileOpen && !tourStop && <>
          <div className="location-hud" aria-live="polite"><span className="location-hud__eyebrow">{t.thirdPerson}</span>
            <h1>{displayedTitle}</h1><p>{room?room.name:t.welcome}</p></div>
          <aside className="wayfinder wayfinder--enhanced" aria-label={t.navHeading}>
            <strong>{t.navHeading}</strong>
            {STATIONS.map((s,index)=><div className={'wayfinder__item'+(roomId===s.id?' wayfinder__item--active':'')} key={s.id}>
              <i style={{background:s.accent}}/><span>{index===0?'←':index===1?'↑':'→'}&nbsp; 0{index+1} / {index===0?t.systems:index===1?t.analytics:t.projects}</span>
            </div>)}
          </aside>
          {roomId===null&&profileNearby&&<div className="interaction-hint interaction-hint--ready profile-hint" aria-live="polite">
            {t.profileNear} · <kbd>E</kbd> {t.profileAction}
            <button type="button" onClick={openProfile}>{t.profileAction}</button>
          </div>}
          {roomId && <div className={'interaction-hint'+(nearbyForRoom?' interaction-hint--ready':'')} aria-live="polite">
            {nearbyForRoom?<>{t.near} <kbd>E</kbd> {roomId==='projects'?`${t.actionWarm} · ${projectNearbyLabel}`:t.action}</>:t.needNear}
            {nearbyForRoom&&<button onClick={openInspection} type="button">{t.action}</button>}
          </div>}
        </>}
        {help&&!inspectionRoom&&!profileOpen&&!tourStop&&<aside className="control-hud" aria-label={t.helpTitle}>
          <strong>{t.helpTitle}</strong>
          {[t.helpMove,t.helpRun,t.helpCamera,t.helpFocus,t.helpNavigate,t.controlsMore].map(line=><p key={line}>{line}</p>)}
        </aside>}
        {inspectionRoom&&<div className="inspection-mode-hint" aria-live="polite">{t.firstPerson} <span>{t.exit}</span></div>}
        {!inspectionRoom&&!profileOpen&&!tourStop&&<nav className="touch-controls touch-controls--joystick" aria-label="Touch movement controls">
          <TouchJoystick movementRef={touchDirectionRef} label={language==='es'?'Joystick virtual':'Virtual joystick'} />
          <div className="touch-controls__actions">
            <button className={'touch-controls__pill'+(touchRun?' is-active':'')} type="button" onClick={()=>setTouchRun(v=>!v)}>{touchRun?'RUN':'WALK'}</button>
            <button className="touch-controls__pill" type="button" onClick={()=>onZoomBy(-0.55)}>+</button>
            <button className="touch-controls__pill" type="button" onClick={()=>onZoomBy(0.55)}>−</button>
            <button className="touch-controls__pill" type="button" aria-pressed={soundEnabled} onClick={toggleSound} aria-label={soundEnabled?t.soundOff:t.soundOn}>{soundEnabled?'♫':'♪'}</button>
            <button className="touch-controls__pill" type="button" onClick={()=>setHelp(v=>!v)}>?</button>
            {(nearbyForRoom || (roomId===null&&profileNearby))&&<button className="touch-controls__interact" type="button" onClick={roomId===null&&profileNearby?openProfile:openInspection}>E · {touchActionLabel}</button>}
          </div>
        </nav>}
        {tourStop&&<GuidedTour index={tourIndex} lang={language} onSetIndex={setTourIndex} onExit={onEndTour} reducedMotion={reducedMotion}/>}
        {profileOpen&&<ProfileDialog lang={language} onClose={closeProfile}/>}        
        <footer className="nexus-hud-footer"><span>NEXUS / SPRINT 03-04</span><span ref={coordinates}>X {PLAYER_SPAWN[0].toFixed(1)} / Z {PLAYER_SPAWN[2].toFixed(1)}</span><span>PROTOTYPE v0.14.0</span></footer>
      </>}
    </main>
  </div>;
}
