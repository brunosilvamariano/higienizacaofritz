import Image from 'next/image';
import { Layers3 } from '@/components/ui/icons';
import WhatsAppIcon from '@/components/ui/icons';
import { whatsappUrl } from '@/config/contact';
const contactUrl = whatsappUrl();
import { HERO_PORTRAIT } from '@/components/ui/portrait';
import LoopMarquee from '@/components/ui/loop-marquee';
import { heroContent } from './hero.content';

export function Hero() {
  return (
    <section id="inicio" className="hero shell" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="eyebrow hero-enter">
          <span className="status-dot" aria-hidden="true" /> HIGIENIZAÇÃO DE
          ESTOFADOS
        </p>
        <div className="hero-lockup hero-enter">
          <h1 id="hero-title">
            Higienização Fritz:
            <br /> <em>um cuidado especial</em>
            <br /> para a sua casa.
          </h1>
          <p className="hero-description">{heroContent.description}</p>
        </div>
        <div className="hero-actions hero-enter">
          <a className="button primary" href={contactUrl}>
            Solicitar orçamento{' '}
            <span>
              <WhatsAppIcon size={18} />
            </span>
          </a>
          <a className="services-discovery" href="#servicos">
            <span>Conheça os serviços</span>
            <span className="services-discovery-icon" aria-hidden="true">
              <Layers3 size={18} strokeWidth={1.5} />
            </span>
          </a>
        </div>
      </div>
      <div className="hero-visual">
        <div className="hero-person">
          <Image
            src={HERO_PORTRAIT.src}
            alt="Fritz, especialista em higienização e impermeabilização"
            fill
            sizes="(max-width: 767px) 100vw, 50vw"
            priority
          />
        </div>
      </div>
      <LoopMarquee
        className="hero-marquee"
        decorative
        items={[
          'Higienização',
          'Estofados',
          'Colchões',
          'Tapetes',
          'Impermeabilização',
          'Joinville e região',
        ]}
      />
    </section>
  );
}

import './hero.css';
