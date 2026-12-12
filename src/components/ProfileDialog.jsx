import { useEffect, useRef } from 'react';
import { COPY } from '../content/experience-copy.js';
import { LINKEDIN_URL, RESUME_PDF, GITHUB_URL } from '../content/profile.js';

/** Native HTML dialog overlay deliberately avoids unreadable 3D-sized PDF text.
 * The paper itself is a floating world-space object in the hub.
 */
export default function ProfileDialog({lang='en',onClose}) {
  const closeRef=useRef(null);
  const t=COPY[lang];
  useEffect(()=>{
    const prior=document.activeElement;
    closeRef.current?.focus();
    const onKey=e=>{
      if(e.key==='Tab'){
        const controls=Array.from(document.querySelectorAll('.profile-dialog button, .profile-dialog a'))
          .filter(node=>!node.hasAttribute('disabled'));
        if(!controls.length)return;
        const first=controls[0], last=controls[controls.length-1];
        if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}
        else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}
      }
    };
    document.addEventListener('keydown',onKey);
    return()=>{document.removeEventListener('keydown',onKey);prior?.focus?.();};
  },[]);
  return <div className="profile-overlay" onMouseDown={e=>{if(e.target===e.currentTarget)onClose();}}>
    <section className="profile-dialog" role="dialog" aria-modal="true" aria-labelledby="profile-title" aria-describedby="profile-description">
      <header className="profile-dialog__header">
        <div><span className="profile-eyebrow">NEXUS / CAREER TERMINAL 00</span>
          <h2 id="profile-title">{t.profileTitle}</h2></div>
        <button ref={closeRef} type="button" className="profile-dismiss" onClick={onClose} aria-label={t.profileClose}>× <span>{t.profileClose}</span></button>
      </header>
      <div className="profile-dialog__body">
        <aside className="profile-intro">
          <p className="profile-index">HASSEN ORTIZ  /  PROFILE</p>
          <h3>{t.profileHeading}</h3>
          <p id="profile-description">{t.profileDescription}</p>
          <span className="profile-note">{t.profilePdfNote}</span>
          <a className="profile-action profile-action--primary" href={RESUME_PDF} target="_blank" rel="noopener noreferrer">{t.profileView} <span aria-hidden="true">↗</span></a>
          <a className="profile-action" href={RESUME_PDF} download="Hassen_Ortiz_Resume.pdf">{t.profileDownload} <span aria-hidden="true">↓</span></a>
          <a className="profile-action" href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">{t.profileLinkedIn} <span aria-hidden="true">↗</span></a>
          <a className="profile-action profile-action--subtle" href={GITHUB_URL} target="_blank" rel="noopener noreferrer">GitHub <span aria-hidden="true">↗</span></a>
        </aside>
        <div className="profile-preview">
          <div className="profile-preview__top"><span>{t.profilePreview}</span><span>PDF · 01 / 01</span></div>
          <iframe src={RESUME_PDF+'#view=FitH'} title={t.profilePreview} loading="lazy"/>
          <p className="profile-preview__fallback">{t.profileFallback} <a href={RESUME_PDF} target="_blank" rel="noopener noreferrer">{t.profileView}</a></p>
        </div>
      </div>
    </section>
  </div>;
}
