import { NextIntlClientProvider } from 'next-intl';
import { getMessages, setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { routing } from '@/i18n/routing';
import type { Metadata } from 'next';
import { SITE_CONFIG, LOCALE_INFO } from '@/lib/site';
import HrefLangs from '@/components/HrefLangs';

export { SITE_CONFIG, LOCALE_INFO };

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const info = LOCALE_INFO[locale] || LOCALE_INFO.ro;

  return {
    title: info.titleTemplate,
    description: info.descTemplate,
    openGraph: {
      title: info.ogTitle,
      description: info.ogDesc,
      siteName: info.fullName,
      locale: info.ogLocale,
      type: 'website',
      images: [
        {
          url: SITE_CONFIG.heroImage,
          width: 1920,
          height: 1080,
          alt: `${info.fullName} - Main view in ${info.city}, ${info.country}`,
        },
      ],
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!routing.locales.includes(locale as any)) {
    notFound();
  }

  setRequestLocale(locale);
  const messages = await getMessages();
  const info = LOCALE_INFO[locale] || LOCALE_INFO.ro;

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

  const faqQ1 =
    locale === 'zh'
      ? '风车谷公园位于哪里？'
      : locale === 'ro'
        ? 'Unde se află Parcul „Valea Morilor”?'
        : 'Where is Valley of the Mills Park located?';
  const faqA1 =
    locale === 'zh'
      ? '风车谷公园（Parcul „Valea Morilor”）位于摩尔多瓦共和国基希讷乌直辖市基希讷乌市，地址为 Strada Grigore Alexandrescu。'
      : locale === 'ro'
        ? 'Parcul „Valea Morilor” se află în Chișinău, Municipiul Chișinău, Republica Moldova, la adresa Strada Grigore Alexandrescu.'
        : 'Valley of the Mills Park (Parcul „Valea Morilor”) is located in Chișinău, Chișinău Municipality, Moldova, at Strada Grigore Alexandrescu.';

  const faqQ2 =
    locale === 'zh'
      ? '参观风车谷公园是否免费？'
      : locale === 'ro'
        ? 'Vizitarea Parculului „Valea Morilor” este gratuită?'
        : "Is Mills' Valley Park free to visit?";
  const faqA2 =
    locale === 'zh'
      ? '是的，风车谷公园为公共开放空间，全年免费对公众开放，入园无需购票。'
      : locale === 'ro'
        ? 'Da, Parcul „Valea Morilor” este un spațiu public și poate fi vizitat gratuit pe tot parcursul anului.'
        : 'Yes, Valley of the Mills Park is a public space and is free to visit year-round.';

  const faqQ3 =
    locale === 'zh'
      ? '风车谷公园附近有哪些主要景点？'
      : locale === 'ro'
        ? 'Ce atracții se află în apropierea Parcului „Valea Morilor”?'
        : 'What are the main attractions near Valley of the Mills Park?';
  const faqA3 =
    locale === 'zh'
      ? `风车谷公园周边可便捷前往斯特凡大帝中央公园（${SITE_CONFIG.nearbyLandmark1.en}）及基希讷乌树木园（${SITE_CONFIG.nearbyLandmark2.en}）等代表性景点。`
      : locale === 'ro'
        ? `În apropierea Parcului „Valea Morilor” se pot explora cu ușurință ${SITE_CONFIG.nearbyLandmark1.ro} și ${SITE_CONFIG.nearbyLandmark2.ro}, printre alte obiective emblematice.`
        : `When visiting Valley of the Mills Park, visitors can easily explore surrounding landmarks including ${SITE_CONFIG.nearbyLandmark1.en} and ${SITE_CONFIG.nearbyLandmark2.en}.`;

  const faqPageSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: faqQ1,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faqA1,
        },
      },
      {
        '@type': 'Question',
        name: faqQ2,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faqA2,
        },
      },
      {
        '@type': 'Question',
        name: faqQ3,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faqA3,
        },
      },
    ],
  };

  return (
    <html lang={info.htmlLang} suppressHydrationWarning>
      <head>
        <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-XXXXXXXXXX" crossOrigin="anonymous" />
        <meta name="google-adsense-account" content="ca-pub-XXXXXXXXXX" />
        <HrefLangs />
        <meta property="og:image" content={SITE_CONFIG.heroImage} />
        <meta property="og:image:alt" content={`${info.fullName} in ${info.city}`} />
        <meta property="og:image:width" content="1920" />
        <meta property="og:image:height" content="1080" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(touristAttractionSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqPageSchema) }}
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var theme = localStorage.getItem('theme');
                  if (theme === 'dark') {
                    document.documentElement.setAttribute('data-theme', 'dark');
                  }
                } catch(e) {}
              })();
            `,
          }}
        />
      </head>
      <body className="min-h-screen">
        <NextIntlClientProvider messages={messages}>
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
