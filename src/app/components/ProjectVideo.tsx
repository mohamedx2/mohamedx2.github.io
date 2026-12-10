"use client";

import Image from "next/image";
import { useState } from "react";
import type { ProjectVideo as ProjectVideoData } from "../../constants/portfolio";
import { PlayIcon } from "./Icons";

/**
 * Click-to-play demo. Until the visitor presses play, only the poster image is loaded:
 * no <video> element exists, so not a single byte of the clip is downloaded.
 */
export default function ProjectVideo({ video, title }: { video: ProjectVideoData; title: string }) {
  const [playing, setPlaying] = useState(false);

  if (playing) {
    return (
      <video
        src={video.src}
        poster={video.poster.src}
        controls
        autoPlay
        playsInline
        preload="auto"
        aria-label={`${title} demo video`}
        className="aspect-video w-full border border-primary bg-black"
      />
    );
  }

  return (
    <button
      type="button"
      onClick={() => setPlaying(true)}
      aria-label={`Play ${title} demo video (${video.duration})`}
      className="group/video relative block aspect-video w-full overflow-hidden border border-primary bg-black text-left"
    >
      <Image
        src={video.poster.src}
        alt=""
        width={video.poster.width}
        height={video.poster.height}
        sizes="(min-width: 1024px) 390px, (min-width: 768px) 50vw, 100vw"
        className="press-photo h-full w-full object-cover"
      />
      <span className="absolute inset-0 flex items-center justify-center bg-black/25 transition-colors group-hover/video:bg-black/10">
        <span className="flex h-14 w-14 items-center justify-center rounded-full border border-white/40 bg-black/60 text-white backdrop-blur-sm transition-transform group-hover/video:scale-110">
          <PlayIcon width={26} height={26} className="ml-1" />
        </span>
      </span>
      <span className="absolute left-2 top-2 flex items-center gap-1 bg-primary/90 px-2 py-0.5 font-label-caps text-[9px] tracking-wider text-on-primary">
        <span className="h-1.5 w-1.5 rounded-full bg-red-500" aria-hidden />
        DEMO VIDEO
      </span>
      <span className="absolute bottom-2 right-2 bg-black/75 px-1.5 py-0.5 font-mono text-[10px] text-white">{video.duration}</span>
    </button>
  );
}
