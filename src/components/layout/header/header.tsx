import HeaderStatus from './header-status';
import WhatsAppIcon from '@/components/ui/icons';
import { Brand as BrandLogo } from '@/components/layout/header/brand';
import { whatsappUrl } from '@/config/contact';
const contactUrl = whatsappUrl();

const navigation = [
  { href: '/#servicos', label: 'Serviços' },
  { href: '/#sobre', label: 'Sobre o Fritz' },
  { href: '/#como-funciona', label: 'Como funciona' },
  { href: '/#avaliacoes', label: 'Avaliações' },
  { href: '/#duvidas', label: 'Dúvidas' },
  { href: '/#contato', label: 'Contato' },
];

export function Header() {
  return (
    <header className="header">
      <div className="header-inner">
        <BrandLogo />
        <nav aria-label="Navegação principal">
          {navigation.map(({ href, label }) => (
            <a key={href} href={href}>
              {label}
            </a>
          ))}
        </nav>
        <a className="header-cta" href={contactUrl}>
          Solicitar orçamento{' '}
          <span className="cta-whatsapp">
            <WhatsAppIcon size={17} />
          </span>
        </a>
        <button
          type="button"
          className="menu-toggle"
          aria-label="Abrir menu"
          aria-expanded="false"
          aria-controls="mobile-menu"
        >
          <span />
          <span />
        </button>
        <nav
          id="mobile-menu"
          className="mobile-menu"
          aria-label="Navegação mobile"
          inert
        >
          {navigation.map(({ href, label }) => (
            <a key={href} href={href}>
              {label}
            </a>
          ))}
          <a href={contactUrl}>
            Solicitar orçamento <WhatsAppIcon size={18} />
          </a>
          <small>Cuidado com a sua casa.</small>
        </nav>
      </div>
      <HeaderStatus />
    </header>
  );
}

import './header.css';
