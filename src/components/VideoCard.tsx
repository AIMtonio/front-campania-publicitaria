"use client";

import { useRef, useState } from "react";
import type { CampaignVideo } from "@/data/content";
import { PlayIcon } from "./icons";

export function VideoCard({ video }: { video: CampaignVideo }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  const handlePlay = () => {
    setPlaying(true);
    requestAnimationFrame(() => ref.current?.play());
  };

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-3xl bg-navy-950 shadow-sm ring-1 ring-navy-900/5">
      <div className="relative aspect-[9/16] w-full overflow-hidden bg-navy-900 sm:aspect-[3/4]">
        <video
          ref={ref}
          src={video.src}
          poster={video.poster}
          controls={playing}
          playsInline
          className="absolute inset-0 h-full w-full object-cover"
          onPause={() => setPlaying(false)}
          onEnded={() => setPlaying(false)}
        />
        {!playing && (
          <button
            type="button"
            onClick={handlePlay}
            aria-label={`Reproducir: ${video.title}`}
            className="group absolute inset-0 flex items-center justify-center bg-navy-950/20 transition-colors hover:bg-navy-950/35"
          >
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white/95 shadow-lg transition-transform group-hover:scale-110">
              <PlayIcon className="ml-1 h-7 w-7 text-navy-900" />
            </span>
          </button>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-2 p-6">
        <h3 className="font-display text-lg font-semibold text-white">{video.title}</h3>
        <p className="text-sm leading-relaxed text-white/70">{video.description}</p>
      </div>
    </article>
  );
}
