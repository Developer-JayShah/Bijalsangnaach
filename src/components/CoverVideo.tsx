"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { Play } from "lucide-react";

type Props = {
  src: string;
  cover: string;
  coverAlt: string;
};

/**
 * Video with a custom cover photo. The cover shows the full photo (never
 * cropped) with a blurred copy of itself filling the sides. The video plays
 * in full inside the same box on plain dark sides. Clicking play hides the
 * cover and starts it.
 */
export default function CoverVideo({ src, cover, coverAlt }: Props) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  function start() {
    // play() must run directly in the click for Safari to allow sound.
    videoRef.current?.play();
    setPlaying(true);
  }

  const blurred = (
    <Image
      src={cover}
      alt=""
      aria-hidden
      fill
      sizes="(min-width: 1024px) 700px, 100vw"
      className="scale-110 object-cover opacity-60 blur-2xl"
    />
  );

  return (
    <div className="relative aspect-[4/5] max-h-[80vh] w-full overflow-hidden bg-black">
      {/* Plain dark sides while the video plays; the blur is only on the cover */}
      <video
        ref={videoRef}
        className="absolute inset-0 h-full w-full object-contain"
        controls={playing}
        playsInline
        preload="metadata"
      >
        <source src={src} type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {!playing && (
        <button
          type="button"
          onClick={start}
          aria-label="Play video"
          className="group absolute inset-0 h-full w-full overflow-hidden bg-black"
        >
          {blurred}
          <Image
            src={cover}
            alt={coverAlt}
            fill
            priority
            sizes="(min-width: 1024px) 700px, 100vw"
            className="object-contain"
          />
          <span className="absolute left-1/2 top-1/2 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-black/45 ring-1 ring-white/40 backdrop-blur-sm transition group-hover:scale-105 group-hover:bg-amber-300/90">
            <Play className="ml-1 h-9 w-9 fill-white text-white group-hover:fill-neutral-900 group-hover:text-neutral-900" />
          </span>
        </button>
      )}
    </div>
  );
}
