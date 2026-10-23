import type { MetadataRoute } from 'next';
import { SITE_CONFIG } from '@/lib/site';
import { topicSlugs } from '@/data/topics';

const BASE = SITE_CONFIG.baseUrl;
const LEGAL = ['privacy-policy', 'terms-of-service', 'cookie-settings'];

export default function sitemap(): MetadataRoute.Sitemap {
  const langs = ['ro', 'en', 'zh'] as const;

  const homeLangs: Record<string, string> = {
    'ro-RO': `${BASE}/ro`,
    'en-US': `${BASE}/en`,
    'zh-CN': `${BASE}/zh`,
    'x-default': `${BASE}/ro`,
  };

  const entries: MetadataRoute.Sitemap = [];

  // Home pages (all three languages).
  langs.forEach((loc) => {
    entries.push({ url: `${BASE}/${loc}`, alternates: { languages: homeLangs } });
  });

  // Legal pages (all three languages).
  LEGAL.forEach((page) => {
    const langsMap: Record<string, string> = {
      'x-default': `${BASE}/ro/${page}`,
    };
    langs.forEach((loc) => {
      const code = loc === 'ro' ? 'ro-RO' : loc === 'en' ? 'en-US' : 'zh-CN';
      langsMap[code] = `${BASE}/${loc}/${page}`;
    });
    langs.forEach((loc) => {
      entries.push({
        url: `${BASE}/${loc}/${page}`,
        alternates: { languages: langsMap },
      });
    });
  });

  // Topic guide articles (published in Romanian and English only).
  // x-default points to the Romanian version.
  topicSlugs().forEach(({ category, slug }) => {
    const ro = `${BASE}/ro/${category}/${slug}`;
    const en = `${BASE}/en/${category}/${slug}`;
    const langsMap: Record<string, string> = {
      'ro-RO': ro,
      'en-US': en,
      'x-default': ro,
    };
    entries.push({ url: ro, alternates: { languages: langsMap } });
    entries.push({ url: en, alternates: { languages: langsMap } });
  });

  return entries;
}
