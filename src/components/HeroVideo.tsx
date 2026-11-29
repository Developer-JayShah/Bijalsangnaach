"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

export type HeroClip = { src: string; poster: string };

type Props = {
  name?: string;
  subtitle?: string;
  ctaHref?: string;
  ctaLabel?: string;
  /** Up to 3 clips, shown side by side on large screens. */
  desktopClips: HeroClip[];
  /** One clip shown on phones / tablets. */
  mobileClip: HeroClip;
};

type Mode = "mobile" | "desktop" | "still";

/**
 * Full-screen video hero.
 *
 * Every clip is a 9:16 video shown inside a 9:16 box with `object-contain`,
 * so the dancer is never cropped — head, hands and feet always stay visible.
 * Text sits above (and on phones, buttons below) the videos, never on top of them.
 */
export default function HeroVideo({
  name = "Bijalsangnaach",
  subtitle = "National Award-Winning International Kathak Performer & Academy",
  ctaHref = "/about",
  ctaLabel = "Know More",
  desktopClips,
  mobileClip,
}: Props) {
  // Decide on the client which videos to load, so phones never download the
  // desktop clips (and vice versa). Until then, the still posters show.
  const [mode, setMode] = React.useState<Mode | null>(null);

  React.useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () =>
      setMode(reduced.matches ? "still" : desktop.matches ? "desktop" : "mobile");
    update();
    desktop.addEventListener("change", update);
    reduced.addEventListener("change", update);
    return () => {
      desktop.removeEventListener("change", update);
      reduced.removeEventListener("change", update);
    };
  }, []);

  const buttons = (
    <>
      <Link
        href="/register"
        className="inline-block rounded-full bg-amber-300 px-7 py-2.5 font-semibold text-black transition hover:bg-amber-200 lg:px-8 lg:py-3"
      >
        Register
      </Link>
      <Link
        href={ctaHref}
        className="inline-block rounded-full border border-white/25 bg-white/10 px-7 py-2.5 font-semibold text-white transition hover:bg-white/15 lg:px-8 lg:py-3"
      >
        {ctaLabel}
      </Link>
    </>
  );

  return (
    <section className="relative flex h-[100svh] min-h-[600px] w-full flex-col overflow-hidden bg-black pt-[72px]">
      {/* Soft blurred backdrop so the space around the videos isn't flat black */}
      <Image
        src={mobileClip.poster}
        alt=""
        aria-hidden="true"
        fill
        sizes="100vw"
        className="scale-110 object-cover opacity-35 blur-2xl"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-black/80" />

      {/* Title — always above the videos */}
      <motion.div
        className="relative z-10 px-4 pb-3 pt-3 text-center lg:pb-5 lg:pt-4"
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h1 className="font-serif text-3xl tracking-wide text-white drop-shadow-[0_4px_14px_rgba(0,0,0,0.9)] sm:text-5xl lg:text-6xl">
          {name}
        </h1>
        <p className="mx-auto mt-2 max-w-xl text-xs text-white/85 sm:text-sm md:text-base">
          {subtitle}
        </p>
        <div className="mt-5 hidden items-center justify-center gap-3 lg:flex">{buttons}</div>
      </motion.div>

      {/* Videos */}
      <motion.div
        className="relative z-10 flex min-h-0 flex-1 justify-center px-4 pb-3 lg:px-6 lg:pb-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.2 }}
      >
        {/* Phones / tablets: one clip */}
        <div className="flex h-full w-full min-w-0 justify-center lg:hidden">
          <Clip clip={mobileClip} play={mode === "mobile"} priority sizes="90vw" />
        </div>

        {/* Large screens: three clips side by side */}
        <div className="hidden h-full w-full min-w-0 justify-center gap-3 lg:flex xl:gap-4">
          {desktopClips.slice(0, 3).map((clip, i) => (
            <Clip
              key={clip.src}
              clip={clip}
              play={mode === "desktop"}
              priority={i === 0}
              sizes="34vw"
              startAt={i * 1.15}
            />
          ))}
        </div>
      </motion.div>

      {/* Phones: buttons below the video */}
      <div className="relative z-10 flex items-center justify-center gap-3 px-4 pb-5 text-sm lg:hidden">
        {buttons}
      </div>
    </section>
  );
}

function Clip({
  clip,
  play,
  priority,
  sizes,
  startAt = 0,
}: {
  clip: HeroClip;
  play: boolean;
  priority?: boolean;
  sizes: string;
  /** Seconds into the clip to start from, so side-by-side panels don't all change clip at once. */
  startAt?: number;
}) {
  const videoRef = React.useRef<HTMLVideoElement>(null);

  // iOS Safari needs the muted property set before it will autoplay.
  React.useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = true;
    const tryPlay = () => video.play().catch(() => {});
    const seek = () => {
      if (startAt > 0 && video.currentTime < startAt) video.currentTime = startAt;
    };
    if (video.readyState >= 1) seek();
    tryPlay();
    video.addEventListener("loadedmetadata", seek);
    video.addEventListener("loadeddata", tryPlay);
    return () => {
      video.removeEventListener("loadedmetadata", seek);
      video.removeEventListener("loadeddata", tryPlay);
    };
  }, [play, startAt]);

  return (
    <div className="relative aspect-[9/16] h-full min-w-0 max-w-full overflow-hidden rounded-md bg-black shadow-2xl shadow-black/60 ring-1 ring-white/10">
      <Image
        src={clip.poster}
        alt="Bijal performing Kathak"
        fill
        sizes={sizes}
        priority={priority}
        className="object-contain"
      />
      {play && (
        <video
          ref={videoRef}
          className="absolute inset-0 h-full w-full object-contain"
          src={clip.src}
          poster={clip.poster}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden="true"
        />
      )}
    </div>
  );
}
