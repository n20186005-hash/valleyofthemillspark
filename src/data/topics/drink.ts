import { Topic } from './types';

export const drinkTopics: Topic[] = [
  {
    category: 'drink',
    slug: 'cafes-near-valea-morilor',
    title: { ro: 'Cafenele lângă Valea Morilor', en: 'Cafés near Valea Morilor' },
    description: {
      ro: 'Cafenele pentru o cafea înainte sau după parc: zone, scaune și rută de la intrare.',
      en: 'Cafés for a coffee before or after the park: areas, seating and route from the entrance.',
    },
    intro: {
      ro: 'Zona parcului are cafenele pe străzile de lângă Dacia și A. Mateevici, potrivite pentru o pauză de cafea. Multe au și terasă sau spațiu de lucru.',
      en: 'The park area has cafés on the streets off Dacia and A. Mateevici, good for a coffee break. Many have a terrace or workspace too.',
    },
    sections: [
      {
        id: 'areas',
        title: { ro: 'Zone bune', en: 'Good areas' },
        content: {
          ro: 'Strada A. Mateevici și bulevardele adiacente Dacia concentrează cele mai multe cafenele accesibile pe jos de la intrarea de pe Dacia.',
          en: 'A. Mateevici Street and the areas along Dacia concentrate most cafés within walking distance of the Dacia entrance.',
        },
      },
      {
        id: 'tip',
        title: { ro: 'Sfat', en: 'Tip' },
        content: {
          ro: 'Pentru o pauză rapidă, alege o cafenea cu ieșire spre stradă; pentru stat mai mult, una cu terasă. Confirmă programul dimineața devreme sau seara.',
          en: 'For a quick break pick a café with street-front seating; for lingering, one with a terrace. Confirm hours very early or late.',
        },
      },
    ],
    faq: [
      {
        q: { ro: 'Unde iau o cafea lângă parc?', en: 'Where do I get a coffee by the park?' },
        a: {
          ro: 'Pe străzile de lângă Dacia și A. Mateevici; sunt la câteva minute de mers pe jos de intrare.',
          en: 'On the streets off Dacia and A. Mateevici; a few minutes’ walk from the entrance.',
        },
      },
    ],
    related: ['desserts-bakeries', 'breakfast-brunch', 'wine-after-the-park'],
    updated: 'October 2026',
  },
  {
    category: 'drink',
    slug: 'desserts-bakeries',
    title: { ro: 'Dulciuri, patiserii și înghețată', en: 'Desserts, bakeries & ice cream' },
    description: {
      ro: 'Unde găsești dulciuri, patiserii și înghețată lângă Valea Morilor, pe anotimp.',
      en: 'Where to find sweets, bakeries and ice cream near Valea Morilor, by season.',
    },
    intro: {
      ro: 'Pentru un desert, brutăriile din zonă au plăcinte și prăjituri, iar vara apar chioșcuri cu înghețată pe aleile parcului. Iarna, o cafenea cu prăjitură caldă este alegerea confortabilă.',
      en: 'For a sweet treat, the area bakeries have plăcinte and cakes, and in summer ice-cream kiosks appear on the park paths. In winter, a café with a warm cake is the cosy choice.',
    },
    sections: [
      {
        id: 'bakeries',
        title: { ro: 'Patiserii', en: 'Bakeries' },
        content: {
          ro: 'Brutăriile de pe A. Mateevici și Dacia vând plăcinte, cozoni și prăjituri la pachet — potrivite pentru un picnic în parc.',
          en: 'Bakeries on A. Mateevici and Dacia sell plăcinte, coiled pastries and cakes to take away — good for a park picnic.',
        },
      },
      {
        id: 'icecream',
        title: { ro: 'Înghețată', en: 'Ice cream' },
        content: {
          ro: 'Vara, chioșcurile sezoniere din parc vând înghețată; verifică că funcționează în anul curent. Iarna, alege o cafenea cu desert.',
          en: 'In summer, seasonal kiosks in the park sell ice cream; check they are operating this year. In winter, choose a café with dessert.',
        },
      },
    ],
    faq: [
      {
        q: { ro: 'Este înghețată în parc?', en: 'Is there ice cream in the park?' },
        a: {
          ro: 'Vara apar chioșcuri sezoniere; confirmă că sunt deschise în anul curent.',
          en: 'In summer, seasonal kiosks appear; confirm they are open this year.',
        },
      },
    ],
    related: ['cafes-near-valea-morilor', 'picnic-takeaway'],
    updated: 'October 2026',
  },
  {
    category: 'drink',
    slug: 'picnic-takeaway',
    title: { ro: 'Mâncare la pachet și picnic', en: 'Picnic & takeaway' },
    description: {
      ro: 'De unde iei mâncare la pachet pentru un picnic în Valea Morilor și cum la deixi curat.',
      en: 'Where to grab takeaway food for a picnic in Valea Morilor and how to leave it clean.',
    },
    intro: {
      ro: 'Un picnic este una dintre cele mai plăcute forme de a sta în parc. Cumperi la pachet din brutării sau cafenele (vezi paginile de dulciuri și cafenele), apoi te așezi pe iarbă lângă lac.',
      en: 'A picnic is one of the most pleasant ways to spend time in the park. Grab takeaway from bakeries or cafés (see our sweets and cafés pages), then settle on the grass by the lake.',
    },
    sections: [
      {
        id: 'where',
        title: { ro: 'De unde iei', en: 'Where to get it' },
        content: {
          ro: 'Brutăriile de pe A. Mateevici / Dacia vând plăcinte, sandvișuri și băuturi la pachet. Evită sticlele de sticlă fragilă dacă ai copii.',
          en: 'Bakeries on A. Mateevici / Dacia sell plăcinte, sandwiches and drinks to go. Avoid fragile glass bottles if you have children.',
        },
      },
      {
        id: 'clean',
        title: { ro: 'Lasă curat', en: 'Leave it clean' },
        content: {
          ro: 'Practică „ia-ți deșeurile cu tine”: nu există garantat coșuri suficiente, mai ales vara. Un picnic fără urme protejează parcul pentru toți.',
          en: 'Practise “take your rubbish with you”: enough bins are not guaranteed, especially in summer. A trace-free picnic protects the park for everyone.',
        },
      },
    ],
    faq: [
      {
        q: { ro: 'Se poate face picnic oriunde?', en: 'Can you picnic anywhere?' },
        a: {
          ro: 'Da, pe iarbă și pe bănci, evitând aleile pavate și zona de lângă apă unde este interzis.',
          en: 'Yes, on the grass and benches, avoiding the paved paths and the water-edge area where it is restricted.',
        },
      },
    ],
    related: ['desserts-bakeries', 'cafes-near-valea-morilor', 'family-half-day'],
    updated: 'October 2026',
  },
  {
    category: 'drink',
    slug: 'wine-after-the-park',
    title: { ro: 'Vin după parc — în centru', en: 'Wine after the park — in the centre' },
    description: {
      ro: 'O ieșire la vin după Valea Morilor: cum ajungi în centru și ce zone cu vin să cauți.',
      en: 'A wine stop after Valea Morilor: how to reach the centre and which wine areas to look for.',
    },
    intro: {
      ro: 'Moldova este o țară viticolă, iar centrul Chișinăului are baruri de vin (wine bar) și localuri care servesc vinuri locale. După o zi în parc, coboară spre centru (vezi traseul parc–centru) pentru o seară relaxată.',
      en: 'Moldova is a wine country, and central Chișinău has wine bars and venues serving local wines. After a day in the park, head down to the centre (see the park-to-centre route) for a relaxed evening.',
    },
    sections: [
      {
        id: 'reach',
        title: { ro: 'Cum ajungi', en: 'How to get there' },
        content: {
          ro: 'Din parc, mergi spre Bulevardul Dacia și continuă spre centru pe jos sau cu troleibuzul. Barurile de vin sunt concentrate în jurul Pieței Marii Adunări Naționale și pe străzile adiacente.',
          en: 'From the park, head to Bulevardul Dacia and continue toward the centre on foot or by trolleybus. Wine bars cluster around the Great National Assembly Square and nearby streets.',
        },
      },
      {
        id: 'what',
        title: { ro: 'Ce să încerci', en: 'What to try' },
        content: {
          ro: 'Vinurile albe sec sau rosé-urile locale merg bine vara; iarna, un roșu moldovenesc la pahar. Întreabă personalul pentru recomandări de producători locali.',
          en: 'Dry white wines or local rosé suit summer; in winter, a Moldovan red by the glass. Ask staff for local producer recommendations.',
        },
      },
    ],
    faq: [
      {
        q: { ro: 'Este departe centrul de parc?', en: 'Is the centre far from the park?' },
        a: {
          ro: 'Aproximativ 2,5–3 km; o plimbare de 35–45 minute sau un scurt mijloc de transport.',
          en: 'Roughly 2.5–3 km; a 35–45 minute walk or a short ride.',
        },
      },
    ],
    related: ['park-to-city-centre', 'restaurants-near-valea-morilor'],
    updated: 'October 2026',
  },
];
