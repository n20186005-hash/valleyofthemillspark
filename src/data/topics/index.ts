import { Topic, CategorySlug } from './types';
import { visitTopics } from './visit';
import { discoverTopics } from './discover';
import { activitiesTopics } from './activities';
import { foodTopics } from './food';
import { drinkTopics } from './drink';
import { itinerariesTopics } from './itineraries';
import { nearbyTopics } from './nearby';
import { CATEGORIES } from './types';

export { CATEGORIES };
export type { Topic, CategorySlug, Localized, TopicSection, TopicFaq, TopicLocale } from './types';

export const allTopics: Topic[] = [
  ...visitTopics,
  ...discoverTopics,
  ...activitiesTopics,
  ...foodTopics,
  ...drinkTopics,
  ...itinerariesTopics,
  ...nearbyTopics,
];

export function getTopic(category: string, slug: string): Topic | undefined {
  return allTopics.find((t) => t.category === category && t.slug === slug);
}

export function topicsByCategory(category: CategorySlug): Topic[] {
  return allTopics.filter((t) => t.category === category);
}

export function topicExists(category: string, slug: string): boolean {
  return allTopics.some((t) => t.category === category && t.slug === slug);
}

export function topicSlugs(): { category: string; slug: string }[] {
  return allTopics.map((t) => ({ category: t.category, slug: t.slug }));
}

export function getCategoryMeta(category: string) {
  return CATEGORIES.find((c) => c.slug === category);
}

export function getRelatedTopics(topic: Topic): Topic[] {
  return topic.related
    .map((slug) => allTopics.find((t) => t.slug === slug))
    .filter((t): t is Topic => Boolean(t));
}
