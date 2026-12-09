import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { sans, accent } from '@/styles/fonts';
import Experience from '@/components/layout/site-experience';
import { Header } from '@/components/layout/header/header';
import { Footer } from '@/components/layout/footer/footer';
import { ConsentManager } from '@/components/analytics/consent';
import { siteMetadata } from '@/config/metadata';
import { BusinessSchema } from '@/components/seo-business-schema';
import { AnchorNavigation } from '@/components/layout/anchor-navigation';
import WhatsAppIcon from '@/components/ui/icons';
import { whatsappUrl } from '@/config/contact';
import '@/styles/globals.css';
import '@/styles/site.css';

export const viewport: Viewport = { themeColor: '#13213d' };
export const metadata: Metadata = siteMetadata;
export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR" className={`${sans.variable} ${accent.variable}`}>
      <body>
        <BusinessSchema />
        <a href="#conteudo" className="skip">
          Pular para o conteúdo
        </a>
        <Experience>
          <Header />
          {children}
          <Footer />
          <a
            className="floating-contact"
            href={whatsappUrl()}
            aria-label="Conversar com o Fritz pelo WhatsApp"
            data-track-contact="flutuante whatsapp"
          >
            <WhatsAppIcon size={29} />
          </a>
        </Experience>
        <AnchorNavigation />
        <ConsentManager />
      </body>
    </html>
  );
}
