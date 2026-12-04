import type { MetadataRoute } from 'next';
import { SITE_CONFIG } from '@/lib/site';
import { topicSlugs } from '@/data/topics';
import { getPlace, newPlaces } from '@/data/nearby-places';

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

  const routes = [
    { path: 'nearby', multilingual: true },
    ...topicSlugs().map(({ category, slug }) => ({
      path: `${category}/${slug}`,
      multilingual: Boolean(getPlace(category, slug)),
    })),
    ...newPlaces.map(({ slug }) => ({ path: `nearby/${slug}`, multilingual: true })),
  ];

  routes.forEach(({ path, multilingual }) => {
    const url = (locale: string) => `${BASE}/${locale}/${path}`;
    const languages: Record<string, string> = { ro: url('ro'), en: url('en'), 'x-default': url('ro') };
    if (multilingual) languages.zh = url('zh');
    (multilingual ? langs : ['ro', 'en']).forEach((locale) => {
      entries.push({ url: url(locale), alternates: { languages } });
    });
  });

  return entries;
}
