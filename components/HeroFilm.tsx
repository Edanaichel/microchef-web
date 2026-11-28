"use client";

import { useEffect, useRef, useState } from "react";
import type { HeroFilm as Film } from "@/lib/hero";

const PHONE = "(max-width: 760px) and (orientation: portrait)";

/**
 * The poster is plain markup so it paints immediately. The video is only
 * requested for visitors who have not asked for reduced motion.
 */
export default function HeroFilm({ film }: { film: Film }) {
  const video = useRef<HTMLVideoElement>(null);
  const [shown, setShown] = useState(false);
  const [paused, setPaused] = useState(false);
  const [allowed, setAllowed] = useState(false);

  useEffect(() => {
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
    const phone = window.matchMedia(PHONE);
    const load = () => {
      const node = video.current;
      if (!node) return;
      setAllowed(!calm.matches);
      if (calm.matches) {
        node.pause();
        node.removeAttribute("src");
        node.load();
        setShown(false);
        return;
      }
      node.muted = true;
      node.src = phone.matches ? film.mobile.src : film.desktop.src;
      // If autoplay is refused the poster stays, with a button to start.
      node.play().catch(() => setPaused(true));
    };
    load();
    calm.addEventListener("change", load);
    phone.addEventListener("change", load);
    return () => {
      calm.removeEventListener("change", load);
      phone.removeEventListener("change", load);
    };
  }, [film]);

  const toggle = () => {
    const node = video.current;
    if (!node) return;
    if (node.paused) node.play().catch(() => {});
    else node.pause();
  };

  return (
    <>
      <div className="hero__film" aria-hidden>
        <picture>
          <source media={PHONE} srcSet={film.mobile.poster} />
          <img src={film.desktop.poster} alt="" fetchPriority="high" />
        </picture>
        <video
          ref={video}
          muted
          loop
          playsInline
          preload="auto"
          data-playing={shown}
          onPlaying={() => {
            setShown(true);
            setPaused(false);
          }}
          onPause={() => setPaused(true)}
          tabIndex={-1}
        />
      </div>
      {allowed && (
        <button type="button" className="hero__pause" onClick={toggle}>
          {paused ? "Play film" : "Pause film"}
        </button>
      )}
    </>
  );
}
