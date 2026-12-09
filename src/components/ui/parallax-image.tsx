'use client';

import Image, { type StaticImageData } from 'next/image';
import { useEffect, useRef } from 'react';

/** Imagem em janela com paralaxe: a foto anda mais devagar que a página.
 *  A camada interna é maior que a janela (sobra em cima e embaixo), então nunca aparece borda. */
export default function ParallaxImage({
  src,
  alt,
  caption,
  speed = 0.18,
}: {
  src: StaticImageData;
  alt: string;
  caption?: string;
  speed?: number;
}) {
  const amount = Math.max(0, Math.min(0.35, speed));
  const frameRef = useRef<HTMLDivElement>(null);
  const layerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const frame = frameRef.current,
      layer = layerRef.current;
    if (!frame || !layer) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    let raf = 0,
      visible = false;
    const render = () => {
      raf = 0;
      if (reduced.matches) {
        layer.style.transform = '';
        return;
      }
      const box = frame.getBoundingClientRect();
      // O deslocamento compensa parte do scroll: o fundo passa mais devagar.
      const progress = Math.max(
        -1,
        Math.min(
          1,
          (box.top + box.height / 2 - window.innerHeight / 2) /
            ((window.innerHeight + box.height) / 2),
        ),
      );
      const travel = box.height * amount;
      layer.style.transform = `translate3d(0,${(-progress * travel).toFixed(2)}px,0)`;
    };
    const schedule = () => {
      if (visible && !raf) raf = requestAnimationFrame(render);
    };
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      schedule();
    });
    io.observe(frame);
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    reduced.addEventListener('change', render);
    render();
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      reduced.removeEventListener('change', render);
    };
  }, [amount]);

  return (
    <div className="parallax-frame" ref={frameRef}>
      <div
        className="parallax-layer"
        ref={layerRef}
        style={{ inset: `-${amount * 100 + 1}% 0` }}
      >
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(max-width: 767px) 100vw, 1200px"
        />
      </div>
      {caption && <span className="parallax-caption">{caption}</span>}
    </div>
  );
}
