"use client";

import { useEffect, useRef, useState } from "react";

export default function HeroVideo() {
  const [motionAllowed, setMotionAllowed] = useState(false);
  const [playbackFailed, setPlaybackFailed] = useState(false);
  const [isPaused, setIsPaused] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const preference = window.matchMedia(
      "(prefers-reduced-motion: no-preference)",
    );
    const updateMotionPreference = () => {
      setMotionAllowed(preference.matches);
    };

    updateMotionPreference();
    preference.addEventListener("change", updateMotionPreference);
    return () =>
      preference.removeEventListener("change", updateMotionPreference);
  }, []);

  if (!motionAllowed || playbackFailed) {
    return null;
  }

  const togglePlayback = () => {
    const video = videoRef.current;
    if (!video) {
      return;
    }

    if (video.paused) {
      void video.play().then(
        () => setIsPaused(false),
        () => setPlaybackFailed(true),
      );
      return;
    }

    video.pause();
    setIsPaused(true);
  };

  return (
    <>
      <video
        ref={videoRef}
        className="hero-background"
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        poster="/hero-city-to-clinic-poster.jpg"
        aria-hidden="true"
        tabIndex={-1}
        onPlay={() => setIsPaused(false)}
        onPause={() => setIsPaused(true)}
        onError={() => setPlaybackFailed(true)}
      >
        <source src="/Diboruwa_City_to_Clinic_24s.mp4" type="video/mp4" />
      </video>
      <button
        className="hero-motion-control"
        type="button"
        aria-label={isPaused ? "Play hero video" : "Pause hero video"}
        aria-pressed={isPaused}
        onClick={togglePlayback}
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          width="16"
          height="16"
          fill="currentColor"
        >
          {isPaused ? (
            <path d="M8 5v14l11-7z" />
          ) : (
            <path d="M7 5h4v14H7zm6 0h4v14h-4z" />
          )}
        </svg>
      </button>
    </>
  );
}
