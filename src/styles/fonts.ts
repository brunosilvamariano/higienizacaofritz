import localFont from 'next/font/local';

export const sans = localFont({
  src: '../assets/fonts/inter/Inter-Variable.ttf',
  variable: '--font-body',
  weight: '100 900',
  display: 'swap',
  preload: true,
  adjustFontFallback: 'Arial',
});
export const accent = localFont({
  src: '../assets/fonts/courgette/Courgette-Regular.ttf',
  variable: '--font-accent',
  weight: '400',
  display: 'swap',
  preload: true,
  adjustFontFallback: 'Times New Roman',
});
