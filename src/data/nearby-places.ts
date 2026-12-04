import data from './nearby-places.json';
import type { Locale } from '@/lib/site';

type Text = Record<Locale, string>;

export type PlaceKind = 'facade' | 'show' | 'street' | 'market' | 'park' | 'garden' | 'museum' | 'memorial' | 'church';

export interface NearbyPlace {
  slug: string;
  kind: string;
  title: Text;
  highlight: Text;
  detail?: Text;
  walk?: Text;
  photoTip?: Text;
  management?: Text;
  hours?: Text;
  admission?: Text;
  arrival?: Text;
  managementSource?: string;
  address: string;
  operator?: string;
  coordinates?: number[];
  placeId?: string;
  source: string;
  sourceRo?: string;
  visit?: string;
  visitRo?: string;
  tickets?: string;
  photo?: string;
  photoSource?: string;
  photoCredit?: string;
  photoSize?: number[];
}

export const newPlaces: NearbyPlace[] = data.new;
export const existingPlaces: NearbyPlace[] = data.existing;
export const nearbyPlaces = [...existingPlaces.slice(0, 8), ...newPlaces];

export const nearbyLabel: Text = {
  ro: 'Obiective în apropiere',
  en: 'Nearby attractions',
  zh: '周边游览',
};

export const locales = ['ro', 'en', 'zh'] as const;

export function getPlace(category: string, slug: string) {
  if (category === 'nearby') return nearbyPlaces.find((place) => place.slug === slug);
  if (category === 'discover') return existingPlaces.slice(8).find((place) => place.slug === slug);
}

export function placeMap(place: NearbyPlace) {
  const query = [place.title.ro, place.address, 'Chișinău, Moldova'].join(', ');
  const params = new URLSearchParams({ api: '1', query });
  return `https://www.google.com/maps/search/?${params}`;
}

export function placeUrl(locale: Locale, place: NearbyPlace) {
  const category = existingPlaces.slice(8).includes(place) ? 'discover' : 'nearby';
  return `/${locale}/${category}/${place.slug}`;
}
