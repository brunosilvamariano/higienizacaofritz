'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import WhatsAppIcon from '@/components/ui/icons';

import { processSteps } from '@/sections/home/process/process.content';
const steps = processSteps.map((step) => ({
  title: step.title,
  description: step.text,
}));

export default function Process({ contactUrl }: { contactUrl: string }) {
  const section = useRef<HTMLElement>(null);
  useEffect(() => {
    const root = section.current;
    if (!root) return;
    gsap.registerPlugin(ScrollTrigger);
    ScrollTrigger.config({ ignoreMobileResize: true });
    const media = gsap.matchMedia();
    media.add(
      {
        motion: '(prefers-reduced-motion: no-preference)',
        mobile: '(max-width: 767px)',
      },
      (context) => {
        const viewportHeight = window.innerHeight;
        const mobile = Boolean(context.conditions?.mobile);
        if (mobile && context.conditions?.motion) {
          const numbers = Array.from(
            root.querySelectorAll<HTMLElement>('.process-list .process-number'),
          );
          root.classList.add('is-progressive-mobile');
          let frame = 0;
          const update = () => {
            frame = 0;
            const centers = numbers.map((number) => {
              const rect = number.getBoundingClientRect();
              return rect.top + rect.height / 2;
            });
            const threshold = window.innerHeight * 0.64;
            const progress = Math.max(
              0,
              Math.min(
                1,
                (threshold - centers[0]) /
                  (centers[centers.length - 1] - centers[0] || 1),
              ),
            );
            root.style.setProperty('--process-progress', String(progress));
            root.style.setProperty(
              '--process-rail-length',
              `${centers[centers.length - 1] - centers[0]}px`,
            );
            numbers.forEach((number, index) => {
              number.classList.toggle(
                'is-reached',
                centers[index] <= threshold,
              );
            });
          };
          const schedule = () => {
            if (!frame) frame = requestAnimationFrame(update);
          };
          window.addEventListener('scroll', schedule, { passive: true });
          window.addEventListener('resize', schedule);
          const observer = new ResizeObserver(schedule);
          observer.observe(root);
          update();
          return () => {
            cancelAnimationFrame(frame);
            observer.disconnect();
            window.removeEventListener('scroll', schedule);
            window.removeEventListener('resize', schedule);
            root.classList.remove('is-progressive-mobile');
            root.style.removeProperty('--process-progress');
            root.style.removeProperty('--process-rail-length');
            numbers.forEach((number) => {
              number.classList.remove('is-reached');
            });
          };
        }
        if (!context.conditions?.motion || viewportHeight < 640) return;
        root.classList.add('is-scroll-scene');
        if (root.offsetHeight > viewportHeight - 100) {
          root.classList.remove('is-scroll-scene');
          return;
        }
        const region = root.parentElement;
        if (!region) return;
        const offset = Math.max(
          96,
          96 + (viewportHeight - 96 - root.offsetHeight) / 2,
        );
        const travel = viewportHeight * (mobile ? 1.6 : 1.15);
        const padding =
          Number.parseFloat(getComputedStyle(region).paddingTop) || 0;
        if (mobile) {
          region.style.minHeight = `${padding + root.offsetHeight + travel}px`;
          root.classList.add('is-native-process');
          root.style.setProperty('--process-stop', `${offset}px`);
        }
        const nodes = Array.from(
          root.querySelectorAll<HTMLElement>(
            mobile
              ? '.process-mobile-rail .process-number'
              : '.process-list .process-number',
          ),
        );
        const slides = Array.from(
          root.querySelectorAll<HTMLElement>('.process-step'),
        );
        const state = { progress: 0 };
        const update = () => {
          root.style.setProperty('--process-progress', String(state.progress));
          const active = Math.min(3, Math.floor(state.progress * 3 + 0.025));
          nodes.forEach((node, index) => {
            node.classList.toggle(
              'is-reached',
              state.progress * 3 >= index - 0.01,
            );
          });
          if (mobile)
            slides.forEach((slide, index) => {
              slide.toggleAttribute('inert', index !== active);
            });
        };
        const sync = (progress: number) => {
          state.progress = Math.max(0, Math.min(1, (progress * 3.7 - 0.3) / 3));
          update();
        };
        const sequence = gsap.timeline({
          scrollTrigger: {
            trigger: mobile ? region : root,
            start: () =>
              `top ${mobile ? offset - padding : Math.max(96, 96 + (window.innerHeight - 96 - root.offsetHeight) / 2)}px`,
            end: mobile
              ? `+=${travel}`
              : () => `+=${window.innerHeight * 1.15}`,
            pin: !mobile,
            scrub: 0.25,
            refreshPriority: -1,
            invalidateOnRefresh: true,
            onUpdate: (self) => sync(self.progress),
            onRefresh: (self) => sync(self.progress),
          },
        });
        sequence.to({}, { duration: 0.3 }).to({}, { duration: 3 });
        if (mobile) {
          gsap.set(slides.slice(1), { autoAlpha: 0 });
          slides.slice(1).forEach((slide, index) => {
            const at = 0.3 + index + 1;
            sequence.to(
              slides[index],
              { autoAlpha: 0, duration: 0.12 },
              at - 0.14,
            );
            sequence.to(slide, { autoAlpha: 1, duration: 0.18 }, at - 0.02);
          });
        }
        sequence.to({}, { duration: 0.4 }, 3.3);
        update();
        const refreshFrame = requestAnimationFrame(() =>
          ScrollTrigger.refresh(),
        );
        return () => {
          cancelAnimationFrame(refreshFrame);
          if (mobile) region.style.removeProperty('min-height');
          root.classList.remove('is-scroll-scene', 'is-native-process');
          root.style.removeProperty('--process-stop');
          root.style.removeProperty('--process-progress');
          nodes.forEach((node) => {
            node.classList.remove('is-reached');
          });
          slides.forEach((slide) => {
            slide.removeAttribute('inert');
          });
        };
      },
      root,
    );
    return () => media.revert();
  }, []);
  return (
    <section
      id="como-funciona"
      className="process section wrap"
      ref={section}
      aria-labelledby="process-title"
    >
      <div className="process-heading">
        <div data-reveal>
          <p className="eyebrow">COMO FUNCIONA</p>
          <h2 id="process-title">
            Seu atendimento,
            <br />
            <em>um passo de cada vez.</em>
          </h2>
        </div>
        <div className="process-intro" data-reveal>
          <p>
            Envie fotos, combine o atendimento e siga as orientações do Fritz
            para cuidar do seu estofado.
          </p>
          <a className="button primary process-cta" href={contactUrl}>
            Solicitar orçamento{' '}
            <span>
              <WhatsAppIcon size={18} />
            </span>
          </a>
        </div>
      </div>
      <div className="process-journey">
        <div className="process-mobile-rail" aria-hidden="true">
          {steps.map((step, index) => (
            <span className="process-number" key={step.title}>
              {index + 1}
            </span>
          ))}
        </div>

        <ol className="process-list">
          {steps.map((step, index) => (
            <li className="process-step" key={step.title}>
              <span className="process-number" aria-hidden="true">
                {index + 1}
              </span>
              <div className="process-step-copy" data-reveal>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

import './process.css';
