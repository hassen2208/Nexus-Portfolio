import { useEffect, useRef } from 'react';

/**
 * Analogue joystick that writes directly to a shared movement ref.
 * Avoids forcing the entire React/Three scene to rerender on every touchmove.
 */
export default function TouchJoystick({ movementRef, label = 'Virtual joystick' }) {
  const surface = useRef(null);
  const thumb = useRef(null);
  const activePointer = useRef(null);
  const radius = 34;

  const reset = () => {
    activePointer.current = null;
    movementRef.current.x = 0;
    movementRef.current.z = 0;
    if (thumb.current) thumb.current.style.transform = 'translate3d(0, 0, 0)';
  };
  const move = (e) => {
    const rect = surface.current?.getBoundingClientRect();
    if (!rect) return;
    let dx = (e.clientX - (rect.left + rect.width / 2)) / radius;
    let dy = (e.clientY - (rect.top + rect.height / 2)) / radius;
    const len = Math.hypot(dx, dy) || 1;
    if (len > 1) { dx /= len; dy /= len; }
    movementRef.current.x = dx;
    movementRef.current.z = dy;
    if (thumb.current) thumb.current.style.transform = `translate3d(${dx * 25}px, ${dy * 25}px, 0)`;
  };
  useEffect(() => () => {
    movementRef.current.x = 0;
    movementRef.current.z = 0;
  }, [movementRef]);

  return <div className="touch-joystick" aria-label={label}>
    <div ref={surface} className="touch-joystick__base" role="group" aria-label={label}
      onPointerDown={e => { e.preventDefault(); activePointer.current = e.pointerId; e.currentTarget.setPointerCapture(e.pointerId); move(e); }}
      onPointerMove={e => { if (activePointer.current === e.pointerId) { e.preventDefault(); move(e); } }}
      onPointerUp={e => { if (activePointer.current === e.pointerId) reset(); }}
      onPointerCancel={reset} onLostPointerCapture={reset}>
      <div ref={thumb} className="touch-joystick__thumb" />
      <span className="touch-joystick__label">MOVE</span>
    </div>
  </div>;
}
