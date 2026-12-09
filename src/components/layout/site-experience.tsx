'use client';
import { navigateAnchor } from '@/lib/navigate-anchor';
import { isPlainClick } from '@/lib/plain-click';
import { useEffect, useRef, type ReactNode } from 'react';
import gsap from 'gsap';
import { decorationStyles } from '@/components/ui/decorations';
import { usePathname } from 'next/navigation';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
export default function Experience({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = root.current;
    if (!el || !pathname) return;
    gsap.registerPlugin(ScrollTrigger);
    ScrollTrigger.config({ ignoreMobileResize: true });
    // Desenha as curvas do "Sobre" só quando o texto entra na tela.
    const aboutCopy = el.querySelector<HTMLElement>('.about-copy');
    const squiggleObserver = aboutCopy
      ? new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                entry.target.classList.add('is-inview');
                squiggleObserver?.disconnect();
              }
            });
          },
          { threshold: 0.35 },
        )
      : null;
    if (aboutCopy) squiggleObserver?.observe(aboutCopy);
    const media = gsap.matchMedia();
    media.add(
      {
        motion: '(prefers-reduced-motion: no-preference)',
        stack: '(max-width: 767px)',
      },
      (context) => {
        if (!context.conditions?.motion) return;
        const stack = Boolean(context.conditions.stack);
        gsap.utils.toArray<HTMLElement>('[data-reveal]', el).forEach((item) => {
          if (stack && item.classList.contains('service-card')) return;
          gsap.from(item, {
            y: 30,
            opacity: 0,
            duration: 0.85,
            ease: 'power3.out',
            scrollTrigger: { trigger: item, start: 'top 92%', once: true },
            clearProps: 'all',
          });
        });
      },
      el,
    );
    const toggle = el.querySelector<HTMLButtonElement>('.menu-toggle');
    const menu = el.querySelector<HTMLElement>('.mobile-menu');
    const setOpen = (open: boolean) => {
      toggle?.setAttribute('aria-expanded', String(open));
      toggle?.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
      if (!open && menu?.contains(document.activeElement)) toggle?.focus();
      menu?.toggleAttribute('inert', !open);
      el.classList.toggle('menu-open', open);
    };
    const click = () =>
      setOpen(toggle?.getAttribute('aria-expanded') !== 'true');
    const close = (event: Event) => {
      if ((event.target as Element).closest('a')) setOpen(false);
    };
    const keyboard = (event: KeyboardEvent) => {
      if (
        event.key === 'Escape' &&
        toggle?.getAttribute('aria-expanded') === 'true'
      ) {
        setOpen(false);
        toggle.focus();
      }
    };
    const outside = (event: PointerEvent) => {
      if (!(event.target as Element).closest('.header')) setOpen(false);
    };
    toggle?.addEventListener('click', click);
    menu?.addEventListener('click', close);
    document.addEventListener('keydown', keyboard);
    document.addEventListener('pointerdown', outside);
    const floating = el.querySelector('.floating-contact');
    const contact = el.querySelector('#contato');
    const footerBase = el.querySelector('.footer-base');
    const mobile = window.matchMedia('(max-width: 767px)');
    let contactVisible = false;
    let footerBaseVisible = false;
    const syncFloating = () => {
      const hidden = contactVisible || (mobile.matches && footerBaseVisible);
      floating?.classList.toggle('is-hidden', hidden);
      floating?.toggleAttribute('inert', hidden);
    };
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.target === contact) contactVisible = entry.isIntersecting;
          if (entry.target === footerBase)
            footerBaseVisible = entry.isIntersecting;
        }
        syncFloating();
      },
      { threshold: 0.15 },
    );
    if (contact) observer.observe(contact);
    if (footerBase) observer.observe(footerBase);
    mobile.addEventListener('change', syncFloating);
    const hero = el.querySelector<HTMLElement>('#inicio');
    const header = el.querySelector<HTMLElement>('.header');
    const headerOffset =
      Number.parseFloat(
        getComputedStyle(document.documentElement).scrollPaddingTop,
      ) || 100;
    const syncHeader = () => {
      if (hero && header)
        header.classList.toggle(
          'is-docked',
          window.matchMedia('(max-width: 767px)').matches
            ? window.scrollY > 20
            : !hero || hero.getBoundingClientRect().bottom <= headerOffset + 1,
        );
    };
    const heroObserver = new IntersectionObserver(syncHeader, {
      threshold: 0,
      rootMargin: `-${headerOffset}px 0px 0px 0px`,
    });
    if (hero) heroObserver.observe(hero);
    const syncHeaderWidth = () => {
      if (hero && header) {
        const bounds = hero.getBoundingClientRect();
        header.style.setProperty('--measured-hero-width', `${bounds.width}px`);
        header.style.setProperty(
          '--measured-hero-center',
          `${bounds.left + bounds.width / 2}px`,
        );
      }
    };
    const heroResize = new ResizeObserver(syncHeaderWidth);
    if (hero) heroResize.observe(hero);
    let headerFrame = 0;
    const onHeaderScroll = () => {
      if (!headerFrame)
        headerFrame = requestAnimationFrame(() => {
          headerFrame = 0;
          syncHeader();
        });
    };
    window.addEventListener('scroll', onHeaderScroll, { passive: true });
    syncHeaderWidth();
    syncHeader();
    // Usa o começo real da seção, inclusive quando o conteúdo está fixado.
    const navigateSection = (event: MouseEvent) => {
      if (!isPlainClick(event) || !(event.target instanceof Element)) return;
      const link = event.target.closest<HTMLAnchorElement>('a[href]');
      if (!link || link.target || link.hasAttribute('download')) return;
      const url = new URL(link.href);
      if (
        url.origin !== location.origin ||
        url.pathname !== pathname ||
        !url.hash
      )
        return;
      if (navigateAnchor(url.hash)) {
        event.preventDefault();
        setOpen(false);
      }
    };
    el.addEventListener('click', navigateSection);
    return () => {
      el.removeEventListener('click', navigateSection);
      media.revert();
      squiggleObserver?.disconnect();
      observer.disconnect();
      mobile.removeEventListener('change', syncFloating);
      heroObserver.disconnect();
      heroResize.disconnect();
      window.removeEventListener('scroll', onHeaderScroll);
      cancelAnimationFrame(headerFrame);
      toggle?.removeEventListener('click', click);
      menu?.removeEventListener('click', close);
      document.removeEventListener('keydown', keyboard);
      document.removeEventListener('pointerdown', outside);
    };
  }, [pathname]);
  return (
    <div ref={root} className="site-shell" style={decorationStyles}>
      {children}
    </div>
  );
}
