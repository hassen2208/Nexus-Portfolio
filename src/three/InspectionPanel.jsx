import { Html } from '@react-three/drei';
import { INSPECTION_ANCHORS, PORTFOLIO, COPY, ROOM_TITLES } from '../content/experience-copy.js';
import { projectView } from '../content/project-showcases.js';
/** HTML is anchored at the PHYSICAL center of the imported room model.
 * The camera moves into an eye-level first-person inspection viewpoint;
 * HTML remains crisp, keyboard accessible and independent of pixel density.
 */
export default function InspectionPanel({ room, slide, onSlide, onClose, lang }) {
  if (!room || !INSPECTION_ANCHORS[room]) return null;
  const copy=COPY[lang];
  const slides=PORTFOLIO[lang][room];
  const index=Math.max(0,slides.findIndex(s=>s.id===slide));
  const info=slides[index];
  const anchor=room==='projects' ? projectView(info.id) : INSPECTION_ANCHORS[room];
  const move=dir=>onSlide(slides[(index+dir+slides.length)%slides.length].id);
  return <Html position={anchor.position} center zIndexRange={[20,11]}
      className={`nexus-inspection-anchor nexus-inspection-anchor--${room}`} style={{'--inspect-color':anchor.accent}}>
    <section className="nexus-inspection" style={{'--inspect-color':anchor.accent}}
      onPointerDown={event=>event.stopPropagation()} onClick={event=>event.stopPropagation()}
      aria-label={`${ROOM_TITLES[lang][room]} skills and portfolio`}>
      <div className="inspect-holo-chrome" aria-hidden="true"><span/><span/><span/><span/></div>
      <div className="inspect-top"><span className="inspect-overline">NEXUS / 0{room==='systems'?1:room==='data'?2:3}</span>
        <button className="inspect-close" onClick={onClose} type="button" aria-label={copy.close}>{copy.close} <span>×</span></button>
      </div>
      <div className="inspect-heading"><span className="inspect-kicker">{copy.firstPerson}</span>
        <h2>{ROOM_TITLES[lang][room]}</h2><p>{room==='systems'?'SYSTEMS / ARCHITECTURE':room==='data'?'DATA / ANALYTICS':'PROJECTS / OPERATIONS'}</p>
      </div>
      <div className="inspect-tracks" role="tablist" aria-label={copy.select}>
        {slides.map((item,i)=><button type="button" role="tab" aria-selected={i===index}
          key={item.id} onClick={()=>onSlide(item.id)} className={i===index?'is-active':''}>
          <span>0{i+1}</span><span>{item.title}</span>
        </button>)}
      </div>
      <div className="inspect-body" key={`${lang}-${room}-${info.id}`} aria-live="polite">
        <span className="inspect-slide-category">{info.eyebrow}</span>
        <h3>{info.title}</h3><p className="inspect-detail">{info.body}</p>
        <div className="inspect-proof"><span>{copy.evidence}</span><p>{info.evidence}</p></div>
        <div className="inspect-tags">{info.tags.map(tag=><span key={tag}>{tag}</span>)}</div>
      </div>
      <div className="inspect-circuit" aria-hidden="true"><i/><i/><i/><span>◈</span></div>
      <footer className="inspect-bottom"><span className="inspect-count">{String(index+1).padStart(2,'0')} <i>/</i> {String(slides.length).padStart(2,'0')}</span>
        <div className="inspect-actions"><button type="button" onClick={()=>move(-1)} aria-label={copy.previous}>← {copy.previous}</button><button type="button" onClick={()=>move(1)} aria-label={copy.next}>{copy.next} →</button></div>
      </footer>
    </section>
  </Html>;
}
