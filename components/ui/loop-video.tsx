"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { cx } from "./primitives";

type NavigatorWithConnection = Navigator & { connection?: { saveData?: boolean } };

/**
 * Short silent film that loops inside the page. The poster is always there; the
 * video is requested only when it is about to be seen, plays only while it is on
 * screen, and starts by itself unless reduced motion or data saver is on.
 */
export function LoopVideo({
  webm,
  mp4,
  poster,
  sizes,
  label,
  className,
}: {
  webm: string;
  mp4: string;
  poster: string;
  sizes: string;
  /** What the film shows, for screen readers. */
  label: string;
  className?: string;
}) {
  const box = useRef<HTMLDivElement>(null);
  const ref = useRef<HTMLVideoElement>(null);
  /** What the visitor wants: starts by itself, then follows the button. */
  const wanted = useRef(false);
  const [load, setLoad] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [shown, setShown] = useState(false);

  const play = () => {
    const v = ref.current;
    if (!v) return;
    // iPhones only autoplay when the muted attribute is really in the page, and React leaves it out.
    v.defaultMuted = true;
    v.muted = true;
    v.play().catch(() => setPlaying(false));
  };

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    wanted.current = !motion.matches && !(navigator as NavigatorWithConnection).connection?.saveData;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) ref.current?.pause();
        else if (wanted.current) {
          setLoad(true);
          play();
        }
      },
      { rootMargin: "120px 0px" },
    );
    const onMotionChange = () => {
      if (!motion.matches) return;
      wanted.current = false;
      ref.current?.pause();
    };
    observer.observe(el);
    motion.addEventListener("change", onMotionChange);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", onMotionChange);
    };
  }, []);

  // The video element exists only after `load` is set, so its first play happens here.
  useEffect(() => {
    if (load) play();
  }, [load]);

  const toggle = () => {
    wanted.current = !playing;
    if (playing) ref.current?.pause();
    else if (load) play();
    else setLoad(true);
  };

  return (
    <div ref={box} className={cx("relative overflow-hidden bg-walnut-950", className)}>
      <Image src={poster} alt={label} fill sizes={sizes} className="object-cover" />
      {load && (
        <video
          ref={ref}
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden="true"
          tabIndex={-1}
          onPlay={() => setPlaying(true)}
          onPlaying={() => setShown(true)}
          onPause={() => setPlaying(false)}
          className={cx(
            "absolute inset-0 h-full w-full object-cover transition-opacity duration-700",
            shown ? "opacity-100" : "opacity-0",
          )}
        >
          <source src={webm} type="video/webm" />
          <source src={mp4} type="video/mp4" />
        </video>
      )}
      <button
        type="button"
        onClick={toggle}
        className="absolute bottom-3 right-3 flex h-11 w-11 items-center justify-center rounded-xs border border-cream-50/40 bg-walnut-950/70 text-cream-50 hover:bg-walnut-950"
      >
        <svg aria-hidden="true" viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="currentColor">
          {playing ? <path d="M3 2h4v12H3zM9 2h4v12H9z" /> : <path d="M4 2l10 6-10 6z" />}
        </svg>
        <span className="sr-only">{playing ? "Pause video" : "Play video"}</span>
      </button>
    </div>
  );
}
