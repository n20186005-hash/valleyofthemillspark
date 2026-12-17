// Central site configuration and locale metadata for valleyofthemillspark.com.
// Single source of truth for facts, names, coordinates and per-locale SEO info.

export const SITE_CONFIG = {
  domain: 'valleyofthemillspark.com',
  baseUrl: 'https://valleyofthemillspark.com',
  heroImage: 'https://valleyofthemillspark.com/gallery/valley-of-the-mills-park-1.jpg',
  latitude: 47.0185658,
  longitude: 28.8193709,
  mapsShareUrl: 'https://maps.app.goo.gl/nLipr7g9VhagY7TQA',
  mapsEmbedSrc:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4838.101444181921!2d28.819370899999996!3d47.0185658!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x40c97dd38906c799%3A0x76d700055d8f840e!2sValley%20of%20the%20Mills%20Park!5e1!3m2!1sro!2s!4v1787901367459!5m2!1sro!2s',
  govtTourismUrl: 'https://turism.gov.md/',
  countryCode: 'MD',
  postalCode: 'MD-2012',
  streetAddress: 'Strada Grigore Alexandrescu',
  // Google rating snapshot (verify against Google Maps before publishing).
  rating: '4.8',
  reviewCount: '16,765',
  ratingValue: 4.8,
  reviewCountValue: 16765,
  ratingAsOf: 'October 2026',
  // Independent, non-official project name used in footer / legal pages.
  projectName: {
    ro: 'Proiectul Ghid Independent Valea Morilor',
    en: 'Valea Morilor Independent Visitor Guide Project',
    zh: '风车谷公园独立游客指南项目',
  },
  nearbyLandmark1: {
    ro: 'Parcul „Ștefan cel Mare și Sfânt”',
    en: 'Ștefan cel Mare Central Park',
    zh: '斯特凡大帝中央公园',
  },
  // Dendrarium is in the Buiucani sector, closer to Valea Morilor than the
  // National Botanical Garden (which is in Botanica, on the far side of the city).
  nearbyLandmark2: {
    ro: 'Dendrariumul din Chișinău',
    en: 'Chișinău Dendrarium',
    zh: '基希讷乌树木园',
  },
};

export type Locale = 'ro' | 'en' | 'zh';

export const LOCALE_INFO: Record<
  string,
  {
    ogLocale: string;
    htmlLang: string;
    fullName: string;
    shortName: string;
    city: string;
    state: string;
    country: string;
    titleTemplate: string;
    descTemplate: string;
    ogTitle: string;
    ogDesc: string;
    alternateName2: string;
  }
> = {
  ro: {
    ogLocale: 'ro_RO',
    htmlLang: 'ro',
    fullName: 'Parcul „Valea Morilor”',
    shortName: 'Valea Morilor',
    city: 'Chișinău',
    state: 'Municipiul Chișinău',
    country: 'Republica Moldova',
    titleTemplate: 'Parcul Valea Morilor din Chișinău – lac, scări și intrări',
    descTemplate: 'Turul lacului are circa 2,5 km. Află pe unde intri în Parcul Valea Morilor, cum vezi Scara Cascadelor de pe mal și ce să verifici dacă vii cu mașina.',
    ogTitle: 'Parcul Valea Morilor din Chișinău – lac, scări și intrări',
    ogDesc: 'Turul lacului are circa 2,5 km. Află pe unde intri în Parcul Valea Morilor, cum vezi Scara Cascadelor de pe mal și ce să verifici dacă vii cu mașina.',
    alternateName2: 'Chișinău Parcul „Valea Morilor”',
  },
  en: {
    ogLocale: 'en_US',
    htmlLang: 'en',
    fullName: 'Valea Morilor Park',
    shortName: 'Valea Morilor',
    city: 'Chișinău',
    state: 'Chișinău Municipality',
    country: 'Moldova',
    titleTemplate: 'Valea Morilor Park, Chișinău – Lake Walk, Stairs & Entrances',
    descTemplate: 'Walk the 2.5 km lake loop at Valea Morilor Park, see the Cascade Stairs from the shore and choose an entrance. Check slopes and parking before you set out.',
    ogTitle: 'Valea Morilor Park, Chișinău – Lake Walk, Stairs & Entrances',
    ogDesc: 'Walk the 2.5 km lake loop at Valea Morilor Park, see the Cascade Stairs from the shore and choose an entrance. Check slopes and parking before you set out.',
    alternateName2: 'Chișinău Valea Morilor Park',
  },
  zh: {
    ogLocale: 'zh_CN',
    htmlLang: 'zh-CN',
    fullName: '风车谷公园',
    shortName: '风车谷',
    city: '基希讷乌',
    state: '基希讷乌直辖市',
    country: '摩尔多瓦共和国',
    titleTemplate: '基希讷乌风车谷公园 Valea Morilor｜环湖步道、阶梯与入口',
    descTemplate: '风车谷公园环湖一圈约 2.5 公里。了解怎样从湖边看瀑布阶梯、推童车前先核对哪侧入口，以及开车到访时如何安排停车和会合。',
    ogTitle: '基希讷乌风车谷公园 Valea Morilor｜环湖步道、阶梯与入口',
    ogDesc: '风车谷公园环湖一圈约 2.5 公里。了解怎样从湖边看瀑布阶梯、推童车前先核对哪侧入口，以及开车到访时如何安排停车和会合。',
    alternateName2: '基希讷乌风车谷公园',
  },
};

// Topic pages are published in Romanian and English only (per SEO plan).
export const TOPIC_LOCALES: Locale[] = ['ro', 'en'];

export function localeHomeUrl(locale: string): string {
  return `${SITE_CONFIG.baseUrl}/${locale}`;
}

// Build hreflang alternates for a topic page (ro + en only, x-default -> ro).
export function topicAlternates(category: string, slug: string) {
  const ro = `${SITE_CONFIG.baseUrl}/ro/${category}/${slug}`;
  const en = `${SITE_CONFIG.baseUrl}/en/${category}/${slug}`;
  return {
    ro,
    en,
    'x-default': ro,
  };
}
