export type TopicLocale = 'ro' | 'en';
export type Localized = { ro: string; en: string };

export type CategorySlug =
  | 'visit'
  | 'discover'
  | 'food'
  | 'drink'
  | 'activities'
  | 'itineraries'
  | 'nearby';

export interface TopicSection {
  id: string;
  title: Localized;
  content: Localized;
  image?: string;
}

export interface TopicFaq {
  q: Localized;
  a: Localized;
}

export interface Topic {
  category: CategorySlug;
  slug: string;
  title: Localized;
  description: Localized;
  intro: Localized;
  sections: TopicSection[];
  faq: TopicFaq[];
  related: string[];
  updated: string;
  verifiedNote?: Localized;
}

export interface CategoryMeta {
  slug: CategorySlug;
  label: Localized;
  shortLabel: Localized;
  blurb: Localized;
}

export const CATEGORIES: CategoryMeta[] = [
  {
    slug: 'visit',
    label: { ro: 'Cum să ajungi și informații practice', en: 'Getting here & practical info' },
    shortLabel: { ro: 'Vizitare', en: 'Visit' },
    blurb: {
      ro: 'Cum ajungi la Valea Morilor, intrările, parcarea, programul și accesul pentru toți.',
      en: 'How to reach Valea Morilor, the entrances, parking, opening hours and accessibility.',
    },
  },
  {
    slug: 'discover',
    label: { ro: 'Ce vezi în parc', en: 'What to see in the park' },
    shortLabel: { ro: 'Descoperă', en: 'Discover' },
    blurb: {
      ro: 'Lacul, Scara Cascadelor, statuia Micul Prinț, Teatrul Verde și istoria parcului.',
      en: 'The lake, Cascade Stairs, the Little Prince statue, the Green Theatre and park history.',
    },
  },
  {
    slug: 'food',
    label: { ro: 'Unde mănânci în jurul parcului', en: 'Where to eat around the park' },
    shortLabel: { ro: 'Mâncare', en: 'Food' },
    blurb: {
      ro: 'Restaurante, bucătărie moldovenească, mic dejun, opțiuni pentru familii și vegetarieni.',
      en: 'Restaurants, Moldovan food, breakfast, family-friendly and vegetarian choices.',
    },
  },
  {
    slug: 'drink',
    label: { ro: 'Cafenele, dulciuri și băuturi', en: 'Cafés, sweets & drinks' },
    shortLabel: { ro: 'Băutură', en: 'Drinks' },
    blurb: {
      ro: 'Cafenele, patiserii, înghețată, picnic și o ieșire la vin după plimbare.',
      en: 'Cafés, bakeries, ice cream, picnic supplies and a wine stop after the park.',
    },
  },
  {
    slug: 'activities',
    label: { ro: 'Activități și timp liber', en: 'Activities & things to do' },
    shortLabel: { ro: 'Activități', en: 'Activities' },
    blurb: {
      ro: 'Plajă și apă, bărci, Gradina BeFly, fotografie, alergare și teatrul în aer liber.',
      en: 'Beach & water, boating, the BeFly Garden, photography, running and open-air theatre.',
    },
  },
  {
    slug: 'itineraries',
    label: { ro: 'Trasee și planuri de vizită', en: 'Itineraries & plans' },
    shortLabel: { ro: 'Trasee', en: 'Itineraries' },
    blurb: {
      ro: 'Jumătate de zi, cu copiii, în seară de cuplu, pe ploaie și legătura cu muzeele.',
      en: 'Half-day, with kids, couple’s evening, rainy day and combining with museums.',
    },
  },
  {
    slug: 'nearby',
    label: { ro: 'Împrejurimi și excursii', en: 'Nearby & extensions' },
    shortLabel: { ro: 'Împrejurimi', en: 'Nearby' },
    blurb: {
      ro: 'Muzee, Moldexpo, Dendrarium și legătura cu centrul istoric al Chișinăului.',
      en: 'Museums, Moldexpo, the Dendrarium and links to Chișinău’s historic centre.',
    },
  },
];
