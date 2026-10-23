import { Topic } from './types';

export const itinerariesTopics: Topic[] = [
  {
    category: 'itineraries',
    slug: 'half-day',
    title: { ro: 'Jumătate de zi în parc', en: 'Half-day in the park' },
    description: {
      ro: 'Un plan de jumătate de zi la Valea Morilor: ce vezi, unde mănânci și cât timp aloci.',
      en: 'A half-day plan at Valea Morilor: what to see, where to eat and how much time to allow.',
    },
    intro: {
      ro: 'O jumătate de zi este suficientă pentru a face bucla lacului, a vedea Scara Cascadelor și a sta la o masă în zonă. Iată un traseu simplu, de la intrarea de pe Dacia.',
      en: 'A half-day is enough to loop the lake, see the Cascade Stairs and have a meal in the area. Here is a simple route from the Dacia entrance.',
    },
    sections: [
      {
        id: 'plan',
        title: { ro: 'Traseul propus', en: 'Suggested route' },
        content: {
          ro: '1) Intră de pe Dacia și mergi la lac (10 min). 2) Fă bucla lacului, oprește-te la Scara Cascadelor (45–60 min). 3) O pauză la cafenea sau un picnic (30–45 min). 4) Masă în zonă (La Sarkis / Siesta sau o cafenea). Timp total estimat: 3–4 ore.',
          en: '1) Enter from Dacia and walk to the lake (10 min). 2) Loop the lake, stop at the Cascade Stairs (45–60 min). 3) A café break or picnic (30–45 min). 4) A meal in the area (La Sarkis / Siesta or a café). Total estimated time: 3–4 hours.',
        },
      },
      {
        id: 'tips',
        title: { ro: 'Sfaturi', en: 'Tips' },
        content: {
          ro: 'Vino dimineața pentru lumină bună și aglomerație mică. Ține cont că timpii sunt estimări, nu cronometrate.',
          en: 'Come in the morning for good light and smaller crowds. Note the times are estimates, not measured.',
        },
      },
    ],
    faq: [
      {
        q: { ro: 'Cât timp îmi trebuie?', en: 'How much time do I need?' },
        a: {
          ro: 'Cam 3–4 ore pentru bucla lacului, o pauză și o masă. Poți scurta la 2 ore dacă doar te plimbi.',
          en: 'About 3–4 hours for the lake loop, a break and a meal. You can cut it to 2 hours if you only walk.',
        },
      },
    ],
    related: ['lake-loop', 'cascade-stairs', 'restaurants-near-valea-morilor'],
    updated: 'October 2026',
  },
  {
    category: 'itineraries',
    slug: 'family-half-day',
    title: { ro: 'Jumătate de zi cu copiii', en: 'Family half-day' },
    description: {
      ro: 'Un plan cu copiii la Valea Morilor: statuia Micul Prinț, spațiul de joacă, BeFly și masă.',
      en: 'A plan with children at Valea Morilor: the Little Prince statue, the play area, BeFly and a meal.',
    },
    intro: {
      ro: 'Valea Morilor este potrivit familiilor: alei plane, spații de joacă și atracții pentru cei mici. Iată un traseu relaxat care include o oprire la BeFly.',
      en: 'Valea Morilor suits families: flat paths, play areas and child-friendly attractions. Here is a relaxed route including a stop at BeFly.',
    },
    sections: [
      {
        id: 'plan',
        title: { ro: 'Traseul propus', en: 'Suggested route' },
        content: {
          ro: '1) Intră de pe Dacia și mergi la spațiul de joacă (10–15 min). 2) Caută statuia Micul Prinț (15 min). 3) Opțional: BeFly (lângă Strada Anton Crihan, verifică orarul). 4) Masă într-un local prietenos copiilor. Timp estimat: 3–4 ore.',
          en: '1) Enter from Dacia and walk to the play area (10–15 min). 2) Find the Little Prince statue (15 min). 3) Optional: BeFly (near Anton Crihan Street, check hours). 4) A child-friendly meal. Estimated time: 3–4 hours.',
        },
      },
      {
        id: 'tips',
        title: { ro: 'Sfaturi pentru părinți', en: 'Tips for parents' },
        content: {
          ro: 'Ia apă, protecție solară și o schimbare de haine. Toaletele nu sunt garantate, așa că planifică pauze scurte.',
          en: 'Bring water, sun protection and a change of clothes. Toilets are not guaranteed, so plan short breaks.',
        },
      },
    ],
    faq: [
      {
        q: { ro: 'Este sigur pentru cărucioare?', en: 'Is it safe for strollers?' },
        a: {
          ro: 'Da, aleile pavate din jurul lacului sunt accesibile; evită scările neamenajate spre apă.',
          en: 'Yes, the paved lakeside paths are accessible; avoid unformed steps down to the water.',
        },
      },
    ],
    related: ['little-prince', 'butterfly-garden', 'family-restaurants', 'accessibility'],
    updated: 'October 2026',
  },
  {
    category: 'itineraries',
    slug: 'couples-evening',
    title: { ro: 'Seară de cuplu', en: "Couple's evening" },
    description: {
      ro: 'O seară romantică la Valea Morilor: apus, plimbare și cină în zonă.',
      en: 'A romantic evening at Valea Morilor: sunset, a walk and dinner in the area.',
    },
    intro: {
      ro: 'Valea Morilor este frumoasă seara, cu iluminatul parcului și reflexiile pe lac. Iată un plan simplu pentru o ieșire în doi.',
      en: 'Valea Morilor is lovely in the evening, with the park lighting and reflections on the lake. Here is a simple plan for a couple’s outing.',
    },
    sections: [
      {
        id: 'plan',
        title: { ro: 'Traseul propus', en: 'Suggested route' },
        content: {
          ro: '1) Sosește cu o oră înainte de apus și fă o plimbare pe promenadă (30 min). 2) Urcă spre Scara Cascadelor pentru cadre de apus (15 min). 3) Cină într-un local din zonă (La Sarkis / Siesta sau o cafenea cu terasă).',
          en: '1) Arrive an hour before sunset and walk the promenade (30 min). 2) Go up to the Cascade Stairs for sunset frames (15 min). 3) Dinner at a local venue (La Sarkis / Siesta or a café with a terrace).',
        },
      },
      {
        id: 'tip',
        title: { ro: 'Sfat', en: 'Tip' },
        content: {
          ro: 'Verifică ora apusului în ziua respectivă. O jachetă ușoară este utilă seara, când se răcește.',
          en: 'Check the sunset time on the day. A light jacket helps in the evening when it cools.',
        },
      },
    ],
    faq: [
      {
        q: { ro: 'Este sigur seara?', en: 'Is it safe in the evening?' },
        a: {
          ro: 'Zona centrală a parcului este frecventată și iluminată; ține lucrurile de valoare la tine.',
          en: 'The park’s central area is busy and lit; keep valuables with you.',
        },
      },
    ],
    related: ['photography-sunset', 'green-theatre', 'restaurants-near-valea-morilor'],
    updated: 'October 2026',
  },
  {
    category: 'itineraries',
    slug: 'rainy-day',
    title: { ro: 'Zi de ploaie lângă parc', en: 'Rainy day near the park' },
    description: {
      ro: 'Ce faci când plouă: muzee, BeFly și opțiuni de interior lângă Valea Morilor.',
      en: 'What to do when it rains: museums, BeFly and indoor options near Valea Morilor.',
    },
    intro: {
      ro: 'Dacă plouă, mută ziua la interior: muzeele din centru, Grădina BeFly și cafenelele din zonă sunt alternative confortabile. Verifică întotdeauna programul și zilele de închidere.',
      en: 'If it rains, move the day indoors: the central museums, the BeFly Garden and the area cafés are comfortable alternatives. Always check hours and closing days.',
    },
    sections: [
      {
        id: 'indoor',
        title: { ro: 'Opțiuni de interior', en: 'Indoor options' },
        content: {
          ro: 'Muzeul de Istorie a Municipiului Chișinău (inclusiv Turnul de Apă), Muzeul Național de Etnografie și Istorie Naturală și Muzeul Național de Istorie sunt în sau aproape de centru. BeFly este o opțiune apropiată de parc.',
          en: 'The Chișinău City History Museum (including the Water Tower), the National Museum of Ethnography and Natural History and the National History Museum are in or near the centre. BeFly is an option close to the park.',
        },
      },
      {
        id: 'tip',
        title: { ro: 'Sfat', en: 'Tip' },
        content: {
          ro: 'Muzeele au adesea zi de închidere (de obicei lunea); confirmă înainte. O cafenea cu terasă acoperită este refugiul cel mai apropiat de parc.',
          en: 'Museums often have a closing day (usually Monday); confirm first. A café with a covered terrace is the closest refuge to the park.',
        }, },
    ],
    faq: [
      {
        q: { ro: 'Ce muzeu e cel mai apropiat?', en: 'Which museum is closest?' },
        a: {
          ro: 'Muzeul de Istorie a Municipiului Chișinău (Turnul de Apă) este pe A. Mateevici, relativ aproape de parc.',
          en: 'The Chișinău City History Museum (Water Tower) is on A. Mateevici, relatively close to the park.',
        },
      },
    ],
    related: ['chisinau-water-tower', 'ethnography-museum', 'butterfly-garden'],
    updated: 'October 2026',
  },
  {
    category: 'itineraries',
    slug: 'park-and-museums',
    title: { ro: 'Parc și muzee', en: 'Park & museums' },
    description: {
      ro: 'Combină Valea Morilor cu muzeele Chișinăului într-o zi culturală.',
      en: 'Combine Valea Morilor with Chișinău’s museums in a cultural day.',
    },
    intro: {
      ro: 'Valea Morilor și muzeele centrului se potrivesc într-o zi: dimineața în parc, după-amiaza la muzee. Iată o ordine sugerată, cu timpi estimați.',
      en: 'Valea Morilor and the central museums fit one day: morning in the park, afternoon at museums. Here is a suggested order, with estimated times.',
    },
    sections: [
      {
        id: 'plan',
        title: { ro: 'Ordinea sugerată', en: 'Suggested order' },
        content: {
          ro: '1) Dimineața: bucla lacului și Scara Cascadelor (2 ore). 2) Prânz în zonă. 3) Plecare spre centru (vezi parc–centru). 4) Muzeul de Istorie a Municipiului (Turnul de Apă) și, opțional, Muzeul Național de Istorie. Timp total: o zi.',
          en: '1) Morning: lake loop and Cascade Stairs (2 hours). 2) Lunch in the area. 3) Head to the centre (see park-to-centre). 4) City History Museum (Water Tower) and optionally the National History Museum. Total: a full day.',
        },
      },
      {
        id: 'tip',
        title: { ro: 'Sfat', en: 'Tip' },
        content: {
          ro: 'Cumpără biletele la muzee la fața locului; confirmă zilele de închidere (adesea lunea).',
          en: 'Buy museum tickets on site; confirm closing days (often Monday).',
        },
      },
    ],
    faq: [
      {
        q: { ro: 'Se poate face într-o zi?', en: 'Can it be done in one day?' },
        a: {
          ro: 'Da, confortabil: parc dimineața și două muzee după-amiaza.',
          en: 'Yes, comfortably: the park in the morning and two museums in the afternoon.',
        },
      },
    ],
    related: ['chisinau-water-tower', 'national-history-museum', 'park-to-city-centre'],
    updated: 'October 2026',
  },
  {
    category: 'itineraries',
    slug: 'park-to-city-centre',
    title: { ro: 'De la parc la centrul istoric', en: 'From the park to the historic centre' },
    description: {
      ro: 'Cum mergi pe jos sau cu transportul de la Valea Morilor la centrul istoric al Chișinăului.',
      en: 'How to walk or take transport from Valea Morilor to Chișinău’s historic centre.',
    },
    intro: {
      ro: 'Centrul istoric (Piața Marii Adunări Naționale) este la 2,5–3 km de parc. Poți merge pe jos prin Bulevardul Dacia și Ștefan cel Mare, sau lua un troleibuz. Iată traseul pietonal.',
      en: 'The historic centre (Great National Assembly Square) is 2.5–3 km from the park. You can walk via Bulevardul Dacia and Ștefan cel Mare, or take a trolleybus. Here is the walking route.',
    },
    sections: [
      {
        id: 'walk',
        title: { ro: 'Pe jos', en: 'On foot' },
        content: {
          ro: 'Ieși pe Dacia, mergi spre centru pe Bulevardul Dacia, apoi continuă pe Bulevardul Ștefan cel Mare până la piață. Durată estimată: 35–45 minute. Distanța este o estimare.',
          en: 'Leave via Dacia, walk toward the centre on Bulevardul Dacia, then continue on Ștefan cel Mare Boulevard to the square. Estimated time: 35–45 minutes. Distance is an estimate.',
        },
      },
      {
        id: 'transit',
        title: { ro: 'Cu transportul', en: 'By transport' },
        content: {
          ro: 'Un troleibuz pe Dacia te duce spre centru; de acolo continui pe jos. Verifică linia în aplicația locală în ziua plecării.',
          en: 'A trolleybus on Dacia takes you toward the centre; from there walk on. Check the line in the local app on the day.',
        },
      },
    ],
    faq: [
      {
        q: { ro: 'Merită mersul pe jos?', en: 'Is walking worth it?' },
        a: {
          ro: 'Da, dacă vremea e bună — este o plimbare plăcută de 35–45 minute pe bulevarde largi.',
          en: 'Yes, if the weather is good — a pleasant 35–45 minute walk along wide boulevards.',
        },
      },
    ],
    related: ['national-history-museum', 'triumphal-arch-cathedral', 'wine-after-the-park'],
    updated: 'October 2026',
  },
];
