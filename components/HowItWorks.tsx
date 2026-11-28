"use client";

import { useEffect, useRef, useState } from "react";

const steps = [
  {
    id: "1-photo",
    title: "Snap your ingredients",
    body: "Take a photo of what you have, or choose one you already took.",
    shows: "The app reading a photo of a cutting board with vegetables and eggs.",
  },
  {
    id: "2-check",
    title: "Check the list",
    body: "Fix anything it got wrong, add what it missed, or name a cuisine.",
    shows: "A list of detected ingredients that can be edited or removed.",
  },
  {
    id: "3-goal",
    title: "Say what you want",
    body: "Pick cut, maintain or bulk, how much time you have, and how hard it should be.",
    shows: "Choosing the meal type, goal, maximum time and difficulty.",
  },
  {
    id: "4-recipes",
    title: "Choose a recipe",
    body: "You get three. Open one to see its steps and estimated calories and macros.",
    shows: "Three suggested recipes, then one opened with its photo and nutrition estimates.",
  },
  {
    id: "5-diary",
    title: "Add it to your diary",
    body: "One tap logs the meal, and your day’s totals update.",
    shows: "A recipe added to lunch, then the calorie ring in the food diary.",
  },
];

export default function HowItWorks() {
  const [active, setActive] = useState(0);
  const [wanted, setWanted] = useState(true);
  const [visible, setVisible] = useState(false);
  const [calm, setCalm] = useState(false);
  const [approached, setApproached] = useState(false);
  const stage = useRef<HTMLDivElement>(null);
  const videos = useRef<(HTMLVideoElement | null)[]>([]);
  const root = useRef<HTMLDivElement>(null);
  const playing = wanted && visible;

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => {
      setCalm(query.matches);
      // With reduced motion nothing plays until the visitor presses play.
      setWanted(!query.matches);
    };
    apply();
    query.addEventListener("change", apply);
    const watcher = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { threshold: 0.35 },
    );
    // Stills are fetched only once the demo is nearly on screen.
    const nearby = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && setApproached(true),
      { rootMargin: "800px 0px" },
    );
    if (stage.current) {
      watcher.observe(stage.current);
      nearby.observe(stage.current);
    }
    return () => {
      query.removeEventListener("change", apply);
      watcher.disconnect();
      nearby.disconnect();
    };
  }, []);

  // Each clip starts from the top when its step is chosen.
  useEffect(() => {
    videos.current.forEach((video, index) => {
      if (!video) return;
      if (index === active) video.currentTime = 0;
      else video.pause();
    });
    root.current?.style.setProperty("--progress", "0");
  }, [active]);

  useEffect(() => {
    const video = videos.current[active];
    if (!video) return;
    if (!playing) {
      video.pause();
      return;
    }
    video.muted = true;
    video.play().catch((error: DOMException) => {
      // Autoplay can be refused, for example in iOS Low Power Mode.
      if (error.name === "NotAllowedError") setWanted(false);
    });
    let frame = 0;
    const tick = () => {
      if (video.duration) {
        root.current?.style.setProperty("--progress", String(video.currentTime / video.duration));
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [active, playing]);

  return (
    <div className="how__demo" ref={root}>
      <div className="how__stage" ref={stage}>
        <div className="phone phone--demo">
          {steps.map((step, index) => {
            const near = visible && (index === active || index === (active + 1) % steps.length);
            return (
              <video
                key={step.id}
                ref={(node) => {
                  videos.current[index] = node;
                }}
                src={`/demo/${step.id}.mp4`}
                poster={approached ? `/demo/${step.id}${calm ? "" : "-start"}.webp` : undefined}
                preload={near ? "auto" : "none"}
                muted
                playsInline
                width={600}
                height={1314}
                data-on={index === active}
                aria-hidden={index !== active}
                aria-label={step.shows}
                onEnded={() => setActive((index + 1) % steps.length)}
              />
            );
          })}
        </div>
        <button type="button" className="how__toggle" onClick={() => setWanted(!wanted)}>
          {wanted ? "Pause demo" : "Play demo"}
        </button>
      </div>

      <ol className="how__steps">
        {steps.map((step, index) => (
          <li key={step.id} data-on={index === active}>
            <button
              type="button"
              onClick={() => setActive(index)}
              aria-current={index === active ? "step" : undefined}
            >
              <span className="how__number">{index + 1}</span>
              <span className="how__text">
                <strong>{step.title}</strong>
                <span>{step.body}</span>
              </span>
              <i aria-hidden />
            </button>
          </li>
        ))}
      </ol>
      <p className="how__caption" aria-hidden>
        <strong>{steps[active].title}</strong>
        <span>{steps[active].body}</span>
      </p>
    </div>
  );
}
