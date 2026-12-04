import { setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { getTopic, topicSlugs } from '@/data/topics';
import TopicPage from '@/components/TopicPage';
import type { TopicLocale } from '@/data/topics';
import PlaceGuide from '@/components/PlaceGuide';
import Footer from '@/components/Footer';
import { getPlace, locales, newPlaces } from '@/data/nearby-places';
import { SITE_CONFIG } from '@/lib/site';
import type { Locale } from '@/lib/site';

type Params = { locale: string; category: string; slug: string };

export function generateStaticParams() {
  const routes = [
    ...topicSlugs(),
    ...newPlaces.map(({ slug }) => ({ category: 'nearby', slug })),
  ];
  return routes.flatMap(({ category, slug }) =>
    (getPlace(category, slug) ? locales : ['ro', 'en']).map((locale) => ({ locale, category, slug })),
  );
}

export async function generateMetadata({ params }: { params: Promise<Params> }) {
  const { locale, category, slug } = await params;
  const place = getPlace(category, slug);
  const topic = getTopic(category, slug);

  if (place && locales.includes(locale as Locale)) {
    const l = locale as Locale;
    const title = place.title[l] + ' · Chișinău';
    return {
      title,
      description: place.highlight[l],
      openGraph: {
        title,
        description: place.highlight[l],
        images: place.photo ? [SITE_CONFIG.baseUrl + place.photo] : [],
      },
    };
  }
  if (!topic || (locale !== 'ro' && locale !== 'en')) return {};
  return { title: topic.title[locale], description: topic.description[locale] };
}

export default async function TopicPageRoute({ params }: { params: Promise<Params> }) {
  const { locale, category, slug } = await params;
  if (!locales.includes(locale as Locale)) notFound();
  setRequestLocale(locale);

  const place = getPlace(category, slug);
  const topic = getTopic(category, slug);
  const hasLegacyContent = topic && (locale === 'ro' || locale === 'en');

  if (place) {
    return (
      <>
        <PlaceGuide place={place} locale={locale as Locale}>
          {hasLegacyContent && <TopicPage topic={topic} locale={locale as TopicLocale} embedded />}
        </PlaceGuide>
        <Footer />
      </>
    );
  }
  if (!hasLegacyContent) notFound();

  return <TopicPage topic={topic} locale={locale as TopicLocale} />;
}
