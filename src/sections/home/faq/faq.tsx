import { Plus } from '@/components/ui/icons';
import WhatsAppIcon from '@/components/ui/icons';
import { whatsappUrl } from '@/config/contact';
const contactUrl = whatsappUrl();
import { faqItems } from './faq.content';

export function Faq() {
  return (
    <section
      id="duvidas"
      className="faq section wrap"
      aria-labelledby="faq-title"
    >
      <div className="faq-intro" data-reveal>
        <p className="eyebrow">DÚVIDAS FREQUENTES</p>
        <h2 id="faq-title">
          Uma boa conversa
          <br />
          começa com <em>clareza.</em>
        </h2>
        <p>
          Reunimos o que você pode querer saber antes de dar o primeiro passo.
        </p>
        <a className="button primary faq-cta" href={contactUrl}>
          Ainda tem uma pergunta?{' '}
          <span>
            <WhatsAppIcon size={18} />
          </span>
        </a>
      </div>
      <div className="faq-list" data-reveal>
        {faqItems.map(({ question: q, answer: a, id }, i) => (
          <details key={id} name="questions" open={i === 0}>
            <summary>
              {q}
              <span>
                <Plus size={18} />
              </span>
            </summary>
            <div className="faq-answer">
              <p>{a}</p>
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}

import './faq.css';
