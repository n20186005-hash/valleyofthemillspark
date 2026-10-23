import { Topic } from './types';

export const activitiesTopics: Topic[] = [
  {
    category: 'activities',
    slug: 'beach',
    title: { ro: 'Plajă și zonă de apă', en: 'Beach & water area' },
    description: {
      ro: 'Plaja și malul lacului Valea Morilor: unde stai la soare, ce este permis și ce nu în apă.',
      en: 'The beach and lakeshore at Valea Morilor: where to sit in the sun, what is allowed and what is not in the water.',
    },
    intro: {
      ro: 'Lacul Valea Morilor are un mal cu zonă de plajă și spații de stat la soare, populare vara. Înotul nu este însă o activitate confirmată și reglementată — tratată ca nerecomandată decât dacă autoritățile o permit explicit.',
      en: 'Valea Morilor lake has a shore with a beach area and sunbathing spots, popular in summer. Swimming, however, is not a confirmed, regulated activity — treat it as not recommended unless the authorities explicitly permit it.',
    },
    sections: [
      {
        id: 'shore',
        title: { ro: 'Malul și plaja', en: 'The shore and beach' },
        content: {
          ro: 'Zona de plajă este la marginea lacului, cu iarbă și locuri de stat. Este potrivită pentru relaxare și joacă pe uscat, nu neapărat pentru baie.',
          en: 'The beach area is at the lake edge, with grass and seating. It suits relaxation and play on land, not necessarily bathing.',
        },
      },
      {
        id: 'swim',
        title: { ro: 'Înotul — ce trebuie să știi', en: 'Swimming — what to know' },
        content: {
          ro: 'Nu am găsit o reglementare oficială care să permită înotul în lac. Recomandăm să nu intri în apă decât dacă autoritățile locale afișează clar că este permis și supravegheat.',
          en: 'We found no official rule permitting swimming in the lake. We recommend not entering the water unless local authorities clearly post that it is allowed and supervised.',
        },
      },
    ],
    faq: [
      {
        q: { ro: 'Se poate înota în lac?', en: 'Can you swim in the lake?' },
        a: {
          ro: 'Nu este o activitate confirmată și reglementată; recomandăm prudență și respectarea indicațiilor locale.',
          en: 'It is not a confirmed, regulated activity; we advise caution and following local guidance.',
        },
      },
      {
        q: { ro: 'Este plajă cu nisip?', en: 'Is there a sandy beach?' },
        a: {
          ro: 'Există o zonă de mal amenajată pentru stat la soare; verifică la fața locului condiția exactă a sezonului.',
          en: 'There is a tended shore area for sunbathing; check the exact seasonal condition on site.',
        },
      },
    ],
    related: ['boating', 'practical-information', 'half-day'],
    updated: 'October 2026',
    verifiedNote: {
      ro: 'Informațiile despre înot verificate în octombrie 2026; nu există reglementare oficială confirmată pentru baie.',
      en: 'Swimming information checked in October 2026; no confirmed official rule permitting bathing.',
    },
  },
  {
    category: 'activities',
    slug: 'boating',
    title: { ro: 'Bărci și activități pe apă', en: 'Boating & water activities' },
    description: {
      ro: 'Închirierea bărcilor pe lacul Valea Morilor: cine operează, sezonul și tarifele — verificate înainte.',
      en: 'Boat rental on Valea Morilor lake: who operates, the season and fees — verify before you go.',
    },
    intro: {
      ro: 'Lacul este suficient de mare pentru bărci de agrement în sezonul cald. Închirierea este de obicei operată de terți, sezonier. Înainte de a planifica, confirmă că serviciul funcționează în anul curent și tarifele aferente.',
      en: 'The lake is large enough for pleasure boats in the warm season. Rental is usually run by third parties, seasonally. Before planning, confirm the service is operating in the current year and its fees.',
    },
    sections: [
      {
        id: 'operator',
        title: { ro: 'Cine operează', en: 'Who operates' },
        content: {
          ro: 'Închirierea de bărci este un serviciu concesionat, nu al parcului. Operatorul și punctul de plecare pot fi la malul lacului, în zona centrală. Nu putem confirma un operator fix; caută la fața locului sau pe surse locale.',
          en: 'Boat rental is a concession service, not the park’s. The operator and launch point are usually at the lake shore in the central area. We cannot confirm a fixed operator; look on site or in local sources.',
        },
      },
      {
        id: 'season',
        title: { ro: 'Sezon și tarife', en: 'Season and fees' },
        content: {
          ro: 'De regulă funcționează în lunile calde (aproximativ mai–septembrie), cu vreme bună. Tarifele sunt stabilite de operator; întreabă la fața locului. Nu prelua o recomandare istorică ca fiind valabilă în prezent.',
          en: 'It typically runs in the warm months (roughly May–September) in good weather. Fees are set by the operator; ask on site. Do not treat a past mention as valid today.',
        },
      },
    ],
    faq: [
      {
        q: { ro: 'Se închiriază bărci acum?', en: 'Are boats rented right now?' },
        a: {
          ro: 'Serviciul este sezonier și operat de terți. Confirmă la fața locului că funcționează în anul curent.',
          en: 'The service is seasonal and third-party run. Confirm on site that it is operating in the current year.',
        },
      },
      {
        q: { ro: 'Cât costă?', en: 'How much does it cost?' },
        a: {
          ro: 'Tariful este stabilit de operatorul local; îl afli la punctul de închiriere.',
          en: 'The rate is set by the local operator; you find it at the rental point.',
        },
      },
    ],
    related: ['beach', 'practical-information', 'half-day'],
    updated: 'October 2026',
    verifiedNote: {
      ro: 'Serviciul de închiriat bărci este sezonier și terț; verifică la fața locului înainte de a planifica.',
      en: 'Boat rental is seasonal and third-party; check on site before planning.',
    },
  },
  {
    category: 'activities',
    slug: 'butterfly-garden',
    title: { ro: 'Grădina BeFly (fluturi)', en: 'The BeFly Butterfly Garden' },
    description: {
      ro: 'BeFly, grădina de fluturi din Valea Morilor: unde se află, pentru cine este potrivită și ce orar să verifici.',
      en: 'BeFly, the butterfly garden in Valea Morilor: where it is, who it suits and what hours to check.',
    },
    intro: {
      ro: 'BeFly este o atracție pentru copii și familii, listată de sursele locale de turism pe Strada Anton Crihan, în apropierea parcului. Este o experiență în interior, potrivită ca alternativă la plimbarea pe lac.',
      en: 'BeFly is a child- and family-friendly attraction listed by local tourism sources on Anton Crihan Street, near the park. It is an indoor experience, good as an alternative to the lakeside walk.',
    },
    sections: [
      {
        id: 'location',
        title: { ro: 'Unde se află', en: 'Where it is' },
        content: {
          ro: 'Adresa indicată de sursele locale este Strada Anton Crihan, în zona parcului. De la intrarea de pe Dacia este o scurtă plimbare. Confirmă adresa exactă și orarul înainte de vizită.',
          en: 'Local sources give the address as Anton Crihan Street, in the park area. It is a short walk from the Dacia entrance. Confirm the exact address and hours before visiting.',
        },
      },
      {
        id: 'who',
        title: { ro: 'Pentru cine este', en: 'Who it is for' },
        content: {
          ro: 'Este potrivită familiilor cu copii și celor pasionați de natură. Se combină ușor cu o vizită în parc și cu o oprire la masă în zonă.',
          en: 'It suits families with children and nature enthusiasts. It pairs easily with a park visit and a meal in the area.',
        },
      },
    ],
    faq: [
      {
        q: { ro: 'Este în interiorul parcului?', en: 'Is it inside the park?' },
        a: {
          ro: 'Sursele locale o plasează pe Strada Anton Crihan, în apropierea parcului, nu neapărat în interiorul său.',
          en: 'Local sources place it on Anton Crihan Street, near the park, not necessarily inside it.',
        },
      },
      {
        q: { ro: 'Trebuie să verific ceva?', en: 'What should I check?' },
        a: {
          ro: 'Orarul și tariful de intrare — confirmă pe sursele locale înainte de a merge.',
          en: 'The opening hours and entry fee — confirm via local sources before going.',
        },
      },
    ],
    related: ['family-half-day', 'little-prince', 'family-restaurants'],
    updated: 'October 2026',
    verifiedNote: {
      ro: 'Locația și existența confirmate din surse locale de turism (octombrie 2026); orarul și tariful se verifică local.',
      en: 'Location and existence confirmed from local tourism sources (October 2026); hours and fee to be checked locally.',
    },
  },
  {
    category: 'activities',
    slug: 'photography-sunset',
    title: { ro: 'Fotografie și apus', en: 'Photography & sunset' },
    description: {
      ro: 'Cele mai bune locuri de fotografiat în Valea Morilor și unde prinzi apusul peste lac.',
      en: 'The best photo spots in Valea Morilor and where to catch the sunset over the lake.',
    },
    intro: {
      ro: 'Lacul, insula cu punte, Scara Cascadelor și aleile umbroase oferă cadre variate. Apusul peste apă este momentul cel mai fotografiat, mai ales din zona promenadei centrale.',
      en: 'The lake, the island with its bridge, the Cascade Stairs and the shady paths offer varied frames. Sunset over the water is the most photographed moment, especially from the central promenade.',
    },
    sections: [
      {
        id: 'spots',
        title: { ro: 'Locuri de cadru', en: 'Framing spots' },
        content: {
          ro: 'Promenada centrală cu vedere la insulă, treptele Scării Cascadelor și aleile de pe malul opus sunt punctele clasice. Dimineața lumina vine dinspre apă; seara, spre apus.',
          en: 'The central promenade with the island view, the Cascade Stairs steps and the paths on the opposite shore are the classic points. In the morning light comes from the water; in the evening, toward sunset.',
        },
      },
      {
        id: 'settings',
        title: { ro: 'Sfaturi tehnice', en: 'Technical tips' },
        content: {
          ro: 'Pentru apus, așteaptă ultimele 20–30 de minute de lumină și folosește silueta insulei ca prim-plan. Un obiectiv mai larg capturează lacul și cerul.',
          en: 'For sunset, wait for the last 20–30 minutes of light and use the island silhouette as a foreground. A wider lens captures the lake and sky.',
        },
      },
    ],
    faq: [
      {
        q: { ro: 'Care este cel mai bun loc de apus?', en: 'What is the best sunset spot?' },
        a: {
          ro: 'Promenada centrală cu vedere la lac și insulă; aleea opusă oferă o perspectivă mai linistită.',
          en: 'The central promenade with the lake and island view; the opposite path gives a calmer perspective.',
        },
      },
      {
        q: { ro: 'Se poate fotografia seara?', en: 'Can I photograph in the evening?' },
        a: {
          ro: 'Da, parcul este iluminat pe alocuri; folosește un trepied pentru expuneri mai lungi.',
          en: 'Yes, parts of the park are lit; use a tripod for longer exposures.',
        },
      },
    ],
    related: ['cascade-stairs', 'lake-loop', 'couples-evening'],
    updated: 'October 2026',
  },
  {
    category: 'activities',
    slug: 'running',
    title: { ro: 'Alergare și fitness', en: 'Running & fitness' },
    description: {
      ro: 'Unde alergi în Valea Morilor: traseu, suprafață, distanță și ce să eviți.',
      en: 'Where to run in Valea Morilor: route, surface, distance and what to avoid.',
    },
    intro: {
      ro: 'Bucla de jurul lacului este traseul preferat de alergători: plată, pavată și suficient de lungă pentru un antrenament ușor. Dimineața devreme este cel mai liber moment.',
      en: 'The loop around the lake is runners’ favourite route: flat, paved and long enough for an easy workout. Early morning is the most open time.',
    },
    sections: [
      {
        id: 'route',
        title: { ro: 'Traseul de alergare', en: 'Running route' },
        content: {
          ro: 'Urmează aleea pavată de lângă lac, în buclă completă. O singură tură este estimată la 2–3 km; poți face mai multe pentru distanța dorită. Vezi și pagina traseului de jurul lacului.',
          en: 'Follow the paved lakeside path in a full loop. One lap is estimated at 2–3 km; do several for your target distance. See also the lake loop page.',
        },
      },
      {
        id: 'surface',
        title: { ro: 'Suprafață și partajare', en: 'Surface and sharing' },
        content: {
          ro: 'Alea este pavată și împărțită cu pietoni și bicicliști. Păstrează dreapta și ești atent la copii și cărucioare. Porțiunile de lângă apă pot fi alunecoase dimineața.',
          en: 'The path is paved and shared with walkers and cyclists. Keep right and watch for children and strollers. The waterside sections can be slippery in the morning.',
        },
      },
    ],
    faq: [
      {
        q: { ro: 'Este sigur să alergi dimineața?', en: 'Is it safe to run in the morning?' },
        a: {
          ro: 'Da, parcul este frecventat de alergători la primele ore; alege aleile principale, bine luminate.',
          en: 'Yes, the park is used by runners in the early hours; choose the main, well-lit paths.',
        },
      },
      {
        q: { ro: 'Se poate cu bicicleta?', en: 'Can you cycle?' },
        a: {
          ro: 'Aleile sunt partajate; respectă pietonii și limitează viteza.',
          en: 'The paths are shared; respect pedestrians and keep speed low.',
        },
      },
    ],
    related: ['lake-loop', 'practical-information', 'photography-sunset'],
    updated: 'October 2026',
  },
];
