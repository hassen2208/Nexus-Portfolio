import { useCallback, useEffect, useRef, useState } from 'react';

// Relative trims compensate for the differences in the three source recordings.
const tracks = {
  systems: ['/audio/systems.mp3', .60], // aespa — Supernova
  data: ['/audio/data.mp3', 1], // KATSEYE — Hootie Frutti
  projects: ['/audio/projects.mp3', .74], // ADÉLA — Nicole Kidman
};

export function useRoomAmbience({entered, roomId, reading}) {
  const [enabled, setEnabled] = useState(true);
  const [volume, setVolume] = useState(.24);
  const [hidden, setHidden] = useState(document.hidden);
  const ref = useRef(null);

  // Prime the audio graph synchronously, before the landing animation.
  // No song is requested until a room is entered.
  const unlock = useCallback(() => {
    if (!ref.current) {
      const audio = new Audio();
      audio.loop = true;
      audio.preload = 'none';
      const Context = window.AudioContext || window.webkitAudioContext;
      const context = Context ? new Context() : null;
      const gain = context?.createGain();
      if (context) {
        gain.gain.value = 0;
        context.createMediaElementSource(audio).connect(gain).connect(context.destination);
      }
      ref.current = {audio, context, gain, current:null};
    }
    const {context} = ref.current;
    if (context?.state === 'suspended') context.resume().catch(() => setEnabled(false));
  }, []);

  useEffect(() => {
    const update = () => setHidden(document.hidden);
    document.addEventListener('visibilitychange', update);
    return () => {
      document.removeEventListener('visibilitychange', update);
      const player = ref.current;
      if (!player) return;
      player.audio.pause();
      player.audio.removeAttribute('src');
      player.audio.load();
      player.context?.close();
      ref.current = null;
    };
  }, []);

  useEffect(() => {
    const player = ref.current;
    if (!player) return;
    const {audio, context, gain} = player;
    let cancelled = false, timer;
    function ramp(value, seconds) {
      if (!gain) { audio.volume = value; return; }
      const now = context.currentTime;
      const param = gain.gain;
      const start = param.value;
      param.cancelScheduledValues(now);
      param.setValueAtTime(start, now);
      param.linearRampToValueAtTime(value, now + seconds);
    }
    const track = tracks[roomId];
    function start() {
      if (!track) { audio.pause(); return; }
      const [src, trim] = track;
      const changed = player.current !== src;
      if (changed) {
        audio.pause();
        ramp(0, 0);
        audio.src = src;
        player.current = src;
      }
      const target = volume * trim * (reading ? .42 : 1);
      if (audio.paused || audio.readyState < 2) {
        audio.play().then(() => {
          if (!cancelled) ramp(target, 1.5);
        }).catch(() => { if (!cancelled) setEnabled(false); });
      } else ramp(target, .25);
    }
    if (!entered || hidden || !enabled || !volume) {
      ramp(0, 0);
      audio.pause();
    } else if (!audio.paused && player.current !== track?.[0]) {
      ramp(0, .35);
      timer = setTimeout(start, 360);
    } else start();
    return () => { cancelled = true; clearTimeout(timer); };
  }, [entered, roomId, reading, enabled, volume, hidden]);

  function toggle() {
    if (!enabled) { unlock(); if (!volume) setVolume(.24); }
    setEnabled(!enabled);
  }
  return {enabled, toggle, unlock, volume, setVolume};
}
