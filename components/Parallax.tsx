"use client";

import { useEffect } from "react";

/**
 * Parallax runs in CSS on the compositor where scroll timelines exist. This is
 * the fallback for browsers without them: one passive scroll listener that
 * writes each visible scene's progress to --p.
 */
export default function Parallax() {
  useEffect(() => {
    if (CSS.supports("animation-timeline: view()")) return;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
    const scenes = Array.from(document.querySelectorAll<HTMLElement>(".scene"));
    let frame = 0;

    const paint = () => {
      frame = 0;
      const view = window.innerHeight;
      const boxes = scenes.map((scene) => scene.getBoundingClientRect());
      boxes.forEach((box, index) => {
        const scene = scenes[index];
        if (calm.matches) return scene.style.removeProperty("--p");
        if (box.bottom < 0 || box.top > view) return;
        // The hero starts on screen, so it measures how far it has left.
        const progress = scene.classList.contains("hero")
          ? Math.max(0, -box.top / box.height)
          : (view - box.top) / (view + box.height);
        scene.style.setProperty("--p", progress.toFixed(4));
      });
    };
    const request = () => {
      frame ||= requestAnimationFrame(paint);
    };

    paint();
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request);
    calm.addEventListener("change", request);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", request);
      calm.removeEventListener("change", request);
    };
  }, []);

  return null;
}
