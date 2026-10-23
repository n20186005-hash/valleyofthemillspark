'use client';

import { usePathname } from 'next/navigation';
import { SITE_CONFIG } from '@/lib/site';

const TOPIC_RE = /^\/(ro|en|zh)\/(visit|discover|food|drink|activities|itineraries|nearby)\//;

// Renders canonical + hreflang links based on the real pathname.
// Topic guide articles exist only in Romanian and English, so their hreflang
// set is limited to ro/en with x-default -> ro.
export default function HrefLangs() {
  const pathname = usePathname() || '/ro';
  const seg = pathname.split('/')[1];
  const locale = seg === 'en' || seg === 'zh' ? seg : 'ro';

  const make = (loc: string) =>
    SITE_CONFIG.baseUrl +
    (loc === 'ro'
      ? pathname
      : pathname.replace(/^\/(ro|en|zh)/, `/${loc}`));

  const isTopic = TOPIC_RE.test(pathname);
  const alt = isTopic ? ['ro', 'en'] : ['ro', 'en', 'zh'];
  const canonical = make(locale);

  return (
    <>
      <link rel="canonical" href={canonical} />
      {alt.map((loc) => (
        <link key={loc} rel="alternate" hreflang={loc} href={make(loc)} />
      ))}
      <link rel="alternate" hreflang="x-default" href={make('ro')} />
      <meta property="og:url" content={canonical} />
    </>
  );
}
