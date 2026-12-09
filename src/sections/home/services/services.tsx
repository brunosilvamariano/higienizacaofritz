import Image from 'next/image';
import WhatsAppIcon from '@/components/ui/icons';
import { whatsappUrl } from '@/config/contact';
import { serviceCards } from './services.content';
import './services.css';

export function Services() {
  return (
    <section
      id="servicos"
      className="services section"
      aria-labelledby="benefits-title"
    >
      <div className="wrap">
        <div className="section-head" data-reveal>
          <div>
            <p className="eyebrow">CUIDADO EM CADA DETALHE</p>
            <h2 id="benefits-title">
              Seu estofado merece
              <br />
              <em>esse cuidado.</em>
            </h2>
          </div>
          <p>
            Higienização e impermeabilização.
            <br className="desktop-break" /> Atendimento em Joinville e região.
          </p>
        </div>
        <div className="services-grid">
          {serviceCards.map(({ title, photo, photoAlt, details }, index) => (
            <article
              aria-labelledby={`service-title-${index + 1}`}
              className="service-card tw:flex tw:flex-col"
              key={title}
              data-reveal
            >
              <div className="service-card-heading">
                <div className="service-photo">
                  <Image
                    src={photo}
                    alt={photoAlt}
                    fill
                    sizes="(max-width: 767px) 420px, (max-width: 1023px) 50vw, 33vw"
                  />
                </div>
                <span className="service-card-index" aria-hidden="true">
                  0{index + 1}
                </span>
                <h3 id={`service-title-${index + 1}`}>{title}</h3>
              </div>
              <div className="service-card-body tw:flex tw:flex-1 tw:flex-col">
                {/* biome-ignore lint/a11y/noRedundantRoles: Preserve list announcements in Safari when list-style is none. */}
                <ul className="service-details" role="list">
                  {details.map((detail) => (
                    <li key={detail}>{detail}</li>
                  ))}
                </ul>
                <a
                  className="service-card-action tw:flex tw:items-center tw:justify-between tw:gap-3"
                  href={whatsappUrl(title.toLowerCase())}
                  aria-label={`Solicitar orçamento de ${title.toLowerCase()} pelo WhatsApp`}
                >
                  Solicitar orçamento
                  <span className="tw:grid tw:place-items-center">
                    <WhatsAppIcon size={20} />
                  </span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
