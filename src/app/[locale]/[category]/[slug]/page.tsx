import { setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { getTopic, topicSlugs } from '@/data/topics';
import TopicPage from '@/components/TopicPage';
import type { TopicLocale } from '@/data/topics';

export function generateStaticParams() {
  return topicSlugs().flatMap(({ category, slug }) => [
    { locale: 'ro', category, slug },
    { locale: 'en', category, slug },
  ]);
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; category: string; slug: string }>;
}) {
  const { locale, category, slug } = await params;
  const topic = getTopic(category, slug);
  if (!topic) return {};
  const l: TopicLocale = locale === 'ro' || locale === 'en' ? locale : 'en';
  return {
    title: topic.title[l],
    description: topic.description[l],
  };
}

export default async function TopicPageRoute({
  params,
}: {
  params: Promise<{ locale: string; category: string; slug: string }>;
}) {
  const { locale, category, slug } = await params;
  setRequestLocale(locale);

  const topic = getTopic(category, slug);
  if (!topic) notFound();

  const l: TopicLocale | null =
    locale === 'ro' || locale === 'en' ? locale : null;
  if (!l) notFound();

  return <TopicPage topic={topic} locale={l} />;
}
