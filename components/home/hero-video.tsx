"use client";

import { useEffect, useRef, useState } from "react";
import { heroVideo } from "@/lib/content";

type NavigatorWithConnection = Navigator & { connection?: { saveData?: boolean } };

/**
 * Background film for the hero. The poster image underneath is always painted
 * first; the video is requested only after the page has loaded, and never for
 * visitors with reduced motion or data saver turned on.
 */
export function HeroVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  const [files, setFiles] = useState<{ webm: string; mp4: string } | null>(null);
  const [playing, setPlaying] = useState(false);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    if (!heroVideo.ready) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motion.matches || (navigator as NavigatorWithConnection).connection?.saveData) return;

    const start = () =>
      setFiles(window.matchMedia("(max-width: 767px)").matches ? heroVideo.mobile : heroVideo.desktop);
    const onMotionChange = () => motion.matches && ref.current?.pause();

    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    motion.addEventListener("change", onMotionChange);
    return () => {
      window.removeEventListener("load", start);
      motion.removeEventListener("change", onMotionChange);
    };
  }, []);

  // iPhones only autoplay when the muted attribute is really in the page, and React leaves it out.
  useEffect(() => {
    const v = ref.current;
    if (!files || !v) return;
    v.defaultMuted = true;
    v.muted = true;
    if (v.paused) v.play().catch(() => setPlaying(false));
  }, [files]);

  if (!files) return null;

  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    if (v.paused) v.play().catch(() => setPlaying(false));
    else v.pause();
  };

  return (
    <>
      <video
        ref={ref}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        aria-hidden="true"
        tabIndex={-1}
        onPlay={() => setPlaying(true)}
        onPlaying={() => setShown(true)}
        onPause={() => setPlaying(false)}
        className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 max-md:h-[64svh] max-md:object-top tablet:h-[56.25vw] side:max-xl:object-[25%_50%] side:xl:translate-x-[4%] ${shown ? "opacity-100" : "opacity-0"}`}
      >
        <source src={files.webm} type="video/webm" />
        <source src={files.mp4} type="video/mp4" />
      </video>
      <button
        type="button"
        onClick={toggle}
        className="absolute right-5 top-[5.25rem] z-20 flex h-11 w-11 items-center justify-center rounded-xs border border-cream-50/40 bg-walnut-950/70 text-cream-50 hover:bg-walnut-950 sm:right-[max(2rem,calc(50%-41.75rem))] lg:top-24 min-[112rem]:right-[calc(50%-47.5rem)]"
      >
        <svg aria-hidden="true" viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="currentColor">
          {playing ? <path d="M3 2h4v12H3zM9 2h4v12H9z" /> : <path d="M4 2l10 6-10 6z" />}
        </svg>
        <span className="sr-only">{playing ? "Pause video" : "Play video"}</span>
      </button>
    </>
  );
}
