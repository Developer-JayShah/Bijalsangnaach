"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

type Props = {
  name?: string;
  subtitle?: string;
  ctaHref?: string;
  ctaLabel?: string;
  /** Sharp 9:16 video, always shown whole (never cropped). */
  videoSrc: string;
  poster: string;
  /** Tiny low-res copy of the same video, used only as the blurred full-screen backdrop. */
  backdropSrc: string;
};

/**
 * Cover-page hero: a blurred, moving copy of the video fills the whole screen,
 * and the sharp video plays on top inside a 9:16 box with `object-contain`, so the
 * dancer's head, hands and feet are never cut. Text never sits on top of the sharp video.
 */
export default function HeroCover({
  name = "Bijalsangkathak",
  subtitle = "National Award-Winning International Kathak Performer & Academy",
  ctaHref = "/about",
  ctaLabel = "Know More",
  videoSrc,
  poster,
  backdropSrc,
}: Props) {
  const [motionOk, setMotionOk] = React.useState(false);
  const mainRef = React.useRef<HTMLVideoElement>(null);
  const backRef = React.useRef<HTMLVideoElement>(null);

  React.useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setMotionOk(!reduced.matches);
    update();
    reduced.addEventListener("change", update);
    return () => reduced.removeEventListener("change", update);
  }, []);

  // Autoplay (iOS needs `muted` set as a property) and keep the backdrop in step
  // with the main video so the blurred colours match the clip on screen.
  React.useEffect(() => {
    const main = mainRef.current;
    const back = backRef.current;
    if (!motionOk || !main) return;
    const vids = back ? [main, back] : [main];
    vids.forEach((v) => {
      v.muted = true;
      v.play().catch(() => {});
    });
    const tryPlay = (e: Event) => (e.currentTarget as HTMLVideoElement).play().catch(() => {});
    vids.forEach((v) => v.addEventListener("loadeddata", tryPlay));
    const sync = () => {
      if (back && Math.abs(back.currentTime - main.currentTime) > 0.25) {
        back.currentTime = main.currentTime;
      }
    };
    main.addEventListener("timeupdate", sync);
    return () => {
      vids.forEach((v) => v.removeEventListener("loadeddata", tryPlay));
      main.removeEventListener("timeupdate", sync);
    };
  }, [motionOk]);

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
        className="inline-block rounded-full border border-white/25 bg-white/10 px-7 py-2.5 font-semibold text-white backdrop-blur transition hover:bg-white/15 lg:px-8 lg:py-3"
      >
        {ctaLabel}
      </Link>
    </>
  );

  return (
    <section className="relative h-[100svh] min-h-[600px] w-full overflow-hidden bg-black">
      {/* ── Full-screen blurred video backdrop ── */}
      <div className="absolute inset-0" aria-hidden="true">
        <Image
          src={poster}
          alt=""
          fill
          sizes="100vw"
          className="scale-125 object-cover blur-xl saturate-150"
        />
        {motionOk && (
          <video
            ref={backRef}
            className="absolute inset-0 h-full w-full scale-125 object-cover blur-xl saturate-150"
            src={backdropSrc}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
          />
        )}
        <div className="absolute inset-0 bg-black/25" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/70" />
        {/* extra shade behind the text column on large screens */}
        <div className="absolute inset-0 hidden bg-gradient-to-r from-black/70 via-black/20 to-transparent lg:block" />
      </div>

      {/* ── Content ── */}
      <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col px-4 pb-4 pt-[76px] lg:flex-row lg:items-center lg:gap-12 lg:px-10 lg:pb-8 lg:pt-[88px]">
        {/* Text: above the video on phones, on the left on large screens */}
        <motion.div
          className="text-center lg:flex-1 lg:text-left"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
        >
          <p className="hidden text-xs uppercase tracking-[0.35em] text-amber-200/90 lg:block">
            Kathak · Jaipur Gharana
          </p>
          <h1 className="font-serif text-3xl tracking-wide text-white drop-shadow-[0_4px_16px_rgba(0,0,0,0.9)] sm:text-5xl lg:mt-4 lg:text-6xl xl:text-7xl">
            {name}
          </h1>
          <p className="mx-auto mt-2 max-w-md text-xs text-white/85 drop-shadow sm:text-sm lg:mx-0 lg:mt-5 lg:text-lg">
            {subtitle}
          </p>
          <div className="mt-8 hidden items-center gap-3 lg:flex">{buttons}</div>
        </motion.div>

        {/* Sharp video — whole frame always visible */}
        <motion.div
          className="mt-3 flex min-h-0 flex-1 justify-center lg:mt-0 lg:h-full lg:flex-none"
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.15 }}
        >
          <div className="relative aspect-[9/16] h-full max-w-full overflow-hidden rounded-lg shadow-2xl shadow-black/70 ring-1 ring-white/15">
            <Image
              src={poster}
              alt="Bijal performing Kathak"
              fill
              priority
              sizes="(min-width: 1024px) 40vw, 90vw"
              className="object-contain"
            />
            {motionOk && (
              <video
                ref={mainRef}
                className="absolute inset-0 h-full w-full object-contain"
                src={videoSrc}
                poster={poster}
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                aria-hidden="true"
              />
            )}
          </div>
        </motion.div>

        {/* Buttons below the video on phones */}
        <div className="mt-4 flex items-center justify-center gap-3 text-sm lg:hidden">{buttons}</div>
      </div>
    </section>
  );
}
