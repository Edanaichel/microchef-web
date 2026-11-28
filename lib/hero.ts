export type HeroFilm = {
  /** 16:9, at least 1920 × 1080. */
  desktop: { src: string; poster: string };
  /** 9:16 cut for phones held upright. */
  mobile: { src: string; poster: string };
};

/**
 * Set this once the hero film exists in public/video/. While it is null the
 * hero shows the illustrated kitchen instead.
 */
export const heroFilm: HeroFilm | null = null;
