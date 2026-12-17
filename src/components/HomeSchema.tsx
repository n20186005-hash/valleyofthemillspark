import { getTranslations } from 'next-intl/server';
import { LOCALE_INFO, SITE_CONFIG } from '@/lib/site';

export default async function HomeSchema({ locale }: { locale: string }) {
  const info = LOCALE_INFO[locale];
  const touristAttractionSchema = {
    '@context': 'https://schema.org',
    '@type': 'TouristAttraction',
    '@id': `${SITE_CONFIG.baseUrl}/#attraction`,
    name: info.fullName,
    alternateName: [info.shortName, info.alternateName2, 'Parcul „Valea Morilor”', 'Valley of the Mills Park'],
    description: info.ogDesc,
    url: SITE_CONFIG.baseUrl,
    image: [SITE_CONFIG.heroImage],
    isAccessibleForFree: true,
    address: {
      '@type': 'PostalAddress',
      streetAddress: SITE_CONFIG.streetAddress,
      addressLocality: info.city,
      addressRegion: info.state,
      postalCode: SITE_CONFIG.postalCode,
      addressCountry: SITE_CONFIG.countryCode,
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: SITE_CONFIG.latitude,
      longitude: SITE_CONFIG.longitude,
    },
    hasMap: SITE_CONFIG.mapsShareUrl,
    sameAs: [SITE_CONFIG.mapsShareUrl, SITE_CONFIG.govtTourismUrl],
  };

  const t = await getTranslations({ locale, namespace: 'faq' });
  const items: { q: string; a: string }[] = t.raw('items');
  const faqPageSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map(({ q, a }) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text: a },
    })),
  };

  return (
    <>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(touristAttractionSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqPageSchema) }}
        />
    </>
  );
}
