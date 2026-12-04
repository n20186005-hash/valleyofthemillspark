'use client';

import { usePathname } from 'next/navigation';
import { SITE_CONFIG } from '@/lib/site';
import { getPlace } from '@/data/nearby-places';

const TOPIC_RE = /^\/(ro|en|zh)\/(visit|discover|food|drink|activities|itineraries|nearby)\/([^/]+)\/?$/;

export default function HrefLangs() {
  const pathname = usePathname() || '/ro';
  const make = (locale: string) =>
    SITE_CONFIG.baseUrl + pathname.replace(/^\/(ro|en|zh)(?=\/|$)/, `/${locale}`);
  const match = TOPIC_RE.exec(pathname);
  const alt = match && !getPlace(match[2], match[3]) ? ['ro', 'en'] : ['ro', 'en', 'zh'];
  const canonical = SITE_CONFIG.baseUrl + pathname;

  return (
    <>
      <link rel="canonical" href={canonical} />
      {alt.map((loc) => (
        <link key={loc} rel="alternate" hrefLang={loc} href={make(loc)} />
      ))}
      <link rel="alternate" hrefLang="x-default" href={make('ro')} />
      <meta property="og:url" content={canonical} />
    </>
  );
}
