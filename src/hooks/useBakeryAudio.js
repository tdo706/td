import { useEffect, useRef, useState } from "react";

const CHORDS = [
  [261.63, 329.63, 392.0, 493.88],
  [174.61, 220.0, 261.63, 329.63],
  [220.0, 261.63, 329.63, 392.0],
  [196.0, 246.94, 293.66, 329.63]
];

export function useBakeryAudio() {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioCtxRef = useRef(null);
  const timerRef = useRef(null);
  const chordIndexRef = useRef(0);

  const playWarmChord = () => {
    const ctx = audioCtxRef.current;
    if (!ctx) return;

    const now = ctx.currentTime;
    const freqs = CHORDS[chordIndexRef.current % CHORDS.length];
    chordIndexRef.current += 1;

    freqs.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now + idx * 0.08);

      gain.gain.setValueAtTime(0.0001, now + idx * 0.08);
      gain.gain.exponentialRampToValueAtTime(0.5, now + idx * 0.08 + 0.35);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.08 + 2.6);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now + idx * 0.08);
      osc.stop(now + idx * 0.08 + 2.7);
    });
  };

  const toggleAudio = () => {
    if (!isPlaying) {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!audioCtxRef.current) {
        audioCtxRef.current = new AudioContextClass();
      }
      if (audioCtxRef.current.state === "suspended") {
        audioCtxRef.current.resume();
      }
      setIsPlaying(true);
      playWarmChord();
      timerRef.current = setInterval(playWarmChord, 2600);
    } else {
      setIsPlaying(false);
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  };

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  return { isPlaying, toggleAudio };
}
