import { useCallback, useEffect, useRef, useState } from 'react';

/**
 * Calm ambient soundscapes per room. Never auto-start audio: the visitor opts in
 * through a real user gesture, avoiding autoplay restrictions and surprise noise.
 * Playback is faded across areas and quieted during focused reading.
 */
const SOUNDS = {
  hub: '/audio/hub-ambient.mp3',
  systems: '/audio/systems-ambient.mp3',
  data: '/audio/data-ambient.mp3',
  projects: '/audio/projects-ambient.mp3',
};

export function useRoomAmbience({ entered, roomId, reading = false }) {
  const [enabled, setEnabled] = useState(false);
  const audioMap = useRef({});
  const raf = useRef(0);

  const getSounds = useCallback(() => {
    if (typeof Audio === 'undefined') return {};
    for (const [id, src] of Object.entries(SOUNDS)) {
      if (audioMap.current[id]) continue;
      const track = new Audio(src);
      track.loop = true;
      track.preload = 'none';
      track.volume = 0;
      audioMap.current[id] = track;
    }
    return audioMap.current;
  }, []);

  const toggle = useCallback(() => {
    if (!entered) return;
    const next = !enabled;
    if (next) {
      // Start immediately inside the click event. Do NOT defer to an effect.
      const tracks = getSounds();
      const id = roomId || 'hub';
      tracks[id]?.play().catch(() => {
        // User can retry sound after the browser permits playback.
        setEnabled(false);
      });
    }
    setEnabled(next);
  }, [entered, enabled, roomId, getSounds]);

  useEffect(() => {
    if (!entered || !enabled) {
      for (const track of Object.values(audioMap.current)) {
        track.pause();
        track.volume = 0;
      }
      return;
    }
    if (typeof document !== 'undefined' && document.hidden) return;
    const tracks = getSounds();
    const current = roomId || 'hub';
    const baseVolume = reading ? 0.045 : (current === 'hub' ? 0.075 : 0.095);
    const entries = Object.entries(tracks);
    for (const [id, track] of entries) {
      if (id === current && track.paused) track.play().catch(() => {});
    }
    const startVolumes = Object.fromEntries(entries.map(([id, t]) => [id, t.volume]));
    const begun = performance.now();
    const step = (now) => {
      const t = Math.min(1, (now - begun) / 800);
      const ease = t * t * (3 - 2 * t);
      for (const [id, audio] of entries) {
        const target = id === current ? baseVolume : 0;
        audio.volume = Math.min(0.12, Math.max(0, startVolumes[id] + (target - startVolumes[id]) * ease));
        if (t === 1 && id !== current && !audio.paused) audio.pause();
      }
      if (t < 1) raf.current = requestAnimationFrame(step);
    };
    cancelAnimationFrame(raf.current);
    raf.current = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf.current);
  }, [entered, enabled, roomId, reading, getSounds]);

  useEffect(() => {
    const onVisibility = () => {
      if (document.hidden) Object.values(audioMap.current).forEach(t => t.pause());
      else if (entered && enabled) audioMap.current[roomId || 'hub']?.play().catch(() => {});
    };
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, [entered, enabled, roomId]);

  useEffect(() => () => {
    cancelAnimationFrame(raf.current);
    for (const track of Object.values(audioMap.current)) {
      track.pause();
      track.src = '';
    }
    audioMap.current = {};
  }, []);

  return { enabled, toggle };
}
