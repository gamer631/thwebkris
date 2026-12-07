"use client";

import { useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";

export function BackgroundVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);

  async function toggleSound() {
    const video = videoRef.current;
    if (!video) return;

    const nextMuted = !muted;
    video.muted = nextMuted;
    setMuted(nextMuted);

    if (!nextMuted) {
      try {
        await video.play();
      } catch {
        // The visitor can tap again if the browser blocks playback.
        video.muted = true;
        setMuted(true);
      }
    }
  }

  return (
    <>
      <div className="cinematic-background" aria-hidden="true">
        <video
          ref={videoRef}
          className="cinematic-background-video"
          src="/media/luffy-dance-loop.mp4"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          disablePictureInPicture
        />
        <div className="cinematic-background-overlay" />
      </div>
      <button
        className="background-sound-toggle"
        type="button"
        onClick={toggleSound}
        aria-label={muted ? "Enable background sound" : "Mute background sound"}
        aria-pressed={!muted}
      >
        {muted ? <VolumeX size={16} /> : <Volume2 size={16} />}
        <span>{muted ? "SOUND OFF" : "SOUND ON"}</span>
      </button>
    </>
  );
}
