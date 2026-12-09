import portrait from '@/assets/images/pages/home/hero/hero.webp';
import about from '@/assets/images/pages/home/about-fritz/about.webp';
export const HERO_PORTRAIT = {
  src: portrait,
  width: portrait.width,
  height: portrait.height,
  face: { x: 0.45, y: 0.18, radius: 0.15 },
} as const;
export const ABOUT_PORTRAIT = {
  src: about,
  width: about.width,
  height: about.height,
  face: { x: 0.48, y: 0.24, radius: 0.14 },
} as const;
