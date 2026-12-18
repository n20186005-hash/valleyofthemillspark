import { NextIntlClientProvider } from 'next-intl';
import { getMessages, setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { routing } from '@/i18n/routing';
import type { Metadata } from 'next';
import { SITE_CONFIG, LOCALE_INFO } from '@/lib/site';
import HrefLangs from '@/components/HrefLangs';

export { SITE_CONFIG, LOCALE_INFO };

// Only the configured locale segments can render this layout.
export const dynamicParams = false;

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

  return (
    <html lang={info.htmlLang} suppressHydrationWarning>
      <head>
        <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-XXXXXXXXXX" crossOrigin="anonymous" />
        <meta name="google-adsense-account" content="ca-pub-XXXXXXXXXX" />
        <HrefLangs />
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
