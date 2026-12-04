import { SITE_CONFIG } from '@/lib/site';
import { getCategoryMeta, getRelatedTopics, CATEGORIES } from '@/data/topics';
import type { Topic, TopicLocale } from '@/data/topics';

function buildBreadcrumb(locale: TopicLocale, topic: Topic) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: locale === 'ro' ? 'Pagina principală' : 'Home',
        item: `${SITE_CONFIG.baseUrl}/${locale}`,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: topic.title[locale],
        item: `${SITE_CONFIG.baseUrl}/${locale}/${topic.category}/${topic.slug}`,
      },
    ],
  };
}

function buildFaq(locale: TopicLocale, topic: Topic) {
  if (topic.faq.length === 0) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: topic.faq.map((f) => ({
      '@type': 'Question',
      name: f.q[locale],
      acceptedAnswer: { '@type': 'Answer', text: f.a[locale] },
    })),
  };
}

function buildWebPage(locale: TopicLocale, topic: Topic) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: topic.title[locale],
    description: topic.description[locale],
    inLanguage: locale === 'ro' ? 'ro-RO' : 'en-US',
    about: { '@id': `${SITE_CONFIG.baseUrl}/#attraction` },
    breadcrumb: buildBreadcrumb(locale, topic),
  };
}

export default function TopicPage({ topic, locale, embedded = false }: {
  topic: Topic;
  locale: TopicLocale;
  embedded?: boolean;
}) {
  const Container = embedded ? 'div' : 'main';
  const category = getCategoryMeta(topic.category);
  const related = getRelatedTopics(topic);
  const l = locale;
  const homeLabel = l === 'ro' ? 'Pagina principală' : 'Home';

  const jsonLd = [
    buildWebPage(l, topic),
    buildBreadcrumb(l, topic),
    buildFaq(l, topic),
  ].filter(Boolean);

  return (
    <Container className={embedded ? undefined : "px-4 py-10 md:py-14"}>
      <div className="mx-auto max-w-3xl">
        {category && !embedded && (
          <a
            href={topic.category === "nearby" ? `/${l}/nearby` : `/${l}`}
            className="text-sm font-medium uppercase tracking-wide text-water-600 hover:text-water-700"
          >
            {homeLabel} · {category.shortLabel[l]}
          </a>
        )}

        {embedded ? (
          <h2 className="mt-10 font-display text-2xl font-semibold text-nature-700">
            {l === 'ro' ? 'Mai multe despre vizită' : 'More about the visit'}
          </h2>
        ) : (
        <h1 className="mt-3 font-display text-3xl font-semibold text-nature-800 md:text-4xl">
          {topic.title[l]}
        </h1>

        )}

        <p className="mt-4 text-lg leading-relaxed text-text-secondary">
          {topic.intro[l]}
        </p>

        {topic.verifiedNote && !embedded && (
          <p className="mt-4 rounded-lg border border-sand-200 bg-sand-100 px-4 py-3 text-sm text-text-secondary">
            {topic.verifiedNote[l]}
          </p>
        )}

        {!embedded && <nav aria-label="categories" className="mt-6 flex flex-wrap gap-2">
          {CATEGORIES.map((c) => (
            <span
              key={c.slug}
              className={`rounded-full px-3 py-1 text-xs font-medium ${
                c.slug === topic.category
                  ? 'bg-nature-600 text-white'
                  : 'bg-sand-100 text-nature-700'
              }`}
            >
              {c.shortLabel[l]}
            </span>
          ))}
        </nav>}

        <article className="mt-8 space-y-8">
          {topic.sections.map((s) => (
            <section key={s.id}>
              <h2
                id={s.id}
                className="font-display text-2xl font-semibold text-nature-700"
              >
                {s.title[l]}
              </h2>
              <p className="mt-3 leading-relaxed text-text-secondary">
                {s.content[l]}
              </p>
            </section>
          ))}
        </article>

        {topic.faq.length > 0 && (
          <section className="mt-10">
            <h2 className="font-display text-2xl font-semibold text-nature-700">
              {l === 'ro' ? 'Întrebări frecvente' : 'Frequently asked questions'}
            </h2>
            <div className="mt-4 divide-y divide-sand-200 rounded-lg border border-sand-200 bg-card-bg">
              {topic.faq.map((f, i) => (
                <details key={i} className="group p-4">
                  <summary className="cursor-pointer font-medium text-nature-800 marker:text-water-600">
                    {f.q[l]}
                  </summary>
                  <p className="mt-2 leading-relaxed text-text-secondary">
                    {f.a[l]}
                  </p>
                </details>
              ))}
            </div>
          </section>
        )}

        {related.length > 0 && (
          <section className="mt-10">
            <h2 className="font-display text-2xl font-semibold text-nature-700">
              {l === 'ro' ? 'Citește și' : 'Read also'}
            </h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {related.map((r) => (
                <li key={r.slug}>
                  <a
                    href={`/${l}/${r.category}/${r.slug}`}
                    className="block rounded-lg border border-sand-200 bg-card-bg px-4 py-3 text-nature-700 transition hover:border-water-500 hover:text-water-700"
                  >
                    {r.title[l]}
                  </a>
                </li>
              ))}
            </ul>
          </section>
        )}

        {!embedded && <p className="mt-10 border-t border-sand-200 pt-6 text-sm text-text-muted">
          {l === 'ro'
            ? 'Ghid independent, non-oficial și non-profit al Parcului „Valea Morilor”. Nu avem legătură cu administrația parcului sau cu autoritățile locale.'
            : 'An independent, non-official, non-profit guide to Valea Morilor Park. We are not affiliated with the park administration or local authorities.'}
        </p>}

        {!embedded && <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />}
      </div>
    </Container>
  );
}
