import Image from 'next/image';
import { Check } from '@/components/ui/icons';
import WhatsAppIcon from '@/components/ui/icons';
import { contact, whatsappUrl } from '@/config/contact';
const contactUrl = whatsappUrl();
import { ABOUT_PORTRAIT } from '@/components/ui/portrait';

export function About() {
  return (
    <section
      id="sobre"
      className="about section wrap editorial-about"
      aria-labelledby="about-title"
    >
      <span
        id="sobre-a-fritz"
        className="reference-anchor"
        aria-hidden="true"
      />
      <div className="about-portrait">
        <div className="about-stage">
          <span className="about-panel" aria-hidden="true" />
          <div className="about-person">
            <Image
              src={ABOUT_PORTRAIT.src}
              alt="Fritz, higienização e impermeabilização de estofados"
              fill
              sizes="(max-width: 767px) 90vw, 40vw"
            />
          </div>
          <nav className="about-socials" aria-label="Redes sociais">
            <a href={contact.instagram} aria-label="Instagram do Fritz">
              <span className="tw:sr-only">Instagram</span>
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                aria-hidden="true"
                focusable="false"
              >
                <defs>
                  <linearGradient
                    id="about-instagram-gradient"
                    x1="0"
                    y1="1"
                    x2="1"
                    y2="0"
                  >
                    <stop offset="0%" stopColor="#c13584" />
                    <stop offset="38%" stopColor="#e1306c" />
                    <stop offset="65%" stopColor="#d62976" />
                    <stop offset="100%" stopColor="#962fbf" />
                  </linearGradient>
                </defs>
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle
                  cx="17.5"
                  cy="6.5"
                  r=".8"
                  fill="currentColor"
                  stroke="none"
                />
              </svg>
            </a>
            <a href={contactUrl} aria-label="WhatsApp do Fritz">
              <WhatsAppIcon size={18} />
            </a>
          </nav>
          <svg
            className="about-squiggle about-squiggle-mobile"
            viewBox="0 0 86 74"
            aria-hidden="true"
            focusable="false"
          >
            <path
              className="sq-spark"
              d="M61 25C53 20 48 12 46 5M67 21C70 14 73 10 78 7M71 29L80 26"
            />
            <path
              className="sq-line"
              d="M65 35C53 28 31 24 25 37C20 47 27 58 33 54C39 50 24 43 17 52C14 55 13 59 12 64"
            />
            <path
              className="sq-head"
              d="M12 64L12 57M12 64L20 61M10 52C7 53 6 56 6 58"
            />
          </svg>
        </div>
      </div>
      <div className="about-copy" data-reveal>
        <p className="eyebrow">SOBRE O FRITZ</p>
        <h2 id="about-title">
          Prazer, somos Fritz.
          <br />
          Vamos <em>cuidar da casa.</em>
        </h2>
        <div className="about-lead">
          <svg
            className="about-squiggle"
            viewBox="0 0 86 74"
            aria-hidden="true"
            focusable="false"
          >
            <path
              className="sq-spark"
              d="M61 25C53 20 48 12 46 5M67 21C70 14 73 10 78 7M71 29L80 26"
            />
            <path
              className="sq-line"
              d="M65 35C53 28 31 24 25 37C20 47 27 58 33 54C39 50 24 43 17 52C14 55 13 59 12 64"
            />
            <path
              className="sq-head"
              d="M12 64L12 57M12 64L20 61M10 52C7 53 6 56 6 58"
            />
          </svg>
          <p className="lead">
            Somos especialistas em higienização de estofados, com cuidado e
            respeito pela sua casa.
          </p>
        </div>
        <p>
          Nossa missão é devolver a vida aos seus móveis. Orientamos você sobre
          o serviço indicado e os cuidados com o tecido, a secagem e o uso do
          estofado depois do atendimento.
        </p>
        <div className="about-values">
          <span>
            <Check size={16} /> Cuidado com cada tecido
          </span>
          <span>
            <Check size={16} /> Conversa direta com o Fritz
          </span>
        </div>
        <a className="button primary about-cta" href={contactUrl}>
          Falar com o Fritz{' '}
          <span>
            <WhatsAppIcon size={18} />
          </span>
        </a>
      </div>
    </section>
  );
}

import './about.css';
