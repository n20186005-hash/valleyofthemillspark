import { Topic } from './types';

export const foodTopics: Topic[] = [
  {
    category: 'food',
    slug: 'restaurants-near-valea-morilor',
    title: { ro: 'Restaurante lângă Valea Morilor', en: 'Restaurants near Valea Morilor' },
    description: {
      ro: 'Unde mănânci în jurul Parcului „Valea Morilor”: o comparație după intrare și buget, cu localuri confirmate în zonă.',
      en: 'Where to eat around Valea Morilor Park: a comparison by entrance and budget, with spots confirmed in the area.',
    },
    intro: {
      ro: 'Zona parcului — în special străzile de lângă Bulevardul Dacia și Strada Anton Crihan — adăpostește câteva localuri potrivite pentru o masă înainte sau după plimbare. Deoarece meniurile și programul se schimbă, confirmă mereu înainte.',
      en: 'The area around the park — especially the streets off Bulevardul Dacia and Anton Crihan Street — has a few spots good for a meal before or after a walk. Because menus and hours change, always confirm first.',
    },
    sections: [
      {
        id: 'by-entrance',
        title: { ro: 'După intrare', en: 'By entrance' },
        content: {
          ro: 'Dacă intri de pe Dacia, cele mai apropiate opțiuni sunt pe străzile adiacente și pe Strada A. Mateevici. Dinspre zona Anton Crihan găsești localuri mai apropiate de malul parcului.',
          en: 'If you enter from Dacia, the closest options are on the side streets and A. Mateevici Street. From the Anton Crihan side you find spots nearer the park shore.',
        },
      },
      {
        id: 'by-budget',
        title: { ro: 'După buget', en: 'By budget' },
        content: {
          ro: 'Pentru un buget mic, caută cafenele și localuri de cartier; pentru o masă așezată, restaurantele de pe A. Mateevici și din jurul Dacia sunt opțiuni solide. Vezi paginile noastre separate pentru mic dejun, buget și familii.',
          en: 'For a small budget, look at cafés and neighbourhood spots; for a sit-down meal, the restaurants on A. Mateevici and around Dacia are solid options. See our separate pages for breakfast, budget and families.',
        },
      },
    ],
    faq: [
      {
        q: { ro: 'Unde mănânc lângă parc?', en: 'Where can I eat by the park?' },
        a: {
          ro: 'Încearcă străzile de lângă Dacia și Strada A. Mateevici; La Sarkis și Siesta sunt două localuri confirmate în zonă (vezi paginile dedicate).',
          en: 'Try the streets off Dacia and A. Mateevici Street; La Sarkis and Siesta are two spots confirmed in the area (see the dedicated pages).',
        },
      },
      {
        q: { ro: 'Este scump?', en: 'Is it expensive?' },
        a: {
          ro: 'Variază; există atât opțiuni accesibile, cât și restaurante mai elegante. Confirmă prețurile pe site-ul localului.',
          en: 'It varies; there are both affordable options and smarter restaurants. Confirm prices on the venue’s site.',
        },
      },
    ],
    related: ['la-sarkis', 'siesta', 'breakfast-brunch', 'budget-meals', 'family-restaurants'],
    updated: 'October 2026',
  },
  {
    category: 'food',
    slug: 'la-sarkis',
    title: { ro: 'La Sarkis — masă după plimbare', en: 'La Sarkis — a meal after the walk' },
    description: {
      ro: 'La Sarkis lângă Valea Morilor: adresă, bucătărie, meniu și cum ajungi de la parc.',
      en: 'La Sarkis near Valea Morilor: address, cuisine, menu and how to get there from the park.',
    },
    intro: {
      ro: 'La Sarkis este un restaurant listat pe Strada A. Mateevici 113/A, aproape de una dintre intrările principale ale parcului, conform site-ului său oficial și surselor locale. Este o opțiune confirmată pentru o masă după vizita în parc.',
      en: 'La Sarkis is listed at A. Mateevici 113/A, close to one of the park’s main entrances, per its official site and local sources. It is a confirmed option for a meal after visiting the park.',
    },
    sections: [
      {
        id: 'about',
        title: { ro: 'Despre local', en: 'About the venue' },
        content: {
          ro: 'Bucătăria este orientată spre grill și preparate vestice / armenesc-moldovenești, potrivit descrierilor locale. Meniul complet și prețurile se găsesc pe site-ul oficial al restaurantului — nu le reproducem aici pentru a evita informații învechite.',
          en: 'The cuisine leans toward grill and Western / Armenian-Moldovan dishes, per local descriptions. The full menu and prices are on the restaurant’s official site — we do not reproduce them here to avoid stale information.',
        },
      },
      {
        id: 'route',
        title: { ro: 'Cum ajungi de la parc', en: 'How to get there from the park' },
        content: {
          ro: 'De la intrarea de pe Dacia, ieși spre Strada A. Mateevici și mergi pe jos câteva minute (distanță estimată). Confirmă adresa exactă și programul pe site-ul oficial înainte de a merge.',
          en: 'From the Dacia entrance, head toward A. Mateevici Street and walk a few minutes (estimated distance). Confirm the exact address and hours on the official site before going.',
        },
      },
    ],
    faq: [
      {
        q: { ro: 'Unde este La Sarkis?', en: 'Where is La Sarkis?' },
        a: {
          ro: 'Pe Strada A. Mateevici 113/A, aproape de o intrare principală a parcului (conform site-ului oficial).',
          en: 'At A. Mateevici 113/A, near a main park entrance (per the official site).',
        },
      },
      {
        q: { ro: 'Este deschis tot timpul?', en: 'Is it open all the time?' },
        a: {
          ro: 'Programul este pe site-ul oficial; îl confirmi acolo înainte de vizită.',
          en: 'Hours are on the official site; confirm there before visiting.',
        },
      },
    ],
    related: ['restaurants-near-valea-morilor', 'siesta', 'moldovan-food'],
    updated: 'October 2026',
    verifiedNote: {
      ro: 'Adresa confirmată din site-ul oficial La Sarkis și surse locale (octombrie 2026).',
      en: 'Address confirmed from La Sarkis’ official site and local sources (October 2026).',
    },
  },
  {
    category: 'food',
    slug: 'siesta',
    title: { ro: 'Siesta — masă în zona parcului', en: 'Siesta — dining in the park area' },
    description: {
      ro: 'Siesta în zona Valea Morilor: adresă, meniu și rută de la parc.',
      en: 'Siesta in the Valea Morilor area: address, menu and route from the park.',
    },
    intro: {
      ro: 'Siesta este un local listat pe Strada Anton Crihan, în zona parcului, conform paginilor locale de meniu și surselor de turism. Este o opțiune convenabilă pentru o masă în timpul sau după plimbare.',
      en: 'Siesta is a venue listed on Anton Crihan Street, in the park area, per local menu pages and tourism sources. It is a convenient option during or after a walk.',
    },
    sections: [
      {
        id: 'about',
        title: { ro: 'Despre local', en: 'About the venue' },
        content: {
          ro: 'Sursele locale îl descriu ca un local de cartier cu meniu accesibil. Detaliile de meniu și prețurile se verifică pe pagina lor de meniu / profilul local; nu le copiem aici.',
          en: 'Local sources describe it as a neighbourhood venue with accessible pricing. Menu details and prices are on their menu page / local profile; we do not copy them here.',
        },
      },
      {
        id: 'route',
        title: { ro: 'Rută de la parc', en: 'Route from the park' },
        content: {
          ro: 'De la malul parcului pe partea Anton Crihan, mergi pe jos spre adresă (distanță estimată la câteva minute). Confirmă adresa și programul înainte.',
          en: 'From the park shore on the Anton Crihan side, walk to the address (estimated a few minutes). Confirm the address and hours beforehand.',
        },
      },
    ],
    faq: [
      {
        q: { ro: 'Unde este Siesta?', en: 'Where is Siesta?' },
        a: {
          ro: 'Pe Strada Anton Crihan, în zona parcului, conform surselor locale de meniu.',
          en: 'On Anton Crihan Street, in the park area, per local menu sources.',
        },
      },
      {
        q: { ro: 'Este potrivit pentru familii?', en: 'Is it family friendly?' },
        a: {
          ro: 'Ca local de cartier, este accesibil; confirmă opțiunile pentru copii la fața locului.',
          en: 'As a neighbourhood venue it is accessible; confirm child options on site.',
        },
      },
    ],
    related: ['restaurants-near-valea-morilor', 'la-sarkis', 'family-restaurants'],
    updated: 'October 2026',
    verifiedNote: {
      ro: 'Prezența și adresa confirmate din surse locale de meniu și turism (octombrie 2026).',
      en: 'Presence and address confirmed from local menu and tourism sources (October 2026).',
    },
  },
  {
    category: 'food',
    slug: 'breakfast-brunch',
    title: { ro: 'Mic dejun și brunch lângă parc', en: 'Breakfast & brunch near the park' },
    description: {
      ro: 'Unde iei micul dejun sau un brunch înainte de Valea Morilor: zone, ore și sugestii.',
      en: 'Where to have breakfast or brunch before Valea Morilor: areas, hours and suggestions.',
    },
    intro: {
      ro: 'Dacă vrei să mănânci înainte de plimbare, caută cafenele și brutării pe străzile de lângă Dacia și A. Mateevici. Multe deschid devreme; confirmă programul în ziua respectivă.',
      en: 'If you want to eat before the walk, look for cafés and bakeries on the streets off Dacia and A. Mateevici. Many open early; confirm the hours on the day.',
    },
    sections: [
      {
        id: 'areas',
        title: { ro: 'Zone bune', en: 'Good areas' },
        content: {
          ro: 'Strada A. Mateevici și bulevardele adiacente Dacia au câteva cafenele și brutării potrivite pentru un mic dejun rapid sau un brunch mai liniștit.',
          en: 'A. Mateevici Street and the areas along Dacia have a few cafés and bakeries good for a quick breakfast or a calmer brunch.',
        },
      },
      {
        id: 'hours',
        title: { ro: 'Ore și sfaturi', en: 'Hours and tips' },
        content: {
          ro: 'Pentru un brunch de weekend, rezervă sau sosește devreme. Dacă ești grăbit, o brutărie cu cafea la pachet este cea mai rapidă opțiune înainte de parc.',
          en: 'For a weekend brunch, book or arrive early. If you are in a hurry, a bakery with takeaway coffee is the quickest option before the park.',
        },
      },
    ],
    faq: [
      {
        q: { ro: 'Unde iau micul dejun devreme?', en: 'Where do I get an early breakfast?' },
        a: {
          ro: 'Caută brutăriile și cafenelele de pe A. Mateevici / Dacia; multe deschid dimineața devreme.',
          en: 'Look at the bakeries and cafés on A. Mateevici / Dacia; many open early in the morning.',
        },
      },
    ],
    related: ['cafes-near-valea-morilor', 'restaurants-near-valea-morilor', 'la-sarkis'],
    updated: 'October 2026',
  },
  {
    category: 'food',
    slug: 'moldovan-food',
    title: { ro: 'Bucătărie moldovenească lângă parc', en: 'Moldovan food near the park' },
    description: {
      ro: 'Ce feluri moldovenești să încerci lângă Valea Morilor și unde le găsești în zonă.',
      en: 'Which Moldovan dishes to try near Valea Morilor and where to find them in the area.',
    },
    intro: {
      ro: 'Bucătăria moldovenească este savuroasă și la prețuri accesibile: mămăligă, sarmale, plăcinte, mititei și brânzeturi. În zona parcului și în centru găsești localuri care le servesc; confirmă preparatele zilei la fața locului.',
      en: 'Moldovan food is hearty and reasonably priced: mămăligă (polenta), sarmale (cabbage rolls), plăcinte (pastries), mititei (grilled rolls) and cheeses. Around the park and in the centre you find venues serving them; confirm the day’s dishes on site.',
    },
    sections: [
      {
        id: 'dishes',
        title: { ro: 'Feluri de încercat', en: 'Dishes to try' },
        content: {
          ro: 'Mămăliga cu brânză și smântână, sarmalele, plăcintele cu brânză sau mere și mititeii sunt clasice. Multe localuri au și meniuri de prânz la preț fix.',
          en: 'Mămăligă with cheese and sour cream, sarmale, cheese or apple plăcinte and mititei are classics. Many venues also have fixed-price lunch menus.',
        },
      },
      {
        id: 'where',
        title: { ro: 'Unde le găsești', en: 'Where to find them' },
        content: {
          ro: 'Restaurantele de pe A. Mateevici și din jurul Dacia, plus localuri din centru, servesc preparate moldovenești. Pentru o opțiune confirmată lângă parc, vezi pagina La Sarkis.',
          en: 'Restaurants on A. Mateevici and around Dacia, plus central venues, serve Moldovan dishes. For a confirmed option by the park, see the La Sarkis page.',
        },
      },
    ],
    faq: [
      {
        q: { ro: 'Ce este mămăliga?', en: 'What is mămăligă?' },
        a: {
          ro: 'Este un fel din făină de porumb, similar cu polenta, adesea servit cu brânză și smântână.',
          en: 'It is a maize-flour dish, similar to polenta, often served with cheese and sour cream.',
        },
      },
      {
        q: { ro: 'Este picantă bucătăria moldovenească?', en: 'Is Moldovan food spicy?' },
        a: {
          ro: 'În general nu; este savuroasă și ușoară, cu multă leguminoase, brânză și carne la grătar.',
          en: 'Generally not; it is hearty and mild, with plenty of legumes, cheese and grilled meat.',
        },
      },
    ],
    related: ['la-sarkis', 'restaurants-near-valea-morilor', 'budget-meals'],
    updated: 'October 2026',
  },
  {
    category: 'food',
    slug: 'budget-meals',
    title: { ro: 'Mese la preț mic', en: 'Budget meals' },
    description: {
      ro: 'Opțiuni accesibil de mâncare lângă Valea Morilor: unde mânânci ieftin și rapid.',
      en: 'Affordable eating options near Valea Morilor: where to eat cheaply and quickly.',
    },
    intro: {
      ro: 'Pentru un buget mic, cele mai bune variante sunt brutăriile cu plăcinte, cafenelele cu prânz de zi și localurile de cartier de pe străzile adiacente Dacia. Prețurile exacte se verifică la fața locului.',
      en: 'For a small budget, the best options are bakeries with plăcinte, cafés with daily lunch deals and neighbourhood spots on the side streets off Dacia. Exact prices are checked on site.',
    },
    sections: [
      {
        id: 'options',
        title: { ro: 'Variante accesibile', en: 'Affordable options' },
        content: {
          ro: 'O plăcintă cu brânză sau un prânz de zi la o cafenee de cartier costă puțin și satură. Evită terasele din interiorul parcului dacă vrei prețul cel mai mic.',
          en: 'A cheese plăcintă or a daily lunch at a neighbourhood café is cheap and filling. Avoid the in-park terraces if you want the lowest price.',
        },
      },
      {
        id: 'tip',
        title: { ro: 'Sfat', en: 'Tip' },
        content: {
          ro: 'Caută meniul de prânz (de obicei între 12:00–15:00) pentru cel mai bun raport preț-calitate.',
          en: 'Look for the lunch menu (usually 12:00–15:00) for the best price-quality ratio.',
        },
      },
    ],
    faq: [
      {
        q: { ro: 'Pot mânca sub 100 MDL?', en: 'Can I eat for under 100 MDL?' },
        a: {
          ro: 'Da, o plăcintă și o cafea sau un prânz de zi la un local de cartier intră de obicei în acest buget. Confirmă prețul curent la fața locului.',
          en: 'Yes, a plăcintă and a coffee or a daily lunch at a neighbourhood spot usually fit this budget. Confirm the current price on site.',
        },
      },
    ],
    related: ['restaurants-near-valea-morilor', 'moldovan-food', 'vegetarian-options'],
    updated: 'October 2026',
  },
  {
    category: 'food',
    slug: 'family-restaurants',
    title: { ro: 'Restaurante potrivite familiilor', en: 'Family-friendly restaurants' },
    description: {
      ro: 'Unde mănânci cu copiii lângă Valea Morilor: scaune, meniu pentru copii și spațiu.',
      en: 'Where to eat with children near Valea Morilor: high chairs, kids’ menu and space.',
    },
    intro: {
      ro: 'Pentru o masă cu copiii, alege localuri cu spațiu și un meniu simplu. Cele de pe A. Mateevici și din jurul Dacia sunt opțiuni accesibile; confirmă scaune pentru copii și opțiuni la fața locului.',
      en: 'For a meal with children, choose venues with space and a simple menu. Those on A. Mateevici and around Dacia are accessible options; confirm high chairs and choices on site.',
    },
    sections: [
      {
        id: 'what',
        title: { ro: 'La ce să te uiți', en: 'What to look for' },
        content: {
          ro: 'Scaune înalte, un colț mai liniștit și preparate simple (paste, supă, pui) fac masa confortabilă. Evită localurile foarte mici și aglomerate dacă ai cărucior.',
          en: 'High chairs, a calmer corner and simple dishes (pasta, soup, chicken) make the meal comfortable. Avoid very small, busy spots if you have a stroller.',
        },
      },
      {
        id: 'combo',
        title: { ro: 'Combină cu parc', en: 'Combine with the park' },
        content: {
          ro: 'O oprire la statuia Micul Prinț și la spațiul de joacă, urmată de o masă în zonă, formează o zi ușoară cu copiii. Vezi pagina familiei cu copiii.',
          en: 'A stop at the Little Prince statue and the play area, followed by a meal in the area, makes an easy day with kids. See the with-kids page.',
        },
      },
    ],
    faq: [
      {
        q: { ro: 'Care local are meniu pentru copii?', en: 'Which venue has a kids’ menu?' },
        a: {
          ro: 'Confirmă la fața locului; localurile mai mari de pe A. Mateevici au adesea opțiuni simple pentru copii.',
          en: 'Confirm on site; the larger venues on A. Mateevici often have simple children’s options.',
        },
      },
    ],
    related: ['family-half-day', 'butterfly-garden', 'little-prince'],
    updated: 'October 2026',
  },
  {
    category: 'food',
    slug: 'vegetarian-options',
    title: { ro: 'Opțiuni vegetariene', en: 'Vegetarian options' },
    description: {
      ro: 'Unde mănânci vegetarian lângă Valea Morilor și cum comanzi fără carne.',
      en: 'Where to eat vegetarian near Valea Morilor and how to order without meat.',
    },
    intro: {
      ro: 'Bucătăria moldovenească are și preparate fără carne (plăcinte cu brânză, legume la cuptor, salate), dar nu toate localurile au un meniu vegetarian dedicat. Întreabă în mod clar la comandă.',
      en: 'Moldovan food also has meat-free dishes (cheese plăcinte, baked vegetables, salads), but not every venue has a dedicated vegetarian menu. Ask clearly when ordering.',
    },
    sections: [
      {
        id: 'dishes',
        title: { ro: 'Ce poți alege', en: 'What you can choose' },
        content: {
          ro: 'Plăcinte cu brânză sau cartofi, salate, supă de legume și mămăligă cu brânză sunt opțiuni frecvente fără carne. Pentru vegani, verifică dacă preparatul conține smântână sau brânză.',
          en: 'Cheese or potato plăcinte, salads, vegetable soup and mămăligă with cheese are common meat-free options. For vegans, check whether a dish contains sour cream or cheese.',
        },
      },
      {
        id: 'tip',
        title: { ro: 'Sfat la comandă', en: 'Ordering tip' },
        content: {
          ro: 'Spune clar „fără carne” și confirmă dacă sosul sau umplutura conțin carne. Cafenelele au adesea mai multe opțiuni vegetale decât restaurantele tradiționale.',
          en: 'State clearly “no meat” and confirm whether the sauce or filling contains meat. Cafés often have more plant-based options than traditional restaurants.',
        },
      },
    ],
    faq: [
      {
        q: { ro: 'Este ușor vegetarian în Moldova?', en: 'Is it easy to be vegetarian in Moldova?' },
        a: {
          ro: 'Rezonabil — multe preparate au brânză sau legume, dar trebuie să întrebi pentru a evita carnea ascunsă.',
          en: 'Reasonably — many dishes have cheese or vegetables, but ask to avoid hidden meat.',
        },
      },
    ],
    related: ['moldovan-food', 'budget-meals', 'cafes-near-valea-morilor'],
    updated: 'October 2026',
  },
];
