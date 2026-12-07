"use client";

import { useEffect, useRef, useState } from "react";
import { AudioLines, AudioOff } from "lucide-react";

export function SoundReactive() {
  const [enabled, setEnabled] = useState(false);
  const [level, setLevel] = useState(0);
  const [unavailable, setUnavailable] = useState(false);
  const frame = useRef<number | null>(null);
  const stream = useRef<MediaStream | null>(null);
  const context = useRef<AudioContext | null>(null);

  useEffect(() => () => {
    if (frame.current !== null) cancelAnimationFrame(frame.current);
    stream.current?.getTracks().forEach((track) => track.stop());
    void context.current?.close();
  }, []);

  async function toggle() {
    if (enabled) {
      if (frame.current !== null) cancelAnimationFrame(frame.current);
      stream.current?.getTracks().forEach((track) => track.stop());
      stream.current = null;
      await context.current?.close();
      context.current = null;
      setEnabled(false); setLevel(0); return;
    }
    try {
      if (!navigator.mediaDevices?.getUserMedia) throw new Error("Microphone unavailable");
      const media = await navigator.mediaDevices.getUserMedia({ audio: true });
      stream.current = media;
      const audio = new AudioContext();
      context.current = audio;
      const analyser = audio.createAnalyser();
      analyser.fftSize = 256;
      audio.createMediaStreamSource(media).connect(analyser);
      const values = new Uint8Array(analyser.frequencyBinCount);
      setEnabled(true); setUnavailable(false);
      const tick = () => {
        analyser.getByteFrequencyData(values);
        const average = values.reduce((sum, value) => sum + value, 0) / values.length / 255;
        setLevel(average);
        frame.current = requestAnimationFrame(tick);
      };
      tick();
    } catch {
      setUnavailable(true);
      stream.current?.getTracks().forEach((track) => track.stop());
      setEnabled(false);
    }
  }

  return (
    <div className="sound-lab">
      <div className="sound-lab-copy"><span className="eyebrow">OPTIONAL INTERACTION / 008</span><h3>Let sound shape the signal.</h3><p>Enable your microphone to see the visualizer respond to nearby audio. Audio is processed locally in this tab and is not uploaded.</p></div>
      <div className={`sound-visualizer ${enabled ? "is-active" : ""}`} aria-label={enabled ? "Microphone audio level visualizer" : "Visualizer inactive"}>
        {Array.from({ length: 24 }, (_, index) => <span key={index} style={{ transform: `scaleY(${enabled ? Math.max(.08, level * (1 + Math.sin(index * .72) * .7) * 8) : .08})` }} />)}
      </div>
      <button className="sound-toggle" type="button" onClick={() => void toggle()}>{enabled ? <AudioOff size={16} /> : <AudioLines size={16} />}{enabled ? "Disable microphone" : "Enable sound interaction"}</button>
      {unavailable && <p className="sound-error" role="status">Microphone permission was unavailable or denied. The rest of the portfolio works normally.</p>}
    </div>
  );
}
