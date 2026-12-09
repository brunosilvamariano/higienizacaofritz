'use client';

import { useState, type CSSProperties } from 'react';
import Image from 'next/image';
import WhatsAppIcon, { ArrowLeft, ArrowRight } from '@/components/ui/icons';
import { whatsappUrl } from '@/config/contact';
import { beforeAfterContent as content } from './before-after.content';
import './before-after.css';

export function BeforeAfter() {
  const [position, setPosition] = useState(50);
  return (
    <section
      id="antes-e-depois"
      className="before-after section"
      aria-labelledby="comparison-title"
    >
      <div className="wrap">
        <div className="comparison-heading" data-reveal>
          <div>
            <p className="eyebrow">ANTES E DEPOIS</p>
            <h2 id="comparison-title">
              O cuidado aparece
              <br />
              <em>nos detalhes.</em>
            </h2>
          </div>
          <p>
            Um novo olhar para o seu estofado. Deslize a divisória e observe os
            detalhes nesta comparação ilustrativa.
          </p>
        </div>
        <figure
          className="comparison-figure"
          aria-describedby="comparison-note"
        >
          <div className="comparison-frame">
            <div
              className="comparison-stage"
              style={
                { '--comparison-position': `${position}%` } as CSSProperties
              }
            >
              <Image
                src={content.after.image}
                alt={content.after.alt}
                fill
                sizes="(max-width: 767px) calc(100vw - 64px), (max-width: 1264px) calc(100vw - 96px), 1168px"
                draggable={false}
              />
              <div className="comparison-before">
                <Image
                  src={content.before.image}
                  alt={content.before.alt}
                  fill
                  sizes="(max-width: 767px) calc(100vw - 64px), (max-width: 1264px) calc(100vw - 96px), 1168px"
                  draggable={false}
                />
              </div>
              <div
                className="comparison-labels tw:flex tw:justify-between"
                aria-hidden="true"
              >
                <span>Antes</span>
                <span>Depois</span>
              </div>
              <div className="comparison-divider" aria-hidden="true">
                <span className="tw:flex tw:items-center tw:justify-center">
                  <ArrowLeft size={17} />
                  <ArrowRight size={17} />
                </span>
              </div>
              <input
                className="comparison-input"
                type="range"
                min={0}
                max={100}
                step={1}
                value={position}
                onChange={(event) => setPosition(Number(event.target.value))}
                aria-label="Comparar o sofá antes e depois da higienização ilustrativa"
                aria-describedby="comparison-instructions comparison-note"
                aria-valuetext={`${position}% da imagem antes e ${100 - position}% da imagem depois`}
              />
            </div>
          </div>
          <figcaption>
            <div className="comparison-caption">
              <div>
                <span className="comparison-kicker">
                  UM OLHAR SOBRE O CUIDADO
                </span>
                <h3>{content.title}</h3>
                <p id="comparison-instructions">
                  Arraste para comparar.
                  <span className="tw:sr-only">
                    {' '}
                    No teclado, use as setas, Home ou End.
                  </span>
                </p>
              </div>
              <a
                href={whatsappUrl('higienização do meu sofá')}
                className="button primary"
                data-track-contact="antes-e-depois"
              >
                Solicitar orçamento
                <span>
                  <WhatsAppIcon size={18} />
                </span>
              </a>
            </div>
            <p id="comparison-note" className="comparison-note">
              {content.disclosure}
            </p>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
