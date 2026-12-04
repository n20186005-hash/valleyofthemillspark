'use client';

import { useTranslations } from 'next-intl';
import { getPlace, nearbyLabel, newPlaces, placeUrl } from '@/data/nearby-places';
import { CATEGORIES, allTopics } from '@/data/topics';
import type { CategorySlug, TopicLocale } from '@/data/topics';

// Four direct entry points highlighted on the homepage first screen.
const ENTRY_SLUGS = [
  'getting-here',
  'entrances-map',
  'restaurants-near-valea-morilor',
  'half-day',
];

function findTopic(slug: string) {
  return allTopics.find((t) => t.slug === slug);
}

export default function TopicLinks({ locale }: { locale: TopicLocale | 'zh' }) {
  const t = useTranslations('topicLinks');
  // Topic articles are published in Romanian and English only.
  const topicLocale: TopicLocale = locale === 'zh' ? 'en' : locale;

  const entries = ENTRY_SLUGS.map((slug) => findTopic(slug)).filter(Boolean);

  return (
    <section className="mx-auto max-w-6xl px-4 py-12 md:py-16">
      <h2 className="text-center font-display text-3xl font-semibold text-nature-800">
        {t('heading')}
      </h2>
      <p className="mx-auto mt-3 max-w-2xl text-center text-text-secondary">
        {t('subheading')}
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {entries.map((topic) => (
          <a
            key={topic!.slug}
            href={`/${topicLocale}/${topic!.category}/${topic!.slug}`}
            className="flex flex-col rounded-xl border border-sand-200 bg-card-bg p-5 text-left shadow-sm transition hover:border-water-500 hover:shadow-md"
          >
            <span className="font-display text-lg font-semibold text-nature-800">
              {topic!.title[topicLocale]}
            </span>
            <span className="mt-2 text-sm text-text-secondary">
              {topic!.intro[topicLocale].length > 90
                ? topic!.intro[topicLocale].slice(0, 90) + '…'
                : topic!.intro[topicLocale]}
            </span>
          </a>
        ))}
      </div>

      <section className="mt-8">
        <h3 className="font-display text-xl font-semibold text-nature-700">{nearbyLabel[locale]}</h3>
        <ul className="mt-3 grid gap-3 sm:grid-cols-3">
          {newPlaces.filter((place) => ['city-hall', 'organ-hall', 'ion-doina-monument'].includes(place.slug)).map((place) => (
            <li key={place.slug}>
              <a href={placeUrl(locale, place)} className="block h-full rounded-xl border border-sand-200 bg-card-bg p-4 font-semibold text-nature-800 shadow-sm hover:border-water-500">
                {place.title[locale]}
              </a>
            </li>
          ))}
        </ul>
        <a href={`/${locale}/nearby`} className="mt-4 inline-block font-medium text-water-600 hover:underline">
          {{ ro: 'Toate obiectivele din apropiere', en: 'See all nearby attractions', zh: '查看全部周边景点' }[locale]}
        </a>
      </section>

      <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {CATEGORIES.map((cat) => {
          const topics = allTopics.filter(
            (tp) => tp.category === (cat.slug as CategorySlug),
          );
          return (
            <div key={cat.slug}>
              <h3 className="font-display text-xl font-semibold text-nature-700">
                {cat.label[topicLocale]}
              </h3>
              <ul className="mt-3 space-y-2">
                {topics.map((tp) => (
                  <li key={tp.slug}>
                    <a
                      href={`/${getPlace(tp.category, tp.slug) ? locale : topicLocale}/${tp.category}/${tp.slug}`}
                      className="text-water-600 hover:text-water-700 hover:underline"
                    >
                      {getPlace(tp.category, tp.slug)?.title[locale] ?? tp.title[topicLocale]}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </section>
  );
}
