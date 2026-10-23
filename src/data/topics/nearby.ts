import { Topic } from './types';

export const nearbyTopics: Topic[] = [
  {
    category: 'nearby',
    slug: 'chisinau-water-tower',
    title: { ro: 'Turnul de Apă și Muzeul de Istorie al Chișinăului', en: 'The Water Tower & Chișinău City History Museum' },
    description: {
      ro: 'Turnul de Apă (Muzeul de Istorie a Municipiului Chișinău) de pe A. Mateevici: cum ajungi de la parc și ce vezi.',
      en: 'The Water Tower (Chișinău City History Museum) on A. Mateevici: how to get there from the park and what you see.',
    },
    intro: {
      ro: 'Muzeul de Istorie a Municipiului Chișinău, care include Turnul de Apă, este listat la adresa A. Mateevici 60/A, relativ aproape de Valea Morilor. Este o opțiune culturală la scurtă distanță de parc.',
      en: 'The Chișinău City History Museum, which includes the Water Tower, is listed at A. Mateevici 60/A, relatively close to Valea Morilor. It is a cultural option a short distance from the park.',
    },
    sections: [
      {
        id: 'about',
        title: { ro: 'Despre muzeu', en: 'About the museum' },
        content: {
          ro: 'Muzeul prezintă istoria orașului Chișinău, iar Turnul de Apă este un reper arhitectural cunoscut. Expozițiile și programul se verifică pe site-ul oficial al muzeului.',
          en: 'The museum presents the history of Chișinău, and the Water Tower is a well-known architectural landmark. Exhibitions and hours are on the museum’s official site.',
        },
      },
      {
        id: 'route',
        title: { ro: 'Rută de la parc', en: 'Route from the park' },
        content: {
          ro: 'De la intrarea de pe Dacia, mergi pe jos spre Strada A. Mateevici (distanță estimată la câteva minute) sau ia un troleibuz pe Dacia. Confirmă adresa exactă și orarul înainte.',
          en: 'From the Dacia entrance, walk toward A. Mateevici Street (estimated a few minutes) or take a trolleybus on Dacia. Confirm the exact address and hours beforehand.',
        },
      },
    ],
    faq: [
      {
        q: { ro: 'Este departe de parc?', en: 'Is it far from the park?' },
        a: {
          ro: 'Nu — este pe A. Mateevici, la câteva minute de mers pe jos de intrarea de pe Dacia.',
          en: 'No — it is on A. Mateevici, a few minutes’ walk from the Dacia entrance.',
        },
      },
      {
        q: { ro: 'Când este deschis?', en: 'When is it open?' },
        a: {
          ro: 'Programul se verifică pe site-ul oficial; muzeele au adesea o zi de închidere săptămânală.',
          en: 'Hours are on the official site; museums often have a weekly closing day.',
        },
      },
    ],
    related: ['ethnography-museum', 'national-history-museum', 'rainy-day'],
    updated: 'October 2026',
    verifiedNote: {
      ro: 'Adresa confirmată din sursele muzeului (octombrie 2026).',
      en: 'Address confirmed from museum sources (October 2026).',
    },
  },
  {
    category: 'nearby',
    slug: 'ethnography-museum',
    title: { ro: 'Muzeul Național de Etnografie și Istorie Naturală', en: 'The National Museum of Ethnography and Natural History' },
    description: {
      ro: 'Muzeul de Etnografie și Istorie Naturală de pe Mihail Kogălniceanu 82: cum ajungi și ce expune.',
      en: 'The Ethnography and Natural History Museum on Mihail Kogălniceanu 82: how to get there and what it shows.',
    },
    intro: {
      ro: 'Acest muzeu este listat la adresa Mihail Kogălniceanu 82, în centrul Chișinăului. Reunește colecții de cultură populară și natură, potrivit pentru o zi ploioasă sau o vizită culturală după parc.',
      en: 'This museum is listed at Mihail Kogălniceanu 82, in central Chișinău. It brings together folk-culture and nature collections, good for a rainy day or a cultural visit after the park.',
    },
    sections: [
      {
        id: 'about',
        title: { ro: 'Despre muzeu', en: 'About the museum' },
        content: {
          ro: 'Muzeul este cunoscut pentru colecțiile de etnografie și istorie naturală ale Moldovei. Detaliile de expoziții și bilete se verifică pe site-ul oficial.',
          en: 'The museum is known for Moldova’s ethnography and natural-history collections. Exhibition details and tickets are on the official site.',
        },
      },
      {
        id: 'route',
        title: { ro: 'Rută de la parc', en: 'Route from the park' },
        content: {
          ro: 'De la parc, coboară spre centru pe Bulevardul Dacia / Ștefan cel Mare, apoi spre Mihail Kogălniceanu. Poți merge pe jos (35–45 min) sau cu troleibuzul. Confirmă adresa și orarul.',
          en: 'From the park, head to the centre via Dacia / Ștefan cel Mare, then toward Mihail Kogălniceanu. Walk (35–45 min) or take a trolleybus. Confirm the address and hours.',
        },
      },
    ],
    faq: [
      {
        q: { ro: 'Este bun pentru copii?', en: 'Is it good for children?' },
        a: {
          ro: 'Colecțiile de natură și dioramele pot fi interesante pentru copii; confirmă la fața locului.',
          en: 'The nature collections and dioramas can interest children; confirm on site.',
        },
      },
    ],
    related: ['chisinau-water-tower', 'national-history-museum', 'rainy-day'],
    updated: 'October 2026',
    verifiedNote: {
      ro: 'Adresa confirmată din site-ul oficial al muzeului (octombrie 2026).',
      en: 'Address confirmed from the museum’s official site (October 2026).',
    },
  },
  {
    category: 'nearby',
    slug: 'national-history-museum',
    title: { ro: 'Muzeul Național de Istorie a Moldovei', en: 'The National History Museum of Moldova' },
    description: {
      ro: 'Muzeul Național de Istorie a Moldovei de pe Bulevardul Ștefan cel Mare: cum ajungi de la parc.',
      en: 'The National History Museum of Moldova on Ștefan cel Mare Boulevard: how to get there from the park.',
    },
    intro: {
      ro: 'Muzeul Național de Istorie a Moldovei se află pe Bulevardul Ștefan cel Mare, în centru, vizavi de Piața Marii Adunări Naționale. Este cel mai mare muzeu de istorie al țării.',
      en: 'The National History Museum of Moldova is on Ștefan cel Mare Boulevard, in the centre, opposite the Great National Assembly Square. It is the country’s largest history museum.',
    },
    sections: [
      {
        id: 'about',
        title: { ro: 'Despre muzeu', en: 'About the museum' },
        content: {
          ro: 'Colecțiile acoperă istoria Moldovei de la antichitate la prezent. Biletele și expozițiile temporare se verifică pe site-ul oficial.',
          en: 'The collections cover Moldova’s history from antiquity to the present. Tickets and temporary exhibitions are on the official site.',
        },
      },
      {
        id: 'route',
        title: { ro: 'Rută de la parc', en: 'Route from the park' },
        content: {
          ro: 'Mergi pe jos de la parc spre centru (35–45 min) pe Dacia și Ștefan cel Mare, sau cu troleibuzul până în centru. Confirmă orarul și ziua de închidere.',
          en: 'Walk from the park to the centre (35–45 min) via Dacia and Ștefan cel Mare, or take a trolleybus to the centre. Confirm hours and closing day.',
        },
      },
    ],
    faq: [
      {
        q: { ro: 'Cât durează vizita?', en: 'How long does a visit take?' },
        a: {
          ro: 'În medie 1–2 ore, în funcție de interes. Confirmă orarul înainte.',
          en: 'On average 1–2 hours, depending on interest. Confirm hours beforehand.',
        },
      },
    ],
    related: ['national-art-museum', 'chisinau-water-tower', 'park-to-city-centre'],
    updated: 'October 2026',
  },
  {
    category: 'nearby',
    slug: 'national-art-museum',
    title: { ro: 'Muzeul Național de Artă al Moldovei', en: 'The National Art Museum of Moldova' },
    description: {
      ro: 'Muzeul Național de Artă de pe Bulevardul Ștefan cel Mare: arte plastice și cum ajungi de la parc.',
      en: 'The National Art Museum on Ștefan cel Mare Boulevard: fine art and how to get there from the park.',
    },
    intro: {
      ro: 'Muzeul Național de Artă al Moldovei se află pe Bulevardul Ștefan cel Mare, în centru, aproape de Muzeul Național de Istorie. Găzduiește colecții de artă europeană, rusă și moldovenească.',
      en: 'The National Art Museum of Moldova is on Ștefan cel Mare Boulevard, in the centre, near the National History Museum. It holds European, Russian and Moldovan art collections.',
    },
    sections: [
      {
        id: 'about',
        title: { ro: 'Despre muzeu', en: 'About the museum' },
        content: {
          ro: 'Colecțiile includ pictură, sculptură și artă decorativă. Programul și biletele se verifică pe site-ul oficial.',
          en: 'The collections include painting, sculpture and decorative art. Hours and tickets are on the official site.',
        },
      },
      {
        id: 'route',
        title: { ro: 'Rută de la parc', en: 'Route from the park' },
        content: {
          ro: 'Asemănătoare cu Muzeul Național de Istorie: pe jos 35–45 min sau cu troleibuzul spre centru. Confirmă adresa exactă și orarul.',
          en: 'Similar to the National History Museum: walk 35–45 min or trolleybus to the centre. Confirm the exact address and hours.',
        },
      },
    ],
    faq: [
      {
        q: { ro: 'Este vizavi de Muzeul de Istorie?', en: 'Is it opposite the History Museum?' },
        a: {
          ro: 'Ambele sunt pe Bulevardul Ștefan cel Mare, în centru, la scurtă distanță una de alta.',
          en: 'Both are on Ștefan cel Mare Boulevard, in the centre, a short distance apart.',
        },
      },
    ],
    related: ['national-history-museum', 'triumphal-arch-cathedral'],
    updated: 'October 2026',
  },
  {
    category: 'nearby',
    slug: 'moldexpo',
    title: { ro: 'Moldexpo', en: 'Moldexpo' },
    description: {
      ro: 'Moldexpo, centrul de expoziții de lângă Valea Morilor: evenimente, intrare și cum ajungi.',
      en: 'Moldexpo, the exhibition centre near Valea Morilor: events, entrance and how to get there.',
    },
    intro: {
      ro: 'Moldexpo este un centru de expoziții și târguri situat în apropierea parcului, conform surselor locale de turism. Găzduiește târguri și evenimente de-a lungul anului.',
      en: 'Moldexpo is an exhibition and fairs centre near the park, per local tourism sources. It hosts trade fairs and events through the year.',
    },
    sections: [
      {
        id: 'about',
        title: { ro: 'Despre Moldexpo', en: 'About Moldexpo' },
        content: {
          ro: 'Este un complex expozițional folosit pentru târguri, saloane auto și evenimente sezoniere. Accesul și biletele depind de evenimentul curent — verifică site-ul oficial al Moldexpo.',
          en: 'It is an exhibition complex used for trade fairs, auto shows and seasonal events. Access and tickets depend on the current event — check Moldexpo’s official site.',
        },
      },
      {
        id: 'route',
        title: { ro: 'Rută de la parc', en: 'Route from the park' },
        content: {
          ro: 'Moldexpo este la scurtă distanță de parc, pe partea sa; mergi pe jos spre complex (distanță estimată). Pentru evenimente mari, urmează indicatoarele și intrarea desemnată.',
          en: 'Moldexpo is a short distance from the park, on its side; walk toward the complex (estimated distance). For big events, follow signs and the designated entrance.',
        },
      },
    ],
    faq: [
      {
        q: { ro: 'Este deschis vizitatorilor oricând?', en: 'Is it open to visitors any time?' },
        a: {
          ro: 'Clădirea este accesibilă în timpul evenimentelor; verifică site-ul oficial pentru programul târgurilor.',
          en: 'The building is accessible during events; check the official site for fair schedules.',
        },
      },
    ],
    related: ['park-to-city-centre', 'green-theatre'],
    updated: 'October 2026',
    verifiedNote: {
      ro: 'Vecinătatea cu parcul confirmată din surse locale de turism (octombrie 2026).',
      en: 'Proximity to the park confirmed from local tourism sources (October 2026).',
    },
  },
  {
    category: 'nearby',
    slug: 'dendrarium-comparison',
    title: { ro: 'Dendrarium vs Valea Morilor', en: 'Dendrarium vs Valea Morilor' },
    description: {
      ro: 'Diferențele dintre Dendrariumul din Chișinău și Valea Morilor: ce alegi și cum ajungi la fiecare.',
      en: 'Differences between Chișinău Dendrarium and Valea Morilor: which to choose and how to reach each.',
    },
    intro: {
      ro: 'Dendrariumul este o colecție arboricolă (arboretum) în sectorul Buiucani, mai aproape de Valea Morilor decât Grădina Botanică Națională (care este în Botanica, departe). Diferența principală: Valea Morilor este un parc cu lac și promenadă, Dendrariumul este o zonă de arbori și alei.',
      en: 'The Dendrarium is a tree collection (arboretum) in the Buiucani sector, closer to Valea Morilor than the National Botanical Garden (which is in Botanica, far away). The key difference: Valea Morilor is a park with a lake and promenade, the Dendrarium is a tree and path area.',
    },
    sections: [
      {
        id: 'compare',
        title: { ro: 'Comparație', en: 'Comparison' },
        content: {
          ro: 'Valea Morilor: lac, Scara Cascadelor, spații de joacă, terase — ideal pentru plimbare și timp liber. Dendrariumul: alei printre arbori, liniște, potrivit pentru o plimbare naturalistă. Ambele sunt în Buiucani.',
          en: 'Valea Morilor: lake, Cascade Stairs, play areas, cafés — ideal for a stroll and leisure. The Dendrarium: paths among trees, quiet, good for a nature walk. Both are in Buiucani.',
        },
      },
      {
        id: 'route',
        title: { ro: 'Cum ajungi la Dendrarium', en: 'How to reach the Dendrarium' },
        content: {
          ro: 'Dendrariumul este în același sector Buiucani; de la Valea Morilor mergi spre el cu troleibuzul sau pe jos, distanță estimată. Confirmă adresa și programul (poate avea taxă de intrare) pe sursele locale.',
          en: 'The Dendrarium is in the same Buiucani sector; from Valea Morilor go by trolleybus or on foot, estimated distance. Confirm the address and hours (it may charge entry) via local sources.',
        },
      },
    ],
    faq: [
      {
        q: { ro: 'Care e mai aproape de parc?', en: 'Which is closer to the park?' },
        a: {
          ro: 'Dendrariumul (Buiucani), nu Grădina Botanică Națională, care este în Botanica, departe de parc.',
          en: 'The Dendrarium (Buiucani), not the National Botanical Garden, which is in Botanica, far from the park.',
        },
      },
    ],
    related: ['lake-loop', 'park-to-city-centre'],
    updated: 'October 2026',
  },
  {
    category: 'nearby',
    slug: 'stefan-cel-mare-park',
    title: { ro: 'Parcul „Ștefan cel Mare”', en: 'Ștefan cel Mare Park' },
    description: {
      ro: 'Parcul „Ștefan cel Mare și Sfânt” din centru: cum îl combini cu Valea Morilor.',
      en: 'Ștefan cel Mare Park in the centre: how to combine it with Valea Morilor.',
    },
    intro: {
      ro: 'Parcul „Ștefan cel Mare și Sfânt” este parcursul central al Chișinăului, pe Bulevardul Ștefan cel Mare, la circa 2,5–3 km de Valea Morilor. Este o oprire naturală pe drumul spre centru.',
      en: 'Ștefan cel Mare Park is Chișinău’s central boulevard park, on Ștefan cel Mare Boulevard, about 2.5–3 km from Valea Morilor. It is a natural stop on the way to the centre.',
    },
    sections: [
      {
        id: 'about',
        title: { ro: 'Despre parc', en: 'About the park' },
        content: {
          ro: 'Este un parc de bulevard, cu alei, statui și spații verzi, legat de centrul istoric. După Valea Morilor, poți continua pe jos sau cu troleibuzul spre el.',
          en: 'It is a boulevard park with paths, statues and green spaces, tied to the historic centre. After Valea Morilor, continue on foot or by trolleybus toward it.',
        },
      },
      {
        id: 'combine',
        title: { ro: 'Cum îl combini', en: 'How to combine' },
        content: {
          ro: 'Planul parc–centru trece pe lângă el; oprește-te pentru o plimbare scurtă înainte de muzee sau cină.',
          en: 'The park-to-centre route passes by it; stop for a short walk before the museums or dinner.',
        },
      },
    ],
    faq: [
      {
        q: { ro: 'Este departe de Valea Morilor?', en: 'Is it far from Valea Morilor?' },
        a: {
          ro: 'Aproximativ 2,5–3 km; o plimbare de 35–45 minute sau un mijloc de transport.',
          en: 'Roughly 2.5–3 km; a 35–45 minute walk or a ride.',
        },
      },
    ],
    related: ['park-to-city-centre', 'triumphal-arch-cathedral'],
    updated: 'October 2026',
  },
  {
    category: 'nearby',
    slug: 'triumphal-arch-cathedral',
    title: { ro: 'Arcul de Triumf și Catedrala', en: 'The Triumphal Arch & Cathedral' },
    description: {
      ro: 'Arcul de Triumf și Catedrala Națională din centru: cum ajungi de la parc și ce vezi.',
      en: 'The Triumphal Arch and the National Cathedral in the centre: how to get there from the park and what to see.',
    },
    intro: {
      ro: 'Arcul de Triumf și Catedrala Națională (Catedrala „Nașterea Domnului”) se află în centrul Chișinăului, în jurul Pieței Marii Adunări Naționale. Sunt repere istorice la capătul traseului parc–centru.',
      en: 'The Triumphal Arch and the National Cathedral („Nașterea Domnului”) are in central Chișinău, around the Great National Assembly Square. They are historic landmarks at the end of the park-to-centre route.',
    },
    sections: [
      {
        id: 'about',
        title: { ro: 'Despre repere', en: 'About the landmarks' },
        content: {
          ro: 'Arcul de Triumf este un monument mic, iar Catedrala Națională este o biserică mare, ambele în piața centrală. Sunt puncte fotogenice și de orientare.',
          en: 'The Triumphal Arch is a small monument, and the National Cathedral is a large church, both on the central square. They are photogenic and good for orientation.',
        },
      },
      {
        id: 'route',
        title: { ro: 'Rută de la parc', en: 'Route from the park' },
        content: {
          ro: 'Urmează traseul parc–centru pe Dacia și Ștefan cel Mare până la piață (35–45 min pe jos). Confirmă că accesul în catedrală este permis în timpul vizitei.',
          en: 'Follow the park-to-centre route via Dacia and Ștefan cel Mare to the square (35–45 min on foot). Confirm cathedral access is allowed during your visit.',
        },
      },
    ],
    faq: [
      {
        q: { ro: 'Se poate vizita catedrala?', en: 'Can the cathedral be visited?' },
        a: {
          ro: 'În general este deschisă vizitatorilor; confirmă programul și regulile de îmbrăcăminte la fața locului.',
          en: 'Generally open to visitors; confirm hours and dress rules on site.',
        },
      },
    ],
    related: ['park-to-city-centre', 'stefan-cel-mare-park', 'national-history-museum'],
    updated: 'October 2026',
  },
];
