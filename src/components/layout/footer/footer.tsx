import Image from 'next/image';
import { ArrowUpRight } from '@/components/ui/icons';
import WhatsAppIcon from '@/components/ui/icons';
import developerSignature from '@/assets/images/shared/bruno-mariano/assinatura-branca.png';
import { Brand } from '@/components/layout/header/brand';
import { contact, whatsappUrl } from '@/config/contact';
import { PrivacyPreferences } from '@/components/analytics/consent';
import { PrivacyPolicyLink } from '@/components/analytics/privacy-policy';
import './footer.css';

const contactUrl = whatsappUrl();
const navigation = [
  { href: '/#servicos', label: 'Serviços' },
  { href: '/#sobre', label: 'Sobre o Fritz' },
  { href: '/#como-funciona', label: 'Como funciona' },
  { href: '/#avaliacoes', label: 'Avaliações' },
  { href: '/#duvidas', label: 'Dúvidas' },
];

export function Footer() {
  return (
    <footer className="site-footer" id="rodape">
      <h2 id="footer-title" className="tw:sr-only">
        Informações e contato do Fritz
      </h2>
      <div className="wrap">
        <div className="footer-grid">
          <div className="footer-brand">
            <Brand />
            <p>
              Higienização de estofados.
              <br />
              Cuidado com a sua casa.
            </p>
            <a
              className="footer-cta tw:inline-flex tw:items-center tw:gap-3"
              href={contactUrl}
            >
              Falar com o Fritz
              <span>
                <WhatsAppIcon size={18} />
              </span>
            </a>
          </div>
          <nav className="footer-col" aria-label="Navegação do rodapé">
            <h3>Navegar</h3>
            {navigation.map(({ href, label }) => (
              <a key={href} href={href}>
                {label}
              </a>
            ))}
          </nav>
          <div className="footer-col footer-contact">
            <h3>Contato</h3>
            <a className="footer-phone" href={contactUrl}>
              {contact.whatsappDisplay}
            </a>
            <p>Joinville, SC</p>
            <p>Higienização e impermeabilização</p>
          </div>
          <nav
            className="footer-col footer-socials"
            aria-label="Redes sociais do Fritz"
          >
            <h3>Redes</h3>
            <a
              href={contact.instagram}
              target="_blank"
              rel="noopener noreferrer"
            >
              Instagram
              <ArrowUpRight size={16} />
            </a>
            <a href={contactUrl}>
              WhatsApp
              <ArrowUpRight size={16} />
            </a>
          </nav>
        </div>
        <div className="footer-word" aria-hidden="true">
          <span>Fritz.</span>
        </div>
        <div className="footer-base">
          <div className="footer-meta">
            <span>© {new Date().getFullYear()} Fritz. Feito com intenção.</span>
            <div className="footer-privacy tw:flex tw:flex-wrap tw:gap-x-4">
              <PrivacyPolicyLink />
              <PrivacyPreferences />
            </div>
          </div>
          <a
            className="footer-developer"
            href="https://brunomarianosilva.com.br/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="developer-monogram" aria-hidden="true">
              <Image src={developerSignature} alt="" sizes="135px" />
            </span>
            <span>
              Desenvolvido com{' '}
              <svg
                className="developer-heart"
                width="13"
                height="13"
                viewBox="0 0 24 24"
                fill="currentColor"
                role="img"
                aria-label="amor"
              >
                <path d="M12 21s-9-5.5-9-12a5 5 0 0 1 9-3 5 5 0 0 1 9 3c0 6.5-9 12-9 12Z" />
              </svg>{' '}
              por{' '}
              <strong>
                Bruno Mariano <span className="developer-role">| DEV</span>
              </strong>
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}
