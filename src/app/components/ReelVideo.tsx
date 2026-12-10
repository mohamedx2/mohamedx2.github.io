"use client";

import { useEffect, useRef, useState } from "react";
import { PlayIcon, VolumeOffIcon, VolumeOnIcon } from "./Icons";

/**
 * Vertical "reel" player. Loads nothing until it scrolls into view, plays only while visible,
 * and does not autoplay when the visitor prefers reduced motion.
 */
export default function ReelVideo({ src, title }: { src: string; title: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [paused, setPaused] = useState(true);
  const [muted, setMuted] = useState(true);
  const [progress, setProgress] = useState(0);
  const userPaused = useRef(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const onTime = () => video.duration && setProgress((video.currentTime / video.duration) * 100);
    const onPlay = () => setPaused(false);
    const onPause = () => setPaused(true);
    video.addEventListener("timeupdate", onTime);
    video.addEventListener("play", onPlay);
    video.addEventListener("pause", onPause);

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (!reduceMotion && !userPaused.current) video.play().catch(() => {});
        } else if (!video.paused) {
          video.pause();
        }
      },
      { threshold: 0.4 },
    );
    observer.observe(video);

    return () => {
      observer.disconnect();
      video.removeEventListener("timeupdate", onTime);
      video.removeEventListener("play", onPlay);
      video.removeEventListener("pause", onPause);
    };
  }, []);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      userPaused.current = false;
      video.play().catch(() => {});
    } else {
      userPaused.current = true;
      video.pause();
    }
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setMuted(video.muted);
  };

  return (
    <figure className="no-print relative mt-2 overflow-hidden border border-primary">
      <video
        ref={videoRef}
        src={src}
        loop
        muted
        playsInline
        preload="none"
        aria-label={title}
        className="aspect-[9/16] max-h-[360px] w-full bg-primary-container object-cover"
      />

      <button
        type="button"
        onClick={togglePlay}
        aria-label={paused ? `Play video: ${title}` : `Pause video: ${title}`}
        className="absolute inset-0 flex items-center justify-center"
      >
        {paused && (
          <span className="flex h-14 w-14 items-center justify-center rounded-full border border-white/30 bg-black/40 text-white backdrop-blur-sm">
            <PlayIcon width={28} height={28} />
          </span>
        )}
      </button>

      <div className="pointer-events-none absolute left-0 right-0 top-0 flex items-center justify-between bg-gradient-to-b from-black/50 to-transparent p-2">
        <span className="flex items-center gap-1 bg-primary/90 px-2 py-0.5 text-on-primary">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-red-500" aria-hidden />
          <span className="font-label-caps text-[8px] tracking-wider">REEL</span>
        </span>
        <button
          type="button"
          onClick={toggleMute}
          aria-label={muted ? "Unmute video" : "Mute video"}
          className="pointer-events-auto flex h-8 w-8 items-center justify-center bg-black/50 text-white transition-colors hover:bg-black/70"
        >
          {muted ? <VolumeOffIcon width={16} height={16} /> : <VolumeOnIcon width={16} height={16} />}
        </button>
      </div>

      <figcaption className="pointer-events-none absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent px-2 pb-2 pt-8">
        <p className="mb-1.5 font-label-caps text-[9px] text-white/80">{title}</p>
        <div className="h-[2px] w-full overflow-hidden bg-white/20" aria-hidden>
          <div className="h-full bg-white transition-[width] duration-200 ease-linear" style={{ width: `${progress}%` }} />
        </div>
      </figcaption>
    </figure>
  );
}
