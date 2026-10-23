import { Topic } from './types';

export const visitTopics: Topic[] = [
  {
    category: 'visit',
    slug: 'getting-here',
    title: { ro: 'Cum ajungi la Valea Morilor', en: 'How to get to Valea Morilor' },
    description: {
      ro: 'Cum ajungi la Parcul „Valea Morilor” din centrul Chișinăului și de la aeroport: mers pe jos, transport public și taxi.',
      en: 'How to reach Valea Morilor Park from central Chișinău and the airport: on foot, by public transport and by taxi.',
    },
    intro: {
      ro: 'Parcul „Valea Morilor” se află în sectorul Buiucani din Chișinău, în partea de nord-vest a centrului, organizat în jurul unui lac mare. Indiferent de unde vii, cel mai simplu punct de referință este Bulevardul Dacia, artera principală care flanchează zona parcului.',
      en: 'Valea Morilor Park sits in the Buiucani sector of Chișinău, north-west of the centre, built around a large lake. Whichever way you arrive, the easiest landmark is Bulevardul Dacia, the main avenue that runs alongside the park area.',
    },
    sections: [
      {
        id: 'from-center',
        title: { ro: 'Din centrul Chișinăului', en: 'From central Chișinău' },
        content: {
          ro: 'Centrul istoric (Piața Marii Adunări Naționale) este la aproximativ 2,5–3 km de parc. Poți merge pe jos în 35–45 de minute pe Bulevardul Ștefan cel Mare și apoi Bulevardul Dacia, sau lua un troleibuz / autobuz care circulă pe Dacia și coborî în apropierea intrărilor. Distanțele și timpii sunt estimări; verifică traseul în aplicația locală de transport în ziua plecării.',
          en: 'The historic centre (Great National Assembly Square) is roughly 2.5–3 km from the park. You can walk in about 35–45 minutes via Ștefan cel Mare Boulevard and then Bulevardul Dacia, or take a trolleybus / bus that runs along Dacia and get off near the entrances. Distances and times are estimates; check the local transit app on the day of travel.',
        },
      },
      {
        id: 'from-airport',
        title: { ro: 'De la Aeroportul Internațional Chișinău', en: 'From Chișinău International Airport' },
        content: {
          ro: 'Aeroportul este la aproximativ 15–18 km sud-est de parc. Cel mai practic este taxiul sau o aplicație de ride-hailing (30–45 minute, în funcție de trafic). Transportul public până în centru urmat de un troleibuz spre Dacia este o opțiune mai ieftină, dar mai lungă. Confirmă tariful înainte de a pleca.',
          en: 'The airport is about 15–18 km south-east of the park. A taxi or ride-hailing app is the most practical option (30–45 minutes depending on traffic). Public transport to the centre followed by a trolleybus toward Dacia is cheaper but slower. Agree the fare before you set off.',
        },
      },
      {
        id: 'choosing',
        title: { ro: 'Cum alegi mijlocul de transport', en: 'Choosing how to travel' },
        content: {
          ro: 'Dacă ești cazat în centru, mersul pe jos sau troleibuzul sunt cele mai simple variante. Dacă vii de la aeroport sau cu bagaje, taxiul este mai comod. În weekend, parcul este aglomerat, așa că parcarea poate fi dificilă — vezi pagina noastră despre parcare.',
          en: 'If you are staying in the centre, walking or a trolleybus are the simplest options. From the airport or with luggage, a taxi is more comfortable. At weekends the park gets busy, so parking can be tricky — see our parking page.',
        },
      },
    ],
    faq: [
      {
        q: { ro: 'Cât durează drumul din centru până la parc?', en: 'How long does it take from the centre to the park?' },
        a: {
          ro: 'Pe jos cam 35–45 de minute; cu troleibuzul sau autobuzul, 15–25 de minute de la o stație centrală, plus mersul pe jos de la stație la intrare. Sunt estimări și depind de trafic.',
          en: 'On foot about 35–45 minutes; by trolleybus or bus about 15–25 minutes from a central stop, plus the walk from the stop to the entrance. These are estimates and depend on traffic.',
        },
      },
      {
        q: { ro: 'Este departe de centru?', en: 'Is it far from the centre?' },
        a: {
          ro: 'Nu foarte departe — aproximativ 2,5–3 km, o plimbare plăcută sau o scurtă călătorie cu transportul public.',
          en: 'Not very far — roughly 2.5–3 km, a pleasant walk or a short public-transport ride.',
        },
      },
      {
        q: { ro: 'Merită să merg cu mașina personală?', en: 'Is it worth driving your own car?' },
        a: {
          ro: 'În timpul săptămânii poate fi convenabil, dar în weekend parcarea este limitată. Pentru o singură vizită, transportul public sau mersul pe jos sunt mai relaxante.',
          en: 'During the week it can be convenient, but at weekends parking is limited. For a single visit, public transport or walking are more relaxed choices.',
        },
      },
    ],
    related: ['public-transport', 'entrances-map', 'parking', 'practical-information'],
    updated: 'October 2026',
  },
  {
    category: 'visit',
    slug: 'public-transport',
    title: { ro: 'Transport public și troleibuze', en: 'Public transport & trolleybuses' },
    description: {
      ro: 'Liniile de troleibuz și autobuz care deservesc zona Valea Morilor, stații și cum cobori spre intrare.',
      en: 'The trolleybus and bus lines serving the Valea Morilor area, stops and how to walk to the entrance.',
    },
    intro: {
      ro: 'Zona parcului este deservită de rețeaua de troleibuze și autobuze a Chișinăului, în special de-a lungul Bulevardului Dacia. Deoarece numerele de linii și traseele se modifică, folosește o aplicație de transport local sau panoul de la stație pentru informații actualizate.',
      en: 'The park area is served by Chișinău’s trolleybus and bus network, especially along Bulevardul Dacia. Because line numbers and routes change, use a local transit app or the stop sign for up-to-date information.',
    },
    sections: [
      {
        id: 'lines',
        title: { ro: 'Linii și stații', en: 'Lines and stops' },
        content: {
          ro: 'Mai multe linii de troleibuz și autobuz trec pe Bulevardul Dacia și pe străzile adiacente (inclusiv Strada Valea Morilor și Strada Grigore Alexandrescu). Coboară la o stație apropiată de marginea parcului și mergi pe jos 5–10 minute până la intrare. Nu reproducem aici numere de linii fixe, deoarece acestea pot fi modificate de operator.',
          en: 'Several trolleybus and bus lines run along Bulevardul Dacia and the adjacent streets (including Strada Valea Morilor and Strada Grigore Alexandrescu). Get off at a stop near the edge of the park and walk 5–10 minutes to the entrance. We do not list fixed line numbers here because operators may change them.',
        },
      },
      {
        id: 'ticket',
        title: { ro: 'Bilete și plată', en: 'Tickets and payment' },
        content: {
          ro: 'În Chișinău plata se face de obicei prin card contactless sau prin aplicația de transport local; verifică metoda acceptată la bord sau pe site-ul oficial RTEC. Păstrează biletul / confirmarea pe toată călătoria.',
          en: 'In Chișinău payment is usually by contactless card or the local transit app; check the accepted method on board or on the official RTEC site. Keep your ticket / confirmation for the whole journey.',
        },
      },
      {
        id: 'from-station',
        title: { ro: 'Din gara auto sau gară', en: 'From the bus / train station' },
        content: {
          ro: 'Din zona gării (centru) poți lua un troleibuz spre Dacia sau merge pe jos. De la Autogara Nord există legături cu centru, de unde continui spre parc.',
          en: 'From the station area (centre) you can take a trolleybus toward Dacia or walk. From the Northern Bus Station there are connections to the centre, from where you continue toward the park.',
        },
      },
    ],
    faq: [
      {
        q: { ro: 'Care este stația cea mai apropiată de parc?', en: 'What is the closest stop to the park?' },
        a: {
          ro: 'O stație pe Bulevardul Dacia, la câteva minute de mers pe jos de marginea parcului. Numele exact al stației și linia pot varia, așa că verifică pe aplicația locală.',
          en: 'A stop on Bulevardul Dacia, a few minutes’ walk from the edge of the park. The exact stop name and line can vary, so check the local app.',
        },
      },
      {
        q: { ro: 'Pot ajunge cu troleibuzul direct?', en: 'Can I get there directly by trolleybus?' },
        a: {
          ro: 'Troleibuzele care trec pe Dacia te lasă la scurtă distanță de parc; de acolo mergi pe jos până la intrare. Nu există o gară sau stație chiar la poartă.',
          en: 'Trolleybuses along Dacia drop you a short distance away; from there you walk to the entrance. There is no station right at the gate.',
        },
      },
      {
        q: { ro: 'Este accesibil transportul noaptea?', en: 'Is transport available at night?' },
        a: {
          ro: 'Rețeaua de zi este limitată seara; după orele de vârf, taxiul sau ride-hailing sunt opțiunile mai sigure pentru întoarcere.',
          en: 'The daytime network is limited in the evening; after peak hours, a taxi or ride-hailing is the safer option for the return trip.',
        },
      },
    ],
    related: ['getting-here', 'entrances-map', 'parking'],
    updated: 'October 2026',
  },
  {
    category: 'visit',
    slug: 'entrances-map',
    title: { ro: 'Intrări și hartă', en: 'Entrances & map' },
    description: {
      ro: 'Unde sunt intrările Parcului „Valea Morilor”, puncte de referință și cum te orientezi cu harta.',
      en: 'Where the Valea Morilor Park entrances are, landmarks to orient by, and how to use the map.',
    },
    intro: {
      ro: 'Parcul este deschis și are mai multe intrări de-a lungul marginilor sale, cea mai cunoscută fiind cea de pe Bulevardul Dacia, spre malul lacului. Adresa oficială de referință este Strada Grigore Alexandrescu.',
      en: 'The park is open and has several entrances along its edges, the best known being the one off Bulevardul Dacia, toward the lake shore. The reference official address is Strada Grigore Alexandrescu.',
    },
    sections: [
      {
        id: 'main',
        title: { ro: 'Intrarea principală de pe Dacia', en: 'The main Dacia entrance' },
        content: {
          ro: 'Intrarea de pe Bulevardul Dacia te conduce rapid spre promenada lacului și spre Scara Cascadelor. Este punctul cel mai folosit de localnici și cel mai ușor de găsit cu transportul public.',
          en: 'The Bulevardul Dacia entrance leads quickly to the lake promenade and the Cascade Stairs. It is the entrance most used by locals and the easiest to find by public transport.',
        },
      },
      {
        id: 'landmarks',
        title: { ro: 'Puncte de referință', en: 'Orientation landmarks' },
        content: {
          ro: 'Lacul central, insula cu punte pietonală și Scara Cascadelor (scara de c ascadă de lângă apă) sunt repere sigure. Dacă vii de pe Dacia, mergi spre apă; restul aleilor se desfășoară în jurul lacului.',
          en: 'The central lake, the island with its footbridge and the Cascade Stairs (the waterside cascade) are reliable landmarks. If you come from Dacia, head toward the water; the rest of the paths fan out around the lake.',
        },
      },
      {
        id: 'map',
        title: { ro: 'Harta și coordonate', en: 'Map and coordinates' },
        content: {
          ro: 'Coordonate aproximative: 47.0186° N, 28.8194° E. Folosește harta de mai jos sau linkul Google Maps pentru navigație în timp real. Confirmă intrarea cea mai apropiată de traseul tău înainte de a pleca.',
          en: 'Approximate coordinates: 47.0186° N, 28.8194° E. Use the map below or the Google Maps link for live navigation. Confirm the entrance closest to your route before you set off.',
        },
      },
    ],
    faq: [
      {
        q: { ro: 'Care este adresa parcului?', en: 'What is the park’s address?' },
        a: {
          ro: 'Referința oficială este Strada Grigore Alexandrescu, Chișinău. Parcul nu are o singură adresă poștală pentru toate intrările.',
          en: 'The official reference is Strada Grigore Alexandrescu, Chișinău. The park does not have a single postal address covering all entrances.',
        },
      },
      {
        q: { ro: 'Care intrare e cea mai bună?', en: 'Which entrance is best?' },
        a: {
          ro: 'Intrarea de pe Bulevardul Dacia este cea mai accesibilă cu transportul public și cea mai apropiată de lac și de Scara Cascadelor.',
          en: 'The Bulevardul Dacia entrance is the most accessible by public transport and closest to the lake and the Cascade Stairs.',
        },
      },
      {
        q: { ro: 'Pot descărca o hartă?', en: 'Can I get a map?' },
        a: {
          ro: 'Folosește harta interactivă de pe această pagină sau linkul Google Maps. În parc există uneori panouri orientative la intrări.',
          en: 'Use the interactive map on this page or the Google Maps link. The park sometimes has orientation boards at the entrances.',
        },
      },
    ],
    related: ['getting-here', 'public-transport', 'lake-loop', 'cascade-stairs'],
    updated: 'October 2026',
  },
  {
    category: 'visit',
    slug: 'parking',
    title: { ro: 'Parcare și puncte de coborâre cu taxiul', en: 'Parking & taxi drop-off' },
    description: {
      ro: 'Condițiile de parcare lângă Valea Morilor și unde te poate lăsa taxiul.',
      en: 'Parking conditions near Valea Morilor and where a taxi can drop you off.',
    },
    intro: {
      ro: 'Parcul însuși este un spațiu public liber, dar parcarea de pe străzile adiacente (Bulevardul Dacia, străzile laterale) este limitată și, pe alocuri, cu plată. În weekend și în zilele însorite, locurile se ocupă rapid.',
      en: 'The park itself is a free public space, but parking on the surrounding streets (Bulevardul Dacia and side streets) is limited and in places paid. At weekends and on sunny days, spaces fill quickly.',
    },
    sections: [
      {
        id: 'street',
        title: { ro: 'Parcare pe stradă', en: 'On-street parking' },
        content: {
          ro: 'Caută locuri pe străzile laterale liniștite de lângă Dacia. Unde este marcată, parcarea poate fi cu plată — verifică indicatoarele și taxa afișată. Nu lăsa mașina pe alveolă sau pe trotuar.',
          en: 'Look for spaces on the quiet side streets off Dacia. Where marked, parking may be paid — check the signs and the displayed rate. Do not block driveways or pavements.',
        },
      },
      {
        id: 'taxi',
        title: { ro: 'Coborârea cu taxiul', en: 'Taxi drop-off' },
        content: {
          ro: 'Taxiul sau ride-hailing te pot lăsa chiar la marginea parcului, pe Bulevardul Dacia, de unde ajungi pe jos la intrare în 2–5 minute. Este cea mai comodă variantă dacă eviți parcarea.',
          en: 'A taxi or ride-hailing can drop you right at the edge of the park on Bulevardul Dacia, from where it is a 2–5 minute walk to the entrance. This is the most convenient option if you want to avoid parking.',
        },
      },
      {
        id: 'weekend',
        title: { ro: 'Sfat pentru weekend', en: 'Weekend tip' },
        content: {
          ro: 'Dacă vii cu mașina în weekend, sosește dimineață devreme sau alege transportul public. Parcarea este mai ușoară în timpul săptămânii.',
          en: 'If you drive at the weekend, arrive early in the morning or choose public transport. Parking is easier on weekdays.',
        },
      },
    ],
    faq: [
      {
        q: { ro: 'Este parcarea scumpă?', en: 'Is parking expensive?' },
        a: {
          ro: 'Pe străzile marcate poate fi cu plată, de obicei un tarif orar modest. Nu există o parcare oficială mare a parcului confirmată public.',
          en: 'On marked streets it may be paid, usually a modest hourly rate. There is no large official park car park that we could confirm.',
        },
      },
      {
        q: { ro: 'Taxiul poate intra în parc?', en: 'Can a taxi enter the park?' },
        a: {
          ro: 'Nu; taxiul te lasă la margine, pe Dacia, și de acolo mergi pe jos.',
          en: 'No; the taxi drops you at the edge on Dacia, and from there you walk in.',
        },
      },
      {
        q: { ro: 'Unde parchez dacă e plin?', en: 'Where do I park if it is full?' },
        a: {
          ro: 'Încearcă străzile laterale către centru sau folosește transportul public / taxiul.',
          en: 'Try the side streets toward the centre, or use public transport / a taxi.',
        },
      },
    ],
    related: ['getting-here', 'entrances-map', 'practical-information'],
    updated: 'October 2026',
  },
  {
    category: 'visit',
    slug: 'practical-information',
    title: { ro: 'Program, tarife și facilități', en: 'Opening hours, fees & facilities' },
    description: {
      ro: 'Programul de acces, dacă se plătește intrarea și ce facilități (toalete, spații de joacă) găsești în parc.',
      en: 'Access hours, whether entry is paid, and what facilities (toilets, play areas) you find in the park.',
    },
    intro: {
      ro: 'Valea Morilor este un parc public, așa că spațiul verde și aleile sunt accesibile liber, fără bilet. Facilitățile din interior (cum ar fi terasele sau închirierile de bărci) sunt operate de terți și pot avea propriile reguli și tarife.',
      en: 'Valea Morilor is a public park, so the green space and paths are freely accessible with no ticket. Facilities inside (such as cafés or boat rentals) are run by third parties and may have their own rules and fees.',
    },
    sections: [
      {
        id: 'hours',
        title: { ro: 'Programul de acces', en: 'Access hours' },
        content: {
          ro: 'Spațiul public al parcului este deschis practic tot timpul anului, accesul fiind liber pe timpul zilei. Evenimentele sau facilitățile concesionate pot avea program propriu. Informațiile au fost verificate în octombrie 2026 pe baza surselor locale de turism; confirmă pe site-ul oficial înainte de vizită.',
          en: 'The public park space is open essentially year-round, with free access during daylight hours. Concession events or facilities may keep their own hours. Information was checked in October 2026 against local tourism sources; confirm on the official portal before visiting.',
        },
      },
      {
        id: 'fees',
        title: { ro: 'Tarife și intrare', en: 'Fees and entry' },
        content: {
          ro: 'Intrarea în parc este gratuită. Orice plată (închiriat barcă, terasă, eveniment la Teatrul Verde) este pentru serviciile respective, nu pentru accesul în parc.',
          en: 'Park entry is free. Any payment (boat rental, café, an event at the Green Theatre) is for that service, not for park access.',
        },
      },
      {
        id: 'facilities',
        title: { ro: 'Facilități în parc', en: 'Facilities in the park' },
        content: {
          ro: 'În parc găsești alei pavate, bănci, spații de joacă pentru copii și, sezonier, terase și închirieri de bărci. Toaletele publice pot fi limitate și nu întotdeauna deschise — pregătește-te pentru o vizită de o zi fără garanția lor.',
          en: 'In the park you find paved paths, benches, children’s play areas and, seasonally, cafés and boat rentals. Public toilets can be limited and not always open — plan a day visit without relying on them.',
        },
      },
    ],
    faq: [
      {
        q: { ro: 'Se plătește intrarea?', en: 'Do you pay to enter?' },
        a: {
          ro: 'Nu, intrarea în parc este gratuită. Se plătește doar pentru servicii opționale (bărci, terase, evenimente).',
          en: 'No, park entry is free. You only pay for optional services (boats, cafés, events).',
        },
      },
      {
        q: { ro: 'Este deschis noaptea?', en: 'Is it open at night?' },
        a: {
          ro: 'Spațiul public este accesibil pe timpul zilei; seara, iluminatul permite plimbări, dar facilitățile concesionate pot fi închise. Verifică programul evenimentelor.',
          en: 'The public space is accessible during daylight; in the evening lighting allows walks, but concession facilities may be closed. Check event schedules.',
        },
      },
      {
        q: { ro: 'Sunt toalete în parc?', en: 'Are there toilets in the park?' },
        a: {
          ro: 'Există toalete publice, dar pot fi limitate sau cu program sezonier. Nu te baza integral pe ele pentru o vizită lungă.',
          en: 'There are public toilets, but they can be limited or seasonal. Do not rely on them entirely for a long visit.',
        },
      },
    ],
    related: ['entrances-map', 'beach', 'boating', 'butterfly-garden'],
    updated: 'October 2026',
    verifiedNote: {
      ro: 'Programul și facilitățile verificate în octombrie 2026 pe baza surselor locale de turism; confirmă pe site-ul oficial.',
      en: 'Hours and facilities checked in October 2026 from local tourism sources; confirm on the official portal.',
    },
  },
  {
    category: 'visit',
    slug: 'accessibility',
    title: { ro: 'Acces pentru cărucioare și persoane cu mobilitate redusă', en: 'Wheelchair & stroller access' },
    description: {
      ro: 'Aleile accesibile, rampele, intrările recomandate și ce să eviți pentru vizitatori cu cărucior sau mobilitate redusă.',
      en: 'Accessible paths, ramps, recommended entrances and what to avoid for wheelchair or stroller visitors.',
    },
    intro: {
      ro: 'Parcul are alei pavate în jurul lacului, potrivite pentru cărucioare și scaune cu rotile, dar unele porțiuni (scări, maluri) au denivelări. Alege intrarea de pe Dacia pentru cel mai neted acces.',
      en: 'The park has paved paths around the lake suitable for strollers and wheelchairs, but some sections (stairs, banks) have changes in level. Choose the Dacia entrance for the smoothest access.',
    },
    sections: [
      {
        id: 'paths',
        title: { ro: 'Aleile principale', en: 'Main paths' },
        content: {
          ro: 'Promenada din jurul lacului este largă și pavată, accesibilă cu căruciorul și scaunul cu rotile. Evită traseele care coboară spre apă pe scări neamenajate.',
          en: 'The promenade around the lake is wide and paved, accessible with a stroller or wheelchair. Avoid paths that step down to the water via unformed stairs.',
        },
      },
      {
        id: 'entrance',
        title: { ro: 'Intrare recomandată', en: 'Recommended entrance' },
        content: {
          ro: 'Intrarea de pe Bulevardul Dacia are cel mai puțin de coborât și este cea mai apropiată de zona netedă a lacului.',
          en: 'The Bulevardul Dacia entrance has the least descent and is closest to the flat lakeside area.',
        },
      },
      {
        id: 'tips',
        title: { ro: 'Sfaturi practice', en: 'Practical tips' },
        content: {
          ro: 'Vino la ore mai liniștite (dimineața) pentru mai mult spațiu. Toaletele accesibile nu sunt garantate, așa că planifică o vizită mai scurtă.',
          en: 'Come at quieter times (mornings) for more space. Accessible toilets are not guaranteed, so plan a shorter visit.',
        },
      },
    ],
    faq: [
      {
        q: { ro: 'Este parcurs accesibil cu scaunul cu rotile?', en: 'Is the park wheelchair accessible?' },
        a: {
          ro: 'Da, în mare parte — aleile pavate din jurul lacului sunt accesibile. Unele zone cu scări sau maluri accidentate nu sunt.',
          en: 'Yes, for the most part — the paved lakeside paths are accessible. Some areas with stairs or uneven banks are not.',
        },
      },
      {
        q: { ro: 'Care intrare e mai bună pentru cărucior?', en: 'Which entrance is better for a stroller?' },
        a: {
          ro: 'Intrarea de pe Dacia, fiind cea mai netedă și apropiată de promenadă.',
          en: 'The Dacia entrance, being the flattest and closest to the promenade.',
        },
      },
    ],
    related: ['entrances-map', 'lake-loop', 'family-half-day'],
    updated: 'October 2026',
  },
  {
    category: 'visit',
    slug: 'history',
    title: { ro: 'Istoria și numele parcului', en: 'Park history & name' },
    description: {
      ro: 'De unde vine numele „Valea Morilor”, când a fost creat parcul și cum s-a transformat în timp.',
      en: 'Where the name „Valea Morilor” comes from, when the park was created and how it changed over time.',
    },
    intro: {
      ro: 'Numele „Valea Morilor” (Valea Morilor înseamnă „Valea Morilor”) amintește de morile care existau cândva în zonă. Parcul de azi s-a dezvoltat în jurul unui lac artificial, devenind unul dintre spațiile verzi emblematice ale Chișinăului.',
      en: 'The name „Valea Morilor” („Valley of the Mills”) recalls the mills that once stood in the area. Today’s park grew around an artificial lake and became one of Chișinău’s emblematic green spaces.',
    },
    sections: [
      {
        id: 'origins',
        title: { ro: 'Originea numelui', en: 'Origin of the name' },
        content: {
          ro: 'Denumirea face referire la morile din valea râului Bâc, ale cărui meandre au fost modelate pentru a forma lacul de azi. Localnicii folosesc adesea numele scurt „Valea Morilor”.',
          en: 'The name refers to the mills of the Bâc river valley, whose bends were reshaped to form today’s lake. Locals often use the short name „Valea Morilor”.',
        },
      },
      {
        id: 'development',
        title: { ro: 'Dezvoltarea parcului', en: 'Park development' },
        content: {
          ro: 'Zona a fost amenajată ca parc public în a doua jumătate a secolului XX, în jurul lacului artificial, și a fost renovată în repetate rânduri. A devenit un loc de promenadă și de evenimente pentru locuitorii Chișinăului.',
          en: 'The area was laid out as a public park in the second half of the 20th century around the artificial lake, and has been renovated repeatedly. It became a place for walks and events for Chișinău residents.',
        },
      },
      {
        id: 'today',
        title: { ro: 'Parcul azi', en: 'The park today' },
        content: {
          ro: 'Astăzi, Valea Morilor deservește atât ca spațiu de recreere, cât și ca loc de concerte și festivaluri de vară. Lacul, insula și Scara Cascadelor sunt elementele sale cele mai cunoscute.',
          en: 'Today Valea Morilor serves both as a recreation space and as a venue for summer concerts and festivals. The lake, the island and the Cascade Stairs are its best-known features.',
        },
      },
    ],
    faq: [
      {
        q: { ro: 'Ce înseamnă „Valea Morilor”?', en: 'What does „Valea Morilor” mean?' },
        a: {
          ro: 'În română înseamnă „Valea Morilor”, o referire la morile care au existat cândva în valea râului Bâc.',
          en: 'In Romanian it means „Valley of the Mills”, a reference to the mills that once stood in the Bâc river valley.',
        },
      },
      {
        q: { ro: 'Când a fost creat parcul?', en: 'When was the park created?' },
        a: {
          ro: 'A fost amenajat ca parc public în a doua jumătate a secolului XX, în jurul lacului artificial, și renovat de mai multe ori de atunci.',
          en: 'It was laid out as a public park in the second half of the 20th century around the artificial lake, and renovated several times since.',
        },
      },
    ],
    related: ['lake-loop', 'cascade-stairs', 'green-theatre'],
    updated: 'October 2026',
  },
  {
    category: 'visit',
    slug: 'lake-loop',
    title: { ro: 'Traseul de jurul lacului', en: 'The lake loop walk' },
    description: {
      ro: 'Un traseu pedestru de jurul lacului Valea Morilor: puncte de plecare, distanță, puncte de odihnă și durată.',
      en: 'A walking loop around Valea Morilor lake: start points, distance, rest stops and duration.',
    },
    intro: {
      ro: 'Cel mai simplu traseu din parc este bucla de jurul lacului, pe aleile pavate de la mal. Este plată, potrivită pentru orice vârstă, și oferă vederi constante asupra apei, insulei și Scării Cascadelor.',
      en: 'The simplest route in the park is the loop around the lake, on the paved paths by the shore. It is flat, suitable for all ages, and offers constant views of the water, the island and the Cascade Stairs.',
    },
    sections: [
      {
        id: 'route',
        title: { ro: 'Descrierea traseului', en: 'Route description' },
        content: {
          ro: 'Pornește de la intrarea de pe Dacia, mergi pe promenada lacului și urmează malul în sensul acelor de ceasornic. Vei trece pe lângă insulă, Scara Cascadelor și zona de joacă, revenind la punctul de start. Distanța este estimată la 2–3 km; confirmă pe hartă în ziua vizitei.',
          en: 'Start at the Dacia entrance, take the lake promenade and follow the shore clockwise. You pass the island, the Cascade Stairs and the play area before returning to the start. The distance is estimated at 2–3 km; confirm on the map on the day.',
        },
      },
      {
        id: 'rest',
        title: { ro: 'Puncte de odihnă', en: 'Rest stops' },
        content: {
          ro: 'De-a lungul traseului sunt bănci și porțiuni umbrite. Cele mai bune locuri de pauză sunt promenada centrală și zona insulei.',
          en: 'Along the route there are benches and shaded stretches. The best pause spots are the central promenade and the island area.',
        },
      },
      {
        id: 'duration',
        title: { ro: 'Durata și momentul zilei', en: 'Duration and timing' },
        content: {
          ro: 'O plimbare liniștită durează 35–60 de minute. Dimineața și spre apus sunt cele mai plăcute momente, cu lumină bună pentru fotografii.',
          en: 'A relaxed walk takes 35–60 minutes. Morning and near sunset are the most pleasant times, with good light for photos.',
        },
      },
    ],
    faq: [
      {
        q: { ro: 'Cât de lung este traseul?', en: 'How long is the loop?' },
        a: {
          ro: 'Estimativ 2–3 km de jurul lacului, pe alei pavate și plate.',
          en: 'Roughly 2–3 km around the lake, on paved flat paths.',
        },
      },
      {
        q: { ro: 'Este bun pentru alergat?', en: 'Is it good for running?' },
        a: {
          ro: 'Da, aleile late și plate sunt potrivite și pentru alergat; vezi pagina noastră despre alergare.',
          en: 'Yes, the wide flat paths suit running too; see our running page.',
        },
      },
    ],
    related: ['running', 'photography-sunset', 'cascade-stairs'],
    updated: 'October 2026',
  },
];
