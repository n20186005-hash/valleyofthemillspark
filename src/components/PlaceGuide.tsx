import type { ReactNode } from 'react';
import type { Locale } from '@/lib/site';
import { SITE_CONFIG } from '@/lib/site';
import { nearbyLabel, nearbyPlaces, placeMap, placeUrl, locales } from '@/data/nearby-places';
import type { NearbyPlace, PlaceKind } from '@/data/nearby-places';
import { advice, siteAdvice, text } from '@/data/visit-advice';

const heading = 'font-display text-2xl font-semibold text-nature-700';
const body = 'mt-3 leading-relaxed text-text-secondary';
const link = 'font-medium text-water-700 underline underline-offset-4';

function Section({ title, children }: { title: string; children: ReactNode }) {
  return <section className="mt-8"><h2 className={heading}>{title}</h2>{children}</section>;
}

export default function PlaceGuide({
  place,
  locale,
  children,
}: {
  place: NearbyPlace;
  locale: Locale;
  children?: ReactNode;
}) {
  const l = locale;
  const title = place.title[l];
  const source = l === 'ro' ? place.sourceRo || place.source : place.source;
  const map = placeMap(place);
  const guide = { ...advice[place.kind as PlaceKind], ...siteAdvice[place.slug] };
  const hours = place.hours?.[l] || guide.access[l];
  const admission = place.admission?.[l] || guide.cost[l];
  const area = text('Chișinău, Republica Moldova', 'Chișinău, Moldova', '摩尔多瓦基希讷乌')[l];
  const practicalSource = (l === 'ro' ? place.visitRo : undefined) || place.visit || source;
  const photo = place.photo;
  const ownPath = placeUrl(l, place);
  const canonical = SITE_CONFIG.baseUrl + ownPath;
  const name = place.title.ro;
  const route = new URLSearchParams({
    api: '1',
    origin: 'Parcul Valea Morilor, Chișinău',
    destination: name + ', ' + place.address + ', Chișinău',
  });

  const directions = `https://www.google.com/maps/dir/?${route}`;
  const routeBy = (mode: 'walking' | 'transit') => `${directions}&travelmode=${mode}`;
  const about = text(`Despre ${title}`, `About ${title}`, `关于${title}`)[l];
  const management = place.management?.[l] || (place.operator && text(
    `${place.operator} răspunde de activitatea acestui obiectiv.`,
    `${place.operator} oversees this site’s operations.`,
    `由 ${place.operator} 负责运营管理。`,
  )[l]);
  const nearby = nearbyPlaces
    .filter((item) => item.slug !== place.slug && item.coordinates && place.coordinates)
    .sort((a, b) => {
      const [lat, lng] = place.coordinates!;
      const distance = (item: NearbyPlace) => {
        const [otherLat, otherLng] = item.coordinates!;
        return Math.hypot(otherLat - lat, (otherLng - lng) * 0.68);
      };
      return distance(a) - distance(b);
    })
    .slice(0, 3);
  const addressLabel = text('Adresă sau punct de acces', 'Address or access point', '地址或入口')[l];
  const openingLabel = text('Program și acces', 'Hours and access', '开放与入场')[l];
  const feeLabel = text('Bilete și costuri', 'Tickets and costs', '门票与费用')[l];
  const infoLabel = text('Informații de vizitare', 'Visitor information', '参观资讯')[l];
  const mapLabel = text('Vezi pe Google Maps', 'Open in Google Maps', '在 Google 地图查看地点')[l];
  const dirLabel = text('Traseu de la Valea Morilor', 'Directions from Valea Morilor', '从风车谷公园出发')[l];
  const transport = text(
    'Pornește din Valea Morilor cu traseul de mai jos. Înainte să cobori de la stație sau din mașină, verifică punctul de acces de pe strada indicată.',
    'Start at Valea Morilor using the route below. Before leaving your stop or drop-off, check the access point on the street shown.',
    '从风车谷公园出发可用下方路线。到站或下车前，先核对入口所在的街道。',
  )[l];
  const photoTip = place.photoTip?.[l] || text(
    'Pentru o vedere de ansamblu, începe din dreptul punctului de acces; pentru detalii, apropie-te doar din zonele deschise vizitatorilor.',
    'Start from the access point for a wide shot. Move closer for details from areas open to visitors.',
    '先在入口附近拍一张全景，再从开放给游客的区域靠近取细节。',
  )[l];
  const faq: [string, ReactNode][] = [
    [text('Cum merg din parc dacă nu am mașină?', 'How do I get there from the park without a car?', '从公园出发，不开车怎么去？')[l], (
      <>
        <a href={routeBy('walking')} className={link}>{text('Compară ruta pe jos', 'Compare the walking route', '查看步行路线')[l]}</a>
        {' · '}
        <a href={routeBy('transit')} className={link}>{text('Vezi transportul public', 'Check public transport', '查看公交路线')[l]}</a>
      </>
    )],
    [text('Cât timp să rezerv?', 'How much time should I allow?', '游览需要预留多久？')[l], guide.time[l]],
    [text('De unde pot face fotografii?', 'Where should I take photos?', '在哪里拍照更合适？')[l], photoTip],
    [text('La ce să mă uit mai întâi?', 'What should I see first?', '第一站看什么？')[l], place.highlight[l]],
    [text('Când să merg?', 'When should I go?', '什么时候去合适？')[l], hours],
    [text('Cum aflu costul vizitei?', 'How do I check the cost?', '怎样查参观费用？')[l], admission],
    [text('Unde se intră?', 'Where do I start?', '从哪里进入？')[l], place.address],
    [text('Cu ce pot combina vizita?', 'What can I visit next?', '可以和哪里串游？')[l], nearby[0] && <a className={link} href={placeUrl(l, nearby[0])}>{nearby[0].title[l]}</a>],
    [text('Ce să am în vedere la fața locului?', 'What should I check on site?', '现场要留意什么？')[l], guide.check[l]],
  ];
  const breadcrumbs = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Valea Morilor', item: SITE_CONFIG.baseUrl + '/' + l },
      { '@type': 'ListItem', position: 2, name: nearbyLabel[l], item: SITE_CONFIG.baseUrl + '/' + l + '/nearby' },
      { '@type': 'ListItem', position: 3, name: title, item: canonical },
    ],
  };
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'TouristAttraction',
    '@id': canonical + '#attraction',
    name: title,
    alternateName: name,
    description: place.highlight[l],
    url: canonical,
    image: photo ? SITE_CONFIG.baseUrl + photo : undefined,
    hasMap: map,
    sameAs: [source],
    address: {
      '@type': 'PostalAddress',
      streetAddress: place.address,
      addressLocality: 'Chișinău',
      addressCountry: 'MD',
    },
    geo: place.coordinates && {
      '@type': 'GeoCoordinates',
      latitude: place.coordinates[0],
      longitude: place.coordinates[1],
    },
  };
  return (
    <main className="mx-auto max-w-3xl px-4 py-10 md:py-14">
      <nav className="flex flex-wrap items-center gap-3 text-sm">
        <a href={`/${l}`} className={link}>{text('Pagina principală', 'Home', '首页')[l]}</a>
        <a href={`/${l}/nearby`} className={link}>{nearbyLabel[l]}</a>
      </nav>
      <h1 className="mt-3 font-display text-3xl font-semibold text-nature-800 md:text-4xl">{title}</h1>
      <p className="mt-4 text-lg leading-relaxed text-text-secondary">{place.highlight[l]}</p>
      <p className={body}>{place.address} · {hours}</p>
      <div className="mt-3 flex flex-wrap gap-4 text-sm">
        <a href={map} className={link}>{mapLabel}</a>
        <a href={map} className={link}>{text('Recenzii', 'Reviews', '游客评价')[l]}</a>
      </div>
      <nav className="mt-4 flex flex-wrap gap-4 text-sm" aria-label={text('Limba', 'Language', '语言')[l]}>
        {locales.map((loc) => (
          <a key={loc} href={placeUrl(loc, place)} hrefLang={loc} aria-current={loc === l ? 'page' : undefined} className={link}>
            {{ ro: 'Română', en: 'English', zh: '简体中文' }[loc]}
          </a>
        ))}
      </nav>
      {photo && (
        <figure className="mt-6">
          <img src={photo} alt={title} width={place.photoSize?.[0]} height={place.photoSize?.[1]} className="h-auto w-full max-w-xl rounded-xl" />
          <figcaption className="mt-2 text-sm text-text-muted">
            {title} · <a href={place.photoSource || source} className={link}>{place.photoCredit || "Visit Chișinău"}</a>
          </figcaption>
        </figure>
      )}
      <Section title={text('Sfaturi de vizitare', 'Plan your visit', '游览建议')[l]}>
        <p className={body}>{guide.check[l]}</p>
      </Section>
      <Section title={about}>
        {management && <p className={body}>{management}</p>}
        <p className={body}>{guide.type[l]} · {area}</p>
        <div className="mt-3 flex flex-wrap gap-4 text-sm">
          <a href={source} className={link}>{infoLabel}</a>
          {place.managementSource && <a href={place.managementSource} className={link}>{text('Administrare și lucrări', 'Management and site works', '管理与维护资讯')[l]}</a>}
        </div>
      </Section>
      <Section title={text('Informații practice', 'Practical information', '基础信息')[l]}>
        <dl className="mt-3 divide-y divide-sand-200 rounded-xl border border-sand-200 bg-card-bg">
          {[
            [text('Nume local', 'Local name', '当地名称')[l], name],
            [text('Tip de obiectiv', 'Attraction type', '景点类型')[l], guide.type[l]],
            [text('Oraș și țară', 'City and country', '城市与国家')[l], area],
            [addressLabel, place.address],
            [text('Timp recomandat', 'Suggested time', '建议停留')[l], guide.time[l]],
          ].map(([label, value]) => (
            <div key={label} className="grid gap-1 p-4 sm:grid-cols-[1fr_2fr]">
              <dt className="font-medium text-nature-800">{label}</dt><dd>{value}</dd>
            </div>
          ))}
        </dl>
      </Section>
      <Section title={openingLabel}>
        <p className={body}>{hours}</p>
        <p className={body}><a href={practicalSource} className={link}>{text('Consultă programul', 'Check the visitor schedule', '查看开放安排')[l]}</a></p>
      </Section>
      <Section title={feeLabel}>
        <p className={body}>{admission}</p>
        {place.tickets && <p className={body}><a href={place.tickets} className={link}>{text('Consultă tarifele', 'See admission prices', '查看票价')[l]}</a></p>}
      </Section>
      <Section title={text('Cum ajungi', 'Getting there', '交通方式')[l]}>
        <p className={body}>{place.arrival?.[l] || (place.walk?.[l] ? place.address : transport)}</p>
        <p className={body}><a href={directions} className={link}>{dirLabel}</a></p>
        <div className="mt-3 flex flex-wrap gap-4 text-sm">
          <a href={routeBy('walking')} className={link}>{text('Traseu pe jos', 'Walking directions', '步行路线')[l]}</a>
          <a href={routeBy('transit')} className={link}>{text('Traseu cu transportul public', 'Public transport directions', '公共交通路线')[l]}</a>
        </div>
      </Section>
      {place.detail && (
        <Section title={text('Istorie și ce să observi', 'History and what to look for', '历史背景与观察重点')[l]}>
          <p className={body}>{place.detail[l]}</p>
        </Section>
      )}
      <Section title={text('Traseu de vizitare', 'Suggested visit', '游览路线')[l]}>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-text-secondary">
          <li>{text('Deschide harta și pornește spre', 'Open the map and head to', '打开地图，先前往')[l]} {place.address}.</li>
          <li>{place.walk?.[l] || place.highlight[l]}</li>
          <li>{nearby[0] ? (
            <>
              {text('Continuă spre', 'Continue to', '下一站可去')[l]}{' '}
              <a href={placeUrl(l, nearby[0])} className={link}>{nearby[0].title[l]}</a>
            </>
          ) : guide.check[l]}</li>
        </ol>
      </Section>
      <Section title={text('Puncte pentru fotografii', 'Photo stops', '拍照机位')[l]}>
        <p className={body}>{photoTip}</p>
      </Section>
      <Section title={text('Unde să te cazezi', 'Where to stay', '住宿区域')[l]}>
        <p className={body}>{text(
          'Pentru un traseu cu mai multe opriri prin oraș, caută cazare în centru. Pentru o plimbare devreme la lac, caută în zona străzii Alexei Mateevici.',
          'For several city stops, look for a base in the centre. For an early lakeside walk, look around Strada Alexei Mateevici.',
          '计划串游多个城区景点，可住市中心。想一早去湖边散步，可找阿列克谢·马泰耶维奇街一带的住宿。',
        )[l]}</p>
      </Section>
      {children}
      <section id="visitor-reviews" className="mt-8">
        <h2 className={heading}>{text('Recenzii ale vizitatorilor', 'Visitor reviews', '游客评价')[l]}</h2>
        <p className={body}><a href={map} className={link}>{text('Vezi ratingul și recenziile pe Google Maps', 'See the rating and reviews on Google Maps', '在 Google 地图查看评分和游客评价')[l]}</a></p>
      </section>
      <Section title={text('Întrebări frecvente', 'Frequently asked questions', '常见问题')[l]}>
        <div className="mt-4 divide-y divide-sand-200 rounded-lg border border-sand-200 bg-card-bg">
          {faq.filter(([, answer]) => Boolean(answer)).map(([q, a]) => <details key={q} className="p-4"><summary className="cursor-pointer font-medium text-nature-800">{q}</summary><p className={body}>{a}</p></details>)}
        </div>
      </Section>
      <Section title={text('Adresă și hartă', 'Address and map', '交通指南')[l]}>
        <p className={body}>{place.address} · {area}</p>
        <p className={body}><a href={map} className={link}>{mapLabel}</a></p>
      </Section>
      <Section title={nearbyLabel[l]}>
        <ul className="mt-3 space-y-2">
          {nearby.map((item) => <li key={item.slug}><a className={link} href={placeUrl(l, item)}>{item.title[l]}</a></li>)}
          <li><a className={link} href={`/${l}/nearby`}>{text('Toate obiectivele', 'All nearby attractions', '查看全部周边景点')[l]}</a></li>
        </ul>
      </Section>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([jsonLd, breadcrumbs]).replace(/</g, '\\u003c') }} />
    </main>
  );
}
