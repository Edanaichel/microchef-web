"use client";

import { useState } from "react";

const GOAL = 2000;

// Thresholds match the app: share of the day's calorie goal that is logged.
const states = [
  { id: "hungry", from: 0, line: "Nothing logged yet. Sizzle is hungry." },
  { id: "hype", from: 1, line: "First food is in. Sizzle is pumped." },
  { id: "flipping", from: GOAL * 0.25, line: "A quarter of the way. Sizzle is cooking." },
  { id: "satisfied", from: GOAL * 0.5, line: "Past halfway. Sizzle is happy." },
  { id: "sleepy", from: GOAL * 0.75, line: "Nearly full. Sizzle is slipping into a food coma." },
] as const;

export default function SizzleMeter() {
  const [eaten, setEaten] = useState(0);
  const current = states.findLast((state) => eaten >= state.from) ?? states[0];

  return (
    <div className="meter">
      <div className="meter__chef" role="img" aria-label={current.line}>
        {states.map((state) => (
          <img
            key={state.id}
            src={`/images/sizzle/${state.id}.webp`}
            alt=""
            width={720}
            height={900}
            loading="lazy"
            decoding="async"
            data-on={state.id === current.id}
          />
        ))}
      </div>

      <div className="meter__panel">
        <p className="meter__count">
          <strong>{eaten.toLocaleString("en-US")}</strong> of{" "}
          {GOAL.toLocaleString("en-US")} calories
        </p>
        <input
          type="range"
          min={0}
          max={GOAL}
          step={50}
          value={eaten}
          onChange={(event) => setEaten(Number(event.target.value))}
          aria-label="Calories logged today"
          aria-valuetext={`${eaten} calories. ${current.line}`}
          style={{ "--fill": `${(eaten / GOAL) * 100}%` } as React.CSSProperties}
        />
        <p className="meter__line">{current.line}</p>
      </div>
    </div>
  );
}
