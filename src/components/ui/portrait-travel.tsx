'use client';
import { useEffect, useRef } from 'react';
import Image from 'next/image';
import { HERO_PORTRAIT, ABOUT_PORTRAIT } from '@/components/ui/portrait';

/* Um reflexo do rosto sai da foto do hero (que continua no lugar) e, com a rolagem, desce pela
   página; atrás dos cards ele troca para o rosto do "Nosso olhar" e termina se
   transformando no retrato dessa seção, encaixando exatamente onde ele
   fica. Ele passa POR TRÁS do conteúdo: textos, cards e a faixa animada ficam na
   frente e o escondem; só os fundos das seções ficam atrás dele.
   Um único elemento fixo faz a viagem; o retrato real só aparece quando ele chega. */
const SRC = ABOUT_PORTRAIT.src;
const HERO_SRC = HERO_PORTRAIT.src;
const IMAGE_W = ABOUT_PORTRAIT.width,
  IMAGE_H = ABOUT_PORTRAIT.height;
const FACE_X = ABOUT_PORTRAIT.face.x,
  FACE_Y = ABOUT_PORTRAIT.face.y,
  FACE_R = ABOUT_PORTRAIT.face.radius;
const HERO_W = HERO_PORTRAIT.width,
  HERO_H = HERO_PORTRAIT.height;
const HERO_FACE_X = HERO_PORTRAIT.face.x,
  HERO_FACE_Y = HERO_PORTRAIT.face.y,
  HERO_FACE_R = HERO_PORTRAIT.face.radius;
// Trecho do caminho (0 a 1) em que o rosto do hero vira o do "Nosso olhar": atrás dos cards.
const SWAP_FROM = 0.34,
  SWAP_TO = 0.5;
// Opacidade durante a viagem.
const TRAVEL_OPACITY = 0.32;

const clamp = (v: number) => Math.max(0, Math.min(1, v));
const ease = (t: number) => t * t * (3 - 2 * t);

/** Retângulo desenhado por uma imagem com object-fit: contain, alinhada embaixo e ao centro. */
function contain(box: DOMRect, w: number, h: number) {
  const fit = Math.min(box.width / w, box.height / h);
  const drawnW = w * fit,
    drawnH = h * fit;
  return {
    left: (box.width - drawnW) / 2,
    top: box.height - drawnH,
    width: drawnW,
    height: drawnH,
  };
}

