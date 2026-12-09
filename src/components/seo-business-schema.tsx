import { serviceCatalog } from '@/sections/home/services/services.content';
import { site } from '@/config/site';
import { contact } from '@/config/contact';
import socialImage from '@/assets/images/shared/fritz/social-share.jpg';
import logo from '@/assets/images/shared/fritz/fritz-mark.png';
import { serviceAreaNames } from '@/content/service-areas';
import { googleReviews } from '@/content/google-reviews';

export function BusinessSchema() {
  const imageUrl = new URL(socialImage.src, site.url).href;
  const business = {
    '@type': 'LocalBusiness',
    '@id': `${site.url}/#fritz`,
    name: site.name,
    description: site.description,
    url: site.url,
    image: imageUrl,
    mainEntityOfPage: { '@id': `${site.url}/#webpage` },
    logo: new URL(logo.src, site.url).href,
    telephone: `+${contact.whatsappNumber}`,
    sameAs: [contact.instagram, googleReviews.profile],
    areaServed: serviceAreaNames.map((name) => ({
      '@type': 'City',
      name,
      containedInPlace: { '@type': 'State', name: 'Santa Catarina' },
    })),
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Serviços Fritz',
      itemListElement: serviceCatalog.map((name) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name },
      })),
    },
  };
  const data = {
    '@context': 'https://schema.org',
    '@graph': [
      business,
      {
        '@type': 'WebSite',
        '@id': `${site.url}/#website`,
        url: site.url,
        name: site.name,
        alternateName: 'Fritz',
        inLanguage: 'pt-BR',
        publisher: { '@id': `${site.url}/#fritz` },
      },
      {
        '@type': 'WebPage',
        '@id': `${site.url}/#webpage`,
        url: site.url,
        name: site.title,
        description: site.description,
        inLanguage: 'pt-BR',
        mainEntity: { '@id': `${site.url}/#fritz` },
        isPartOf: { '@id': `${site.url}/#website` },
        primaryImageOfPage: {
          '@type': 'ImageObject',
          url: imageUrl,
          width: socialImage.width,
          height: socialImage.height,
          caption: 'Fritz — Higienização de estofados em Joinville e região',
        },
      },
    ],
  };
  return (
    <script
      type="application/ld+json"
      // biome-ignore lint/security/noDangerouslySetInnerHtml: JSON-LD contains only trusted configuration and escapes HTML delimiters.
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, '\u003c'),
      }}
    />
  );
}
