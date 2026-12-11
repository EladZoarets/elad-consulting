export type VideoSources = {
  webm: string;
  mp4: string;
  poster: string;
};

export const TECHNICAL_VIDEO: VideoSources = {
  webm: "/video/hero-sdlc.webm",
  mp4: "/video/hero-sdlc.mp4",
  poster: "/video/hero-sdlc-poster.webp",
};

/**
 * Talking-to-camera film for the hero.
 * Leave null until those files are in public/; the hero then plays TECHNICAL_VIDEO.
 */
export const HERO_TALKING_VIDEO: VideoSources | null = null;

export function heroVideoSources(): VideoSources {
  return HERO_TALKING_VIDEO ?? TECHNICAL_VIDEO;
}