export default function PortraitTravel() {
  const traveler = useRef<HTMLDivElement>(null);
  const heroFace = useRef<HTMLDivElement>(null);
  const aboutFace = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = traveler.current,
      heroLayerImg = heroFace.current,
      aboutLayerImg = aboutFace.current;
    const hero = document.querySelector<HTMLElement>('.hero-person');
    const target = document.querySelector<HTMLElement>('.about-person');
    if (!el || !heroLayerImg || !aboutLayerImg || !hero || !target) return;
    const root = document.documentElement;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    let lastTargetY = NaN;

    const render = () => {
      frame = 0;
      if (reduced.matches) {
        root.classList.remove('face-traveling');
        el.style.visibility = 'hidden';
        return;
      }
      const box = target.getBoundingClientRect();
      const start = hero.getBoundingClientRect();
      if (!box.width || !start.width) return;
      // Se o retrato mudar de lugar sem rolagem (fontes, imagens carregando), acompanha no próximo quadro.
      const targetY = box.top + window.scrollY;
      if (!Number.isNaN(lastTargetY) && Math.abs(targetY - lastTargetY) > 0.5)
        requestAnimationFrame(() => {
          if (!frame) frame = requestAnimationFrame(render);
        });
      lastTargetY = targetY;

      // Chega quando o retrato está centralizado na tela.
      const landing = (window.innerHeight - box.height) / 2 + 30;
      const endScroll = box.top + window.scrollY - landing;
      const p = endScroll <= 0 ? 1 : clamp(window.scrollY / endScroll);
      const e = ease(p);

      // Rosto no retrato final (coordenadas do elemento que viaja).
      const finalImg = contain(box, IMAGE_W, IMAGE_H);
      const faceX = finalImg.left + FACE_X * finalImg.width;
      const faceY = finalImg.top + FACE_Y * finalImg.height;
      const faceR = FACE_R * finalImg.width;

      // Rosto na foto do hero (coordenadas da tela): ponto de partida.
      const heroImg = contain(start, HERO_W, HERO_H);
      // Ponto fixo na tela: onde o rosto estava com a página no topo. Assim ele se
      // solta da foto e flutua, em vez de subir junto com o hero.
      const startX = start.left + heroImg.left + HERO_FACE_X * heroImg.width;
      const startY =
        start.top + window.scrollY + heroImg.top + HERO_FACE_Y * heroImg.height;
      const startR = HERO_FACE_R * heroImg.width;

      const scale = startR / faceR + (1 - startR / faceR) * e;
      const x = startX + (box.left + faceX - startX) * e;
      const y = startY + (box.top + faceY - startY) * e;
      const clipR = faceR + (Math.hypot(box.width, box.height) - faceR) * e;

      el.style.width = `${box.width}px`;
      el.style.height = `${box.height}px`;
      // Posicionado na página (absolute), não na tela: a rolagem move o rosto junto com o
      // retrato no mesmo quadro. Com fixed, o rosto ficava um quadro atrasado e passava
      // da borda do card enquanto a página rolava, só se ajeitando quando ela parava.
      // Trava na linha de baixo do card: a base da foto nunca passa da borda do painel.
      let top = y - scale * faceY;
      const overshoot = top + scale * box.height - box.bottom;
      if (overshoot > 0) top -= overshoot;
      el.style.transform = `translate3d(${x - scale * faceX + window.scrollX}px,${top + window.scrollY}px,0) scale(${scale})`;
      el.style.clipPath = `circle(${clipR}px at ${faceX}px ${faceY}px)`;
      // Mesmo recorte do retrato real (corta na base do painel): a foto que viaja
      // nunca passa do card e a troca no pouso não dá salto.
      aboutLayerImg.style.clipPath = getComputedStyle(target).clipPath;

      // Foto do hero dentro do elemento que viaja, com o rosto no mesmo ponto e tamanho
      // do rosto do retrato final: as duas fotos ficam alinhadas pelo rosto.
      const heroW = faceR / HERO_FACE_R,
        heroH = (heroW * HERO_H) / HERO_W;
      heroLayerImg.style.width = `${heroW}px`;
      heroLayerImg.style.height = `${heroH}px`;
      heroLayerImg.style.left = `${faceX - HERO_FACE_X * heroW}px`;
      heroLayerImg.style.top = `${faceY - HERO_FACE_Y * heroH}px`;

      // Sai com o rosto do hero e troca para o do "Nosso olhar" enquanto passa por trás dos cards.
      const swap = clamp((p - SWAP_FROM) / (SWAP_TO - SWAP_FROM));
      heroLayerImg.style.opacity = String(1 - swap);
      aboutLayerImg.style.opacity = String(swap);

      // Opacidade baixa durante a viagem para não tirar a atenção; total só ao sair e ao chegar.
      // A foto do hero continua no lugar; o rosto que se solta dela surge como um reflexo suave.
      const opacity =
        p < 0.06
          ? (p / 0.06) * TRAVEL_OPACITY
          : p > 0.85
            ? TRAVEL_OPACITY + ((p - 0.85) / 0.15) * (1 - TRAVEL_OPACITY)
            : TRAVEL_OPACITY;
      el.style.opacity = String(opacity);

      const landed = p >= 1;
      root.classList.toggle('face-traveling', !landed && p > 0);
      el.style.visibility = landed || p <= 0 ? 'hidden' : 'visible';
    };

    const request = () => {
      if (!frame) frame = requestAnimationFrame(render);
    };
    render();
    window.addEventListener('scroll', request, { passive: true });
    window.addEventListener('resize', request);
    reduced.addEventListener('change', request);
    const observer = new ResizeObserver(request);
    observer.observe(target);
    observer.observe(hero);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', request);
      window.removeEventListener('resize', request);
      reduced.removeEventListener('change', request);
      observer.disconnect();
      root.classList.remove('face-traveling');
    };
  }, []);

  return (
    <div className="face-travel" ref={traveler} aria-hidden="true">
      <div className="face-travel-hero" ref={heroFace}>
        <Image
          src={HERO_SRC}
          alt=""
          fill
          sizes="(max-width: 767px) 100vw, 50vw"
        />
      </div>
      <div className="face-travel-about" ref={aboutFace}>
        <Image src={SRC} alt="" fill sizes="(max-width: 767px) 90vw, 40vw" />
      </div>
    </div>
  );
}
