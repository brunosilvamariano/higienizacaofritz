'use client';
import Image from 'next/image';
import { googleReviews } from '@/content/google-reviews';
const reviews = googleReviews.items.map((item) => ({
  author: item.name,
  photo: item.image,
  text: item.text,
  excerpt: item.excerpt,
  profile: item.profile,
  rating: 5,
}));
const googleProfile = googleReviews.profile;
import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import {
  ArrowUpRight,
  ArrowLeft,
  ArrowRight,
  Navigation,
  Star,
} from '@/components/ui/icons';

const maps = googleProfile;
const directions = googleReviews.reviewUrl;

function GoogleMark({ size = 22 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M43.6 20.5H24v8h11.2c-1.3 5.1-5.4 8-11.2 8A12.5 12.5 0 1 1 24 11c3.1 0 5.9 1.1 8.1 3.2l6-6A21 21 0 1 0 45 24c0-1.2-.1-2.4-.3-3.5Z"
      />
      <path
        fill="#34A853"
        d="m7 36 6.6-5A12.5 12.5 0 0 0 24 36.5c3 0 5.4-.8 7.4-2.3l6.5 5A21 21 0 0 1 7 36Z"
      />
      <path
        fill="#FBBC05"
        d="m5.2 14 7 5.4a12.5 12.5 0 0 0 0 9.2L5.2 34a21 21 0 0 1 0-20Z"
      />
      <path
        fill="#EA4335"
        d="M5.2 14A21 21 0 0 1 38.1 8.2l-6 6A12.5 12.5 0 0 0 12.2 19.4Z"
      />
    </svg>
  );
}

export default function Testimonials() {
  const viewport = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [last, setLast] = useState(Math.max(0, reviews.length - 2));
  const visibleCount = reviews.length - last;
  const step = useRef(0);
  useEffect(() => {
    const el = viewport.current;
    if (!el) return;
    const measure = () => {
      const card = el.querySelector<HTMLElement>('.review-note');
      if (!card) return;
      step.current = card.getBoundingClientRect().width + 20;
      const visible =
        Number.parseInt(
          getComputedStyle(el).getPropertyValue('--review-visible'),
          10,
        ) || 1;
      setLast(Math.max(0, reviews.length - visible));
      setActive(Math.round(el.scrollLeft / step.current));
    };
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    measure();
    return () => observer.disconnect();
  }, []);
  const go = (target: number) => {
    const el = viewport.current;
    if (!el) return;
    el.scrollTo({
      left: Math.max(0, Math.min(last, target)) * step.current,
      behavior: matchMedia('(prefers-reduced-motion: reduce)').matches
        ? 'instant'
        : 'smooth',
    });
  };
  const keyboard = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      go(active + 1);
    }
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      go(active - 1);
    }
    if (event.key === 'Home') {
      event.preventDefault();
      go(0);
    }
    if (event.key === 'End') {
      event.preventDefault();
      go(last);
    }
  };
  return (
    <section
      id="avaliacoes"
      className="google-reviews section"
      aria-labelledby="google-title"
    >
      <div className="wrap">
        <div className="google-heading google-heading--center" data-reveal>
          <p className="google-eyebrow">
            <GoogleMark size={20} /> AVALIAÇÕES NO GOOGLE
          </p>
          <h2 id="google-title">
            <span className="review-title-line">Quem recebeu esse</span>
            <span className="review-title-line">
              cuidado <em>conta.</em>
            </span>
          </h2>
          <p>Experiências de quem já chamou o Fritz, publicadas no Google.</p>
        </div>
        <div className="reviews-layout">
          <div className="google-summary">
            <div className="google-wordmark" role="img" aria-label="Google">
              <span>G</span>
              <span>o</span>
              <span>o</span>
              <span>g</span>
              <span>l</span>
              <span>e</span>
            </div>
            <span className="google-place-label">Fritz · Joinville</span>
            <div className="google-rating">
              <strong>{googleReviews.rating}</strong>
              <div>
                <div
                  className="google-stars"
                  role="img"
                  aria-label="5 de 5 estrelas"
                >
                  <span aria-hidden="true">★★★★★</span>
                </div>
                <span>{googleReviews.count} avaliações no Google</span>
              </div>
            </div>
            <a
              className="google-action"
              href={maps}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>Ver no Google</span>
              <span className="google-action-icon">
                <Star size={18} />
              </span>
            </a>
            <a
              className="google-all"
              href={directions}
              target="_blank"
              rel="noopener noreferrer"
            >
              Avaliar o Fritz <Navigation size={15} />
            </a>
          </div>
          <section
            className="reviews-reader"
            aria-roledescription="carrossel"
            aria-label="Avaliações reais de clientes"
          >
            {/* biome-ignore lint/a11y/useSemanticElements: Named scroll viewport is nested within the carousel section. */}
            <div
              id="reviews-viewport"
              className="reviews-window"
              role="region"
              // biome-ignore lint/a11y/noNoninteractiveTabindex: Keyboard navigation is required for this scrollable carousel.
              tabIndex={0}
              ref={viewport}
              onKeyDown={keyboard}
              onScroll={(event) => {
                if (step.current)
                  setActive(
                    Math.round(event.currentTarget.scrollLeft / step.current),
                  );
              }}
              aria-label="Avaliações. Use as setas do teclado ou deslize para navegar."
            >
              {reviews.map((review, index) => (
                <article
                  className="review-note"
                  key={review.author}
                  inert={index < active || index >= active + visibleCount}
                >
                  <header className="review-note-header">
                    <Image
                      className="review-person review-avatar"
                      src={review.photo}
                      alt={`Foto de ${review.author} no Google`}
                      width={44}
                      height={44}
                    />
                    <div>
                      <h3>{review.author}</h3>
                      <span>Avaliação no Google</span>
                    </div>
                    <GoogleMark size={22} />
                  </header>
                  <span
                    className="review-stars"
                    role="img"
                    aria-label={`${review.rating} de 5 estrelas`}
                  >
                    ★★★★★
                  </span>
                  <p>
                    {review.text}
                    {review.excerpt ? '…' : ''}
                  </p>
                  <a
                    className="review-note-source"
                    href={review.profile}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Ver a avaliação de ${review.author} na fonte`}
                  >
                    <span>Ver avaliação na fonte</span>
                    <ArrowUpRight size={17} />
                  </a>
                </article>
              ))}
            </div>
            <div className="reviews-navigation">
              <button
                type="button"
                onClick={() => go(active - 1)}
                disabled={active === 0}
                aria-label="Avaliação anterior"
                aria-controls="reviews-viewport"
              >
                <ArrowLeft size={19} />
              </button>
              <progress
                className="reviews-progress"
                value={Math.min(active, last) + 1}
                max={last + 1}
                aria-label="Posição nas avaliações"
                aria-valuetext={`Grupo ${Math.min(active, last) + 1} de ${last + 1}`}
              />
              <button
                type="button"
                onClick={() => go(active + 1)}
                disabled={active >= last}
                aria-label="Próxima avaliação"
                aria-controls="reviews-viewport"
              >
                <ArrowRight size={19} />
              </button>
            </div>
            <p className="google-sr" aria-live="polite">
              Grupo {active + 1} de {last + 1}
            </p>
          </section>
        </div>
      </div>
    </section>
  );
}

import './testimonials.css';
