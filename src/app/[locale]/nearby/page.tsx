import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import Footer from '@/components/Footer';
import { locales, nearbyLabel, nearbyPlaces, placeUrl } from '@/data/nearby-places';
import { advice, text } from '@/data/visit-advice';
import type { PlaceKind } from '@/data/nearby-places';
import type { Locale } from '@/lib/site';

const intro = text(
  'Leagă plimbarea la Valea Morilor de muzeele, clădirile istorice și parcurile din Chișinău.',
  'Pair a walk at Valea Morilor with the museums, historic buildings and parks of Chișinău.',
  '从风车谷公园出发，串游基希讷乌的博物馆、历史建筑与其他公园。',
);

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!locales.includes(locale)) return {};
  return { title: nearbyLabel[locale] + ' · Valea Morilor', description: intro[locale] };
}

export default async function NearbyDirectory({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  if (!locales.includes(locale)) notFound();
  setRequestLocale(locale);
  return (
    <>
      <main className="mx-auto max-w-6xl px-4 py-12">
        <a href={`/${locale}`} className="text-water-700 underline">{text('Pagina principală', 'Home', '首页')[locale]}</a>
        <h1 className="mt-3 font-display text-4xl font-semibold text-nature-800">{nearbyLabel[locale]}</h1>
        <p className="mt-3 text-text-secondary">{intro[locale]}</p>
        <nav className="mt-4 flex gap-4 text-sm" aria-label={text('Limba', 'Language', '语言')[locale]}>
          {locales.map((lang) => <a className="text-water-700 underline" key={lang} href={`/${lang}/nearby`} hrefLang={lang} aria-current={locale === lang ? 'page' : undefined}>{{ ro: 'Română', en: 'English', zh: '简体中文' }[lang]}</a>)}
        </nav>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {nearbyPlaces.map((place) => (
            <li key={place.slug}>
              <a href={placeUrl(locale, place)} className="block h-full rounded-xl border border-sand-200 bg-card-bg p-5 shadow-sm hover:border-water-500">
                <h2 className="font-display text-lg font-semibold text-nature-800">{place.title[locale]}</h2>
                <p className="mt-2 text-sm text-text-secondary">{advice[place.kind as PlaceKind].type[locale]} · {place.address}</p>
              </a>
            </li>
          ))}
        </ul>
      </main>
      <Footer />
    </>
  );
}
