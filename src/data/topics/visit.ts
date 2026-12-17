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
      ro: 'Parcul Valea Morilor se află în sectorul Buiucani din Chișinău. Alege intrarea înainte de a calcula traseul spre lac.',
      en: 'Valea Morilor Park is in Buiucani, Chișinău. Pick an entrance before planning your journey to the lake.',
    },
    sections: [
      {
        id: 'from-center',
        title: { ro: 'Din centrul Chișinăului', en: 'From central Chișinău' },
        content: {
          ro: 'Din Piața Marii Adunări Naționale caută pe hartă accesul de lângă Universitatea de Stat din Moldova. Verifică separat coborârea spre lac.',
          en: 'From Great National Assembly Square, map the approach near Moldova State University. Check the descent to the lake separately.',
        },
      },
      {
        id: 'from-airport',
        title: { ro: 'De la Aeroportul Internațional Chișinău', en: 'From Chișinău International Airport' },
        content: {
          ro: 'De la aeroport, compară o cursă până la intrarea aleasă cu transportul public prin centru. Verifică legătura și tariful înainte de plecare.',
          en: 'From the airport, compare a ride to your chosen entrance with public transport via the centre. Check connections and fares before leaving.',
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
      {
        q: { ro: 'Ce verific dacă evit treptele?', en: 'What if I need to avoid steps?' },
        a: { ro: 'Urmărește separat drumul de la trotuar la lac. O alee pavată pe mal nu garantează o coborâre fără scări.', en: 'Check the street-to-lake section separately. Paving by the water tells you little about the descent.' },
      },
      {
        q: { ro: 'Cum ajung direct la cascadă?', en: 'How do I head straight for the cascade?' },
        a: { ro: 'Caută Scara Cascadelor pe hartă și alege capătul de sus sau de jos înainte să pornești.', en: 'Search for Scara Cascadelor and select its upper or lower end before setting off.' },
      },
      {
        q: { ro: 'Ce destinație dau șoferului?', en: 'What should I tell the driver?' },
        a: { ro: 'Indică strada și un reper, de exemplu intrarea dinspre Moldexpo pe Grigore Alexandrescu.', en: 'Name the street and landmark, such as the Moldexpo approach on Grigore Alexandrescu.' },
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
      ro: 'Pentru Valea Morilor, caută o stație în funcție de intrare. Universitatea de Stat din Moldova și Moldexpo sunt repere pentru laturi diferite ale parcului.',
      en: 'For Valea Morilor, choose a stop by entrance. Moldova State University and Moldexpo are landmarks on different sides of the park.',
    },
    sections: [
      {
        id: 'lines',
        title: { ro: 'Linii și stații', en: 'Lines and stops' },
        content: {
          ro: 'Compară traseele spre strada Alexei Mateevici și spre strada Grigore Alexandrescu. Verifică în ziua plecării linia, sensul și distanța de mers pe jos.',
          en: 'Compare routes to Alexei Mateevici and Grigore Alexandrescu streets. Check the line, direction and walk from the stop on the day.',
        },
      },
      {
        id: 'ticket',
        title: { ro: 'Bilete și plată', en: 'Tickets and payment' },
        content: {
          ro: 'Verifică opțiunile de plată afișate în vehicul. Nu presupune că poți plăti cu cardul pe orice linie.',
          en: 'Check the payment methods posted on board. Card payment may not be available on every service.',
        },
      },
      {
        id: 'from-station',
        title: { ro: 'Din gara auto sau gară', en: 'From the bus / train station' },
        content: {
          ro: 'Selectează gara sau autogara exactă ca punct de plecare. Compară durata cu transferuri și mersul pe jos până la intrare.',
          en: 'Select your exact railway or bus station. Compare journeys including transfers and walking time to the entrance.',
        },
      },
    ],
    faq: [
      {
        q: { ro: 'Care este stația cea mai apropiată de parc?', en: 'What is the closest stop to the park?' },
        a: {
          ro: 'Depinde de intrare. Folosește ca destinație strada de acces și verifică pe hartă ultimul segment pietonal.',
          en: 'It depends on the entrance. Enter the approach street and inspect the final walk on the map.',
        },
      },
      {
        q: { ro: 'Pot ajunge cu troleibuzul direct?', en: 'Can I get there directly by trolleybus?' },
        a: {
          ro: 'Depinde de punctul de plecare. Caută o cursă fără schimbare și verifică unde se termină porțiunea pietonală.',
          en: 'It depends on your starting point. Filter for a direct service and check where the walk from the stop ends.',
        },
      },
      {
        q: { ro: 'Este accesibil transportul noaptea?', en: 'Is transport available at night?' },
        a: {
          ro: 'Rețeaua de zi este limitată seara; după orele de vârf, taxiul sau ride-hailing sunt opțiunile mai sigure pentru întoarcere.',
          en: 'The daytime network is limited in the evening; after peak hours, a taxi or ride-hailing is the safer option for the return trip.',
        },
      },
      {
        q: { ro: 'Cum verific plata?', en: 'How do I check payment details?' },
        a: { ro: 'Citește instrucțiunile din vehicul și păstrează biletul până la coborâre.', en: 'Read the instructions on board and keep your ticket until you get off.' },
      },
      {
        q: { ro: 'De unde iau cursa de întoarcere?', en: 'Where do I board for the return trip?' },
        a: { ro: 'Verifică sensul spre destinația ta și marchează stația aferentă înainte de coborârea la lac.', en: 'Check the direction of travel and save the return stop before heading downhill.' },
      },
      {
        q: { ro: 'Cum aleg între două stații?', en: 'How do I choose between two stops?' },
        a: { ro: 'Compară traversările și panta ultimului segment, mai ales dacă vii cu bagaje.', en: 'Compare the crossings and the final slope, especially with luggage.' },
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
      ro: 'Primăria indică intrări din străzile Grigore Alexandrescu și Alexei Mateevici și de lângă Universitatea de Stat din Moldova.',
      en: 'The city lists entrances from Grigore Alexandrescu Street, Alexei Mateevici Street and near Moldova State University.',
    },
    sections: [
      {
        id: 'main',
        title: { ro: 'Accesul dinspre Mateevici', en: 'The Mateevici approach' },
        content: {
          ro: 'Dinspre Mateevici, verifică dacă traseul propus trece pe la scările de granit. Dacă ai nevoie de acces fără trepte, compară varianta dinspre Moldexpo.',
          en: 'From Mateevici, check whether your route uses the granite stairs. For a step-free approach, compare the Moldexpo side.',
        },
      },
      {
        id: 'landmarks',
        title: { ro: 'Puncte de referință', en: 'Orientation landmarks' },
        content: {
          ro: 'Rotonda se află sus, iar promenada trece pe la baza Scării Cascadelor. Alege nivelul potrivit când trimiți un punct de întâlnire.',
          en: 'The Rotunda is above the Cascade Stairs and the promenade passes below. Specify which level you mean when sharing a meeting point.',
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
          ro: 'Pentru panorama de sus caută Rotonda. Pentru plimbare pe mal compară accesul din Grigore Alexandrescu cu drumul de la stația ta.',
          en: 'For the view from above, look for the Rotunda. For a lakeside walk, compare the Grigore Alexandrescu approach with the walk from your stop.',
        },
      },
      {
        q: { ro: 'Pot descărca o hartă?', en: 'Can I get a map?' },
        a: {
          ro: 'Folosește harta interactivă de pe această pagină sau linkul Google Maps. În parc există uneori panouri orientative la intrări.',
          en: 'Use the interactive map on this page or the Google Maps link. The park sometimes has orientation boards at the entrances.',
        },
      },
      {
        q: { ro: 'Ce salvez pentru întoarcere?', en: 'What should I save for the return?' },
        a: { ro: 'Marchează ieșirea spre strada de unde pleci și stația pentru sensul de întoarcere.', en: 'Pin the exit onto your departure street and the stop for your direction of travel.' },
      },
      {
        q: { ro: 'Cum evit o urcare inutilă?', en: 'How do I avoid an extra climb?' },
        a: { ro: 'Dacă ești deja pe mal, urmează promenada până la baza cascadei.', en: 'If you are already by the water, follow the promenade to the foot of the cascade.' },
      },
      {
        q: { ro: 'Unde ne întâlnim sus?', en: 'Where can we meet at the top?' },
        a: { ro: 'Alegeți Rotonda și precizați că vă vedeți deasupra cascadei.', en: 'Choose the Rotunda and specify that you mean above the cascade.' },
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
      ro: 'Locurile de parcare lângă Valea Morilor sunt limitate. Alege o intrare și o alternativă pentru cazul în care nu găsești loc.',
      en: 'Parking near Valea Morilor is limited. Pick an entrance and a backup plan in case spaces are taken.',
    },
    sections: [
      {
        id: 'street',
        title: { ro: 'Parcare pe stradă', en: 'On-street parking' },
        content: {
          ro: 'Pe străzile de acces caută marcajele de parcare și verifică semnele pentru restricții, program și taxe.',
          en: 'On approach streets look for marked bays and check signs for restrictions, hours and fees.',
        },
      },
      {
        id: 'taxi',
        title: { ro: 'Coborârea cu taxiul', en: 'Taxi drop-off' },
        content: {
          ro: 'Trimite șoferului un reper de pe strada Grigore Alexandrescu sau Alexei Mateevici și conveniți unde poate opri legal.',
          en: 'Share a landmark on Grigore Alexandrescu or Alexei Mateevici Street and agree on a legal stopping point.',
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
          ro: 'Tariful depinde de loc. Verifică panoul înainte să parchezi, inclusiv durata maximă permisă.',
          en: 'Charges depend on the space. Check the sign before parking, including any time limit.',
        },
      },
      {
        q: { ro: 'Taxiul poate intra în parc?', en: 'Can a taxi enter the park?' },
        a: {
          ro: 'Planifică o coborâre pe strada de acces. Alege un loc permis, fără a bloca trecerea pietonilor.',
          en: 'Plan to get out on the approach street. Choose a permitted stop clear of pedestrian access.',
        },
      },
      {
        q: { ro: 'Unde parchez dacă e plin?', en: 'Where do I park if it is full?' },
        a: {
          ro: 'Încearcă străzile laterale către centru sau folosește transportul public / taxiul.',
          en: 'Try the side streets toward the centre, or use public transport / a taxi.',
        },
      },
      {
        q: { ro: 'Ce timp includ când plătesc parcarea?', en: 'How much parking time should I allow?' },
        a: { ro: 'Adaugă la plimbare drumul de la mașină la lac și urcușul de la întoarcere.', en: 'Include the approach from the car and the uphill return as well as the walk itself.' },
      },
      {
        q: { ro: 'Unde chem mașina la plecare?', en: 'Where should I request pickup?' },
        a: { ro: 'Trimite un punct de pe strada unde este permisă oprirea și precizează partea carosabilului.', en: 'Send a legal roadside stopping point and specify your side of the street.' },
      },
      {
        q: { ro: 'Pot folosi parcarea Moldexpo?', en: 'Can I use Moldexpo parking?' },
        a: { ro: 'Verifică la intrarea în complex cine are acces. Reperul Moldexpo nu implică un loc pentru vizitatorii parcului.', en: 'Check eligibility at the complex entrance. Using Moldexpo as a landmark does not confer parking rights.' },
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
      ro: 'Separă coborârea de la stradă de plimbarea pe mal. Pavajul de lângă lac nu garantează acces fără trepte de la fiecare intrare.',
      en: 'Consider the descent from the street separately from the lakeside walk. Paving by the lake does not guarantee step-free access from every entrance.',
    },
    sections: [
      {
        id: 'paths',
        title: { ro: 'Aleile principale', en: 'Main paths' },
        content: {
          ro: 'Pe promenadă verifică suprafața și lățimea liberă înainte de a continua. Evită scurtăturile cu trepte.',
          en: 'Check the promenade surface and clear width before continuing. Avoid shortcuts with steps.',
        },
      },
      {
        id: 'entrance',
        title: { ro: 'Intrare recomandată', en: 'Recommended entrance' },
        content: {
          ro: 'O evaluare din 2019 a identificat accesul din Grigore Alexandrescu, spre Moldexpo. Verifică starea actuală, bordurile și panta înainte să pornești.',
          en: 'A 2019 access review identified the Grigore Alexandrescu approach by Moldexpo. Check current conditions, kerbs and slopes before setting out.',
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
          ro: 'Depinde de traseu. Verifică legătura dintre trotuar și promenadă, inclusiv orice denivelare sau porțiune în lucru.',
          en: 'It depends on the route. Check the link from the pavement to the promenade for changes in level and temporary works.',
        },
      },
      {
        q: { ro: 'Care intrare e mai bună pentru cărucior?', en: 'Which entrance is better for a stroller?' },
        a: {
          ro: 'Verifică întâi intrarea dinspre Moldexpo și evită traseele care te obligă să ridici căruciorul pe scări.',
          en: 'Check the Moldexpo approach first and avoid routes that require lifting the stroller on stairs.',
        },
      },
      {
        q: { ro: 'Trebuie să fac turul complet?', en: 'Must I do the whole circuit?' },
        a: { ro: 'Poți parcurge doar porțiunea pe care ai verificat-o și reveni pe aceeași alee.', en: 'You can stay on a section you have checked and return along the same path.' },
      },
      {
        q: { ro: 'Cum aleg traseul de întoarcere?', en: 'How do I plan the return?' },
        a: { ro: 'Verifică dacă poți urca panta pe care cobori. Dacă e prea abruptă, schimbă intrarea înainte de a coborî.', en: 'Check whether you can climb back up the slope. If it is too steep, change entrances before descending.' },
      },
      {
        q: { ro: 'Este confirmată o rampă continuă din Mateevici?', en: 'Is a continuous ramp from Mateevici confirmed?' },
        a: { ro: 'Nu avem confirmarea unei rampe pe tot traseul de la scările de granit la apă. Verifică înainte de plecare.', en: 'A continuous ramp from the granite stairs to the water is unconfirmed. Check before travelling.' },
      },
      {
        q: { ro: 'Pot vedea cascada de jos?', en: 'Can I see the cascade from below?' },
        a: { ro: 'Da, oprește-te pe promenada de la baza scării pentru a evita urcușul.', en: 'Yes. Stay on the promenade at the foot of the stairs to avoid the climb.' },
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
      ro: 'Aleea de pe malul lacului Valea Morilor formează un circuit de aproximativ 2,5 km. Îl poți începe oriunde ajungi la apă.',
      en: 'The shore path at Valea Morilor forms a loop of about 2.5 km. Start wherever you reach the water.',
    },
    sections: [
      {
        id: 'route',
        title: { ro: 'Descrierea traseului', en: 'Route description' },
        content: {
          ro: 'Alege un reper, de exemplu baza Scării Cascadelor. Ține lacul pe aceeași parte și păstrează aleea de pe mal când alte poteci urcă în parc.',
          en: 'Pick a landmark such as the foot of the Cascade Stairs. Keep the lake on one side and stay by the water where paths branch uphill.',
        },
      },
      {
        id: 'rest',
        title: { ro: 'Puncte de odihnă', en: 'Rest stops' },
        content: {
          ro: 'Caută o bancă la umbră pe promenadă. Dacă te întorci pe același drum, include pauza în timpul rămas.',
          en: 'Look for a shaded bench on the promenade. If you are retracing your steps, include the break in your remaining time.',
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
          ro: 'Aproximativ 2,5 km pe mal, fără drumul până la intrare.',
          en: 'About 2.5 km along the shore, excluding the approach.',
        },
      },
      {
        q: { ro: 'Este bun pentru alergat?', en: 'Is it good for running?' },
        a: {
          ro: 'Da, aleile late și plate sunt potrivite și pentru alergat; vezi pagina noastră despre alergare.',
          en: 'Yes, the wide flat paths suit running too; see our running page.',
        },
      },
      {
        q: { ro: 'Cum recunosc locul de plecare?', en: 'How do I recognise my starting point?' },
        a: { ro: 'Salvează pe hartă intersecția aleii de acces cu promenada, mai ales dacă ai venit prin pădure.', en: 'Pin the junction of your approach path and the promenade, especially if you came through the trees.' },
      },
      {
        q: { ro: 'Am doar 20 de minute la lac. Ce aleg?', en: 'What if I have only 20 minutes at the lake?' },
        a: { ro: 'Mergi cel mult zece minute de-a lungul apei și revino pe același drum.', en: 'Walk along the shore for up to ten minutes and retrace your steps.' },
      },
      {
        q: { ro: 'Trebuie să urc la Rotondă?', en: 'Must I climb to the Rotunda?' },
        a: { ro: 'Nu. Continuă pe mal la baza Scării Cascadelor pentru a rămâne pe circuit.', en: 'No. Keep to the shore at the foot of the Cascade Stairs to stay on the circuit.' },
      },
      {
        q: { ro: 'De unde măsor distanța?', en: 'Where does the distance start?' },
        a: { ro: 'Începe la mal. Adaugă separat drumul dintre stradă și promenadă.', en: 'Start at the shore. Count the approach from the street separately.' },
      },
    ],
    related: ['running', 'photography-sunset', 'cascade-stairs'],
    updated: 'October 2026',
  },
];
