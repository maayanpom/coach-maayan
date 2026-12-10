"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";

import { heroMedia } from "@/config/site";

/**
 * Decorative background video. It only plays when the visitor hasn't asked for
 * reduced motion or data saving; otherwise the poster frame is shown. A visible
 * pause/play control satisfies WCAG 2.2.2 (moving content longer than 5s).
 */
export function HeroVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [allowed, setAllowed] = useState(false);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (reducedMotion || saveData) return;
    const video = videoRef.current;
    if (!video) return;
    video.preload = "auto";
    video
      .play()
      .then(() => {
        setAllowed(true);
        setPlaying(true);
      })
      .catch(() => setAllowed(false));
  }, []);

  function toggle() {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      void video.play();
      setPlaying(true);
    } else {
      video.pause();
      setPlaying(false);
    }
  }

  return (
    <>
      <video
        ref={videoRef}
        aria-hidden="true"
        muted
        loop
        playsInline
        preload="none"
        poster={heroMedia.poster}
        className="absolute inset-0 size-full object-cover"
      >
        <source src={heroMedia.videoWebm} type="video/webm" />
        <source src={heroMedia.videoMp4} type="video/mp4" />
      </video>
      {allowed && (
        <button
          type="button"
          onClick={toggle}
          className="absolute bottom-5 end-5 z-20 grid size-11 place-items-center rounded-full border border-white/40 bg-forest-deep/50 text-cream transition-colors hover:bg-forest-deep/80"
        >
          {playing ? <Pause aria-hidden="true" className="size-4" /> : <Play aria-hidden="true" className="size-4" />}
          <span className="sr-only">{playing ? "עצירת הווידאו ברקע" : "הפעלת הווידאו ברקע"}</span>
        </button>
      )}
    </>
  );
}
