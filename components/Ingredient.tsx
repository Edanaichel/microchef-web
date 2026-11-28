/**
 * Kitchen cut-outs drawn to match Sizzle: heavy dark outline, flat colour,
 * one highlight.
 */
const art = {
  tomato: (
    <>
      <path d="M60 30C92 22 110 45 106 70c-4 27-24 40-46 40S18 97 14 70C10 45 28 22 60 30Z" fill="#e9432f" />
      <path d="M28 58c2-10 9-17 18-19" fill="none" stroke="#ffb3a2" strokeWidth="6" />
      <path d="M60 32 40 22l17-2 3-12 6 12 18 1-17 9 7 13-14-8-13 9Z" fill="#3f8f5e" />
    </>
  ),
  avocado: (
    <>
      <path d="M60 8c17 0 20 22 30 38 12 18 16 28 13 40-5 19-22 28-43 28S22 105 17 86c-3-12 1-22 13-40C40 30 43 8 60 8Z" fill="#2f6b43" />
      <path d="M60 19c11 0 14 19 23 33 10 15 13 23 11 32-4 14-17 21-34 21S30 98 26 84c-2-9 1-17 11-32 9-14 12-33 23-33Z" fill="#d8e57a" stroke="none" />
      <circle cx="60" cy="78" r="19" fill="#9a5a2c" />
      <path d="M50 73c2-5 6-7 10-8" fill="none" stroke="#e2a56c" strokeWidth="5" />
    </>
  ),
  egg: (
    <>
      <path d="M60 10c24 0 42 38 42 62 0 25-18 40-42 40S18 97 18 72c0-24 18-62 42-62Z" fill="#fffaf1" />
      <path d="M33 66c2-15 8-27 16-34" fill="none" stroke="#f2dcc2" strokeWidth="7" />
    </>
  ),
  fried: (
    <>
      <path d="M44 16c18-9 28 8 44 12s27 20 19 35 3 26-10 38-30 0-45 7-37-2-37-19S3 66 10 49s17-25 34-33Z" fill="#fffaf1" />
      <circle cx="62" cy="60" r="23" fill="#ffc94d" />
      <path d="M50 54c3-7 8-10 14-10" fill="none" stroke="#fff1bf" strokeWidth="6" />
    </>
  ),
  mushroom: (
    <>
      <path d="M45 62h30c-2 14 2 24 5 36 2 9-6 14-20 14s-22-5-20-14c3-12 7-22 5-36Z" fill="#fff0da" />
      <path d="M60 12c30 0 52 22 52 40 0 10-8 13-18 13H26C16 65 8 62 8 52c0-18 22-40 52-40Z" fill="#c9854a" />
      <path d="M27 45c4-11 12-18 22-21" fill="none" stroke="#efbd8b" strokeWidth="6" />
    </>
  ),
  lemon: (
    <>
      <circle cx="60" cy="60" r="50" fill="#ffc94d" />
      <circle cx="60" cy="60" r="38" fill="#fff0ab" stroke="none" />
      <path d="M60 26v68M26 60h68M36 36l48 48M84 36 36 84" stroke="#ffc94d" strokeWidth="6" fill="none" />
      <circle cx="60" cy="60" r="7" fill="#fffaf1" stroke="none" />
    </>
  ),
  chili: (
    <>
      <path d="M78 30c16 8 16 33 2 51-17 22-42 31-68 28 20-9 30-21 36-37 7-20 8-47 30-42Z" fill="#e9432f" />
      <path d="M68 33c1-9 10-13 16-9 0-8 4-14 12-16l5 9c-6 2-8 6-8 11 5 3 7 9 3 14-8-2-17-8-28-9Z" fill="#3f8f5e" />
      <path d="M71 47c-4 7-5 15-8 23" fill="none" stroke="#ffb3a2" strokeWidth="5" />
    </>
  ),
  basil: (
    <>
      <path d="M104 14c8 40-4 68-26 80-18 10-41 8-52-4-9-18-4-40 15-54 18-13 40-12 63-22Z" fill="#4e9a6b" />
      <path d="M12 108c22-26 44-48 70-70" fill="none" />
      <path d="M46 71l-2-22M62 55l22 3" fill="none" strokeWidth="4" />
    </>
  ),
} as const;

export type IngredientName = keyof typeof art;

export type Placement = {
  name: IngredientName;
  /** 1 is furthest back, 3 is closest to the viewer. */
  depth: 1 | 2 | 3;
  /** Position, size and turn at desktop and phone widths. */
  x: string;
  y: string;
  size: string;
  turn?: number;
  mobile?: { x: string; y: string; size: string } | "hidden";
};

export function Ingredients({ items }: { items: Placement[] }) {
  return (
    <>
      {items.map((item, index) => {
        const mobile = item.mobile === "hidden" ? undefined : item.mobile;
        return (
          <span
            key={`${item.name}-${index}`}
            className={`layer layer--${item.depth} bit${item.mobile === "hidden" ? " bit--wide" : ""}`}
            style={
              {
                "--x": item.x,
                "--y": item.y,
                "--size": item.size,
                "--mx": mobile?.x,
                "--my": mobile?.y,
                "--msize": mobile?.size,
              } as React.CSSProperties
            }
            aria-hidden
          >
            <svg viewBox="0 0 120 120" style={{ rotate: `${item.turn ?? 0}deg` }}>
              <g stroke="#171210" strokeWidth="6" strokeLinejoin="round" strokeLinecap="round">
                {art[item.name]}
              </g>
            </svg>
          </span>
        );
      })}
    </>
  );
}
