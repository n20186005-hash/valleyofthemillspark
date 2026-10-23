import { Topic } from './types';

export const discoverTopics: Topic[] = [
  {
    category: 'discover',
    slug: 'cascade-stairs',
    title: { ro: 'Scara Cascadelor', en: 'The Cascade Stairs' },
    description: {
      ro: 'Scara Cascadelor din Valea Morilor: unde se află, cum arată și de unde faci cele mai bune fotografii.',
      en: 'The Cascade Stairs in Valea Morilor: where they are, what they look like and where to take the best photos.',
    },
    intro: {
      ro: 'Scara Cascadelor este una dintre cele mai fotografiate lucrări din parc: o cascadă ornamentală în trepte, așezată la malul lacului. Este un punct de întâlnire și un reper ușor de recunoscut.',
      en: 'The Cascade Stairs are one of the most-photographed features in the park: a stepped ornamental cascade set at the lake shore. It is a meeting point and an easy landmark to recognise.',
    },
    sections: [
      {
        id: 'location',
        title: { ro: 'Unde se află', en: 'Where it is' },
        content: {
          ro: 'Se află la marginea lacului, la scurtă distanță de intrarea de pe Bulevardul Dacia. Urmează aleea de lângă apă spre centrul parcului și o vei recunoaște după treptele și apa care curge.',
          en: 'It sits at the edge of the lake, a short walk from the Bulevardul Dacia entrance. Follow the waterside path toward the centre of the park and you will recognise it by its steps and flowing water.',
        },
      },
      {
        id: 'what',
        title: { ro: 'Cum arată', en: 'What it looks like' },
        content: {
          ro: 'Este o construcție în trepte cu apă care curge în cascadă, adesea iluminată seara. În jur sunt bănci și spații de stat, iar apa reflectă luminile parcului.',
          en: 'It is a stepped structure with water cascading down, often lit in the evening. Around it are benches and seating areas, and the water reflects the park’s lights.',
        },
      },
      {
        id: 'photos',
        title: { ro: 'Fotografii', en: 'Photography' },
        content: {
          ro: 'Cele mai bune cadre sunt din față, cu lacul în fundal, și de pe aleea opusă. Lumina blândă de dimineață sau apusul dau rezultate frumoase. Vezi și pagina noastră despre fotografie și apus.',
          en: 'The best frames are from the front with the lake behind, and from the opposite path. Soft morning light or sunset gives lovely results. See also our photography & sunset page.',
        },
      },
    ],
    faq: [
      {
        q: { ro: 'Este accesibil cu căruciorul?', en: 'Is it stroller accessible?' },
        a: {
          ro: 'Alea de acces este pavată, dar treptele cascadei în sine nu sunt destinate circulației; te poți opri pe aleea de lângă.',
          en: 'The access path is paved, but the cascade steps themselves are not for walking; you can stop on the path beside them.',
        },
      },
      {
        q: { ro: 'Este iluminată seara?', en: 'Is it lit in the evening?' },
        a: {
          ro: 'Adesea da, ceea ce o face un punct popular pentru plimbările de seară. Confirmă în timpul vizitei.',
          en: 'Often yes, which makes it a popular spot for evening walks. Confirm during your visit.',
        },
      },
    ],
    related: ['lake-loop', 'photography-sunset', 'entrances-map'],
    updated: 'October 2026',
  },
  {
    category: 'discover',
    slug: 'little-prince',
    title: { ro: 'Statuia Micul Prinț', en: 'The Little Prince statue' },
    description: {
      ro: 'Unde găsești statuia Micul Prinț din Valea Morilor și cum să o folosești într-o vizită cu copiii.',
      en: 'Where to find the Little Prince statue in Valea Morilor and how to include it in a family visit.',
    },
    intro: {
      ro: 'În parc se află o statuie a Micului Prinț, personajul lui Antoine de Saint-Exupéry, confirmată de sursele locale de turism. Este un reper îndrăgit de familii și un punct de oprire potrivit copiilor.',
      en: 'The park has a statue of the Little Prince, Saint-Exupéry’s character, confirmed by local tourism sources. It is a family favourite and a good stop for children.',
    },
    sections: [
      {
        id: 'find',
        title: { ro: 'Cum o găsești', en: 'How to find it' },
        content: {
          ro: 'Statuia este în zona verde a parcului, la mică distanță de aleea lacului. Nu are un număr fix de la intrare — întreabă la info sau urmărește indicatoarele către spațiile de joacă din apropiere.',
          en: 'The statue is in the park’s green area, a short distance from the lake path. It has no fixed number from the entrance — ask at info or follow signs to the nearby play areas.',
        },
      },
      {
        id: 'kids',
        title: { ro: 'Cu copiii', en: 'With children' },
        content: {
          ro: 'Este o oprire potrivită într-o plimbare cu cei mici: poți asocia statuia cu spațiul de joacă și cu o zonă de picnic. Povestea Micului Prinț face vizita mai jucăușă.',
          en: 'It is a good stop on a walk with little ones: pair the statue with the play area and a picnic spot. The Little Prince story makes the visit more playful.',
        },
      },
    ],
    faq: [
      {
        q: { ro: 'Este o statuie reală în parc?', en: 'Is there really a statue in the park?' },
        a: {
          ro: 'Da, o statuie a Micului Prinț este menționată în sursele locale de turism ale Chișinăului.',
          en: 'Yes, a Little Prince statue is listed in Chișinău’s local tourism sources.',
        },
      },
      {
        q: { ro: 'Este aproape de locul de joacă?', en: 'Is it near the playground?' },
        a: {
          ro: 'De obicei se află în zona verde cu spații de joacă; confirmă poziția exactă la fața locului.',
          en: 'It is usually in the green area with play spaces; confirm the exact position on site.',
        },
      },
    ],
    related: ['family-half-day', 'lake-loop', 'butterfly-garden'],
    updated: 'October 2026',
  },
  {
    category: 'discover',
    slug: 'green-theatre',
    title: { ro: 'Teatrul Verde', en: 'The Green Theatre' },
    description: {
      ro: 'Teatrul Verde din Valea Morilor: ce este, ce evenimente găzduiește și de unde intri la spectole.',
      en: 'The Green Theatre in Valea Morilor: what it is, what events it hosts and where to enter for shows.',
    },
    intro: {
      ro: 'Teatrul Verde este un spațiu de spectacole în aer liber din parc. În sezonul cald găzduiește uneori concerte și evenimente comunitare. Programul variază de la un an la altul, așa că verifică sursele oficiale înainte.',
      en: 'The Green Theatre is an open-air performance space in the park. In the warm season it sometimes hosts concerts and community events. The schedule varies year to year, so check official sources first.',
    },
    sections: [
      {
        id: 'what',
        title: { ro: 'Ce este', en: 'What it is' },
        content: {
          ro: 'Este o scenă în aer liber, integrată în verdeața parcului, folosită pentru evenimente sezoniere. În afara evenimentelor, este o zonă plăcută de traversat și de fotografiat.',
          en: 'It is an open-air stage set within the park’s greenery, used for seasonal events. Outside events, it is a pleasant area to walk through and photograph.',
        },
      },
      {
        id: 'events',
        title: { ro: 'Evenimente și acces', en: 'Events and access' },
        content: {
          ro: 'Când are loc un eveniment, intrarea se face pe aleile desemnate și poate fi necesar un bilet. Urmărește anunțurile oficiale ale parcului și ale orașului pentru date și acces.',
          en: 'When an event takes place, entry is via designated paths and a ticket may be required. Follow the park’s and city’s official announcements for dates and access.',
        },
      },
    ],
    faq: [
      {
        q: { ro: 'Este deschis vizitatorilor oricând?', en: 'Is it open to visitors any time?' },
        a: {
          ro: 'Zona este accesibilă ca parte a parcului; accesul la spectacole depinde de evenimente și de biletele aferente.',
          en: 'The area is accessible as part of the park; access to shows depends on events and their tickets.',
        },
      },
      {
        q: { ro: 'Unde găsesc programul?', en: 'Where do I find the schedule?' },
        a: {
          ro: 'Pe canalele oficiale ale orașului și ale parcului; noi nu publicăm un calendar propriu.',
          en: 'On the city’s and park’s official channels; we do not publish our own calendar.',
        },
      },
    ],
    related: ['history', 'practical-information', 'couples-evening'],
    updated: 'October 2026',
  },
];
