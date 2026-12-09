import WhatsAppIcon from '@/components/ui/icons';
import { whatsappUrl } from '@/config/contact';
const contactUrl = whatsappUrl();
import ParallaxImage from '@/components/ui/parallax-image';
import contactImage from '@/assets/images/pages/home/hero/desktop.webp';
import { contactContent } from './contact.content';

export function Contact() {
  return (
    <section
      id="contato"
      className="contact contact-centered shell"
      aria-labelledby="contact-title"
    >
      <div className="contact-photos" aria-hidden="true">
        {['cleaning', 'care', 'equipment'].map((photo) => (
          <div className={`contact-photo contact-photo--${photo}`} key={photo}>
            <ParallaxImage src={contactImage} alt="" speed={0.025} />
          </div>
        ))}
      </div>
      <div className="contact-centered-inner" data-reveal>
        <p className="contact-badge">
          <span className="contact-badge-dot" aria-hidden="true" />
          Higienização e impermeabilização
        </p>
        <h2 id="contact-title">
          Vamos cuidar
          <br />
          <em>do seu estofado</em>
          <span className="contact-period">.</span>
        </h2>
        <p className="contact-lead">
          {contactContent.description}
          <br className="desktop-break" /> {contactContent.guidance}
        </p>
        <div className="contact-actions">
          <a className="button light" href={contactUrl}>
            Conversar pelo WhatsApp{' '}
            <span>
              <WhatsAppIcon size={18} />
            </span>
          </a>
          <a className="contact-secondary" href="#duvidas">
            Ver dúvidas frequentes
          </a>
        </div>
      </div>
    </section>
  );
}

import './contact.css';
