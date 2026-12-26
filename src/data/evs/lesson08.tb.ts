import type {TextbookLesson} from '../../types/textbook';

/**
 * Class 4 EVS — Our Wonderful World (Semester 2)
 * Lesson 8: How Do We Travel? / మనం ఎలా ప్రయాణిస్తాము?
 * Source: 4 TB Maths + EVS Parts 8 & 9 (Printed pp. 210–231) — COMPLETE
 */
export const evsC4L08Tb: TextbookLesson = {
  id: 'evs-c4-l08',
  subject: 'evs',
  number: 'Lesson 8',
  title: 'How Do We Travel? (మనం ఎలా ప్రయాణిస్తాము?)',
  subtitle: 'Transport modes, landforms, AP airports & ports, eco-vehicles (QR: K7F4A6 · TE: J6Z7D2)',
  pages: 'Pages 210–231',
  focusBadge: 'CG-2, CG-3, CG-4 & CG-5 · Complete',
  lang: 'en-IN',
  partStatus: 'complete',
  steps: [
    {
      id: 'intro',
      label: 'Nihanya’s Tour',
      emoji: '✈️',
      card: {
        type: 'listen-story',
        title: 'Nihanya’s Dasara Journey (నిహాన్య దసరా ప్రయాణం — pp. 210–213)',
        prompts: [
          'Three main modes of transport: LAND (రోడ్డు), WATER (జల), AIR (వాయు).',
          'Transport moves both people AND goods, connecting towns and villages.',
        ],
        story: [
          'During the Dasara holidays, Nihanya travelled with her family from Nathavaram to Tuni by bus, seeing tractors, bikes, and bullock carts on the road. From Tuni, they took a train to Vijayawada to visit grandparents.',
          'In Vijayawada, they rode a boat on the Krishna river to Bhavani Island! Later, from Gannavaram Airport, they flew by aeroplane to Chennai — her very first flight!',
          'నిహాన్య బస్సులో తుని వరకు, రైలులో విజయవాడ వరకు, పడవలో భవానీ ద్వీపానికి, గన్నవరం విమానాశ్రయం నుండి విమానంలో చెన్నైకి ప్రయాణించింది!',
        ],
        questions: [
          {
            id: 'evs8-q1',
            prompt: 'Which mode of transport did Nihanya use to visit Bhavani Island?',
            options: [{label: 'Bus (బస్సు)'}, {label: 'Train (రైలు)'}, {label: 'Boat (పడవ)'}, {label: 'Aeroplane (విమానం)'}],
            correctIndex: 2,
          },
          {
            id: 'evs8-q2',
            prompt: 'From which airport did Nihanya fly to Chennai?',
            options: [{label: 'Renigunta'}, {label: 'Gannavaram (Vijayawada)'}, {label: 'Kadapa'}, {label: 'Puttaparthi'}],
            correctIndex: 1,
          },
        ],
      },
    },
    {
      id: 'plains-hills-forests',
      label: 'Plains, Hills & Forests',
      emoji: '⛰️',
      card: {
        type: 'domain-map',
        title: 'Plains, Hilly Areas & Forests (మైదానాలు, కొండలు, అడవులు — pp. 214–217)',
        rows: [
          {domain: 'Plains (మైదాన ప్రాంతాలు)', activity: 'Flat, smooth, wide roads — bicycles, bikes, cars, buses (APSRTC), trains, lorries, tractors & bullock carts (useful on muddy roads).'},
          {domain: 'Hilly Areas (కొండ ప్రాంతాలు)', activity: 'Steep, curved ghat roads (ఘాట్ రోడ్లు) — strong jeeps & buses; donkeys/horses carry goods; ropeways connect hilltops!'},
          {domain: 'Do You Know! — Doli (డోలీ / పల్లకీ)', activity: 'Where vehicles cannot go in hilly areas, people carry the sick or elderly using a Doli (palanquin).'},
          {domain: 'Forests (అడవి ప్రాంతాలు)', activity: 'Thick trees & narrow footpaths (e.g., Nallamala forest) — walking & animals protect trees. Govt now prioritizes laying safe roads.'},
        ],
      },
    },
    {
      id: 'deserts-snow-rivers',
      label: 'Deserts, Snow & Rivers',
      emoji: '🏜️',
      card: {
        type: 'domain-map',
        title: 'Deserts, Snowy Regions & Rivers/Canals (ఎడారులు, మంచు, నదులు — pp. 218–221)',
        rows: [
          {domain: 'Deserts (ఎడారి ప్రాంతాలు)', activity: 'Very hot, deep sand, no roads — CAMEL ("Ship of the Desert" / ఎడారి ఓడ). Its hump (మూపురం) stores energy to survive weeks without water!'},
          {domain: 'Snowy Areas (మంచు ప్రాంతాలు)', activity: 'Polar regions & snowy Himalayas — sledges (స్లెడ్జ్) pulled by dogs, or thick-haired Yaks in North India.'},
          {domain: 'AP Rivers & Canals (గోదావరి & కృష్ణా)', activity: 'Many Lanka islands lie inside Godavari & Krishna rivers. People cross using putti (పుట్టి / coracle) & boats.'},
          {domain: 'Kashmir Dal Lake (దాల్ సరస్సు)', activity: 'Tourists travel in special Shikaras (షికారాలు) and stay in floating House Boats (హౌస్ బోట్లు).'},
          {domain: 'Do You Know! (p. 220)', activity: 'APSRTC is one of the largest bus transport services in India. Godavari river supports both transport & tourism.'},
        ],
      },
    },
    {
      id: 'airports-ports-defs',
      label: 'Airports, Ports & Shipyard',
      emoji: '🚢',
      card: {
        type: 'domain-map',
        title: 'Air Travel & Sea Travel (విమానాశ్రయం, నౌకాశ్రయం, నౌకా నిర్మాణ రేవు — pp. 220–221)',
        rows: [
          {domain: 'Airport (విమానాశ్రయం)', activity: 'A place where aeroplanes take off and land — fastest way to travel to faraway places & countries.'},
          {domain: 'Port / Sea Port (నౌకాశ్రయం)', activity: 'A place near the sea where ships stop to load & unload heavy goods like rice, iron & machines.'},
          {domain: 'Shipyard (నౌకా నిర్మాణ రేవు)', activity: 'A special place near the sea where ships are built and repaired (నౌకలు నిర్మించే మరియు మరమ్మత్తు చేసే ప్రదేశం).'},
        ],
      },
    },
    {
      id: 'ap-map',
      label: 'AP Airports & Ports',
      emoji: '🗺️',
      card: {
        type: 'rhyme',
        title: 'Andhra Pradesh — Airports & Sea Ports (Pages 222–225)',
        focusLetters: ['7 Airports', '3 Sea Ports', 'Visakhapatnam = BOTH'],
        outcomes: [
          'AP Airports (7): Visakhapatnam, Rajahmundry, Vijayawada (Gannavaram), Kadapa, Renigunta, Orvakallu, Puttaparthi.',
          'AP Sea Ports (3): Visakhapatnam, Kakinada, Krishnapatnam (Nellore dist.).',
          'Table Check (p.224): ONLY Visakhapatnam has BOTH an Airport AND a Sea Port!',
        ],
        lines: [
          'Kadapa, Gannavaram, Renigunta, Rajahmundry → Airport only.',
          'Kakinada, Krishnapatnam → Sea Port only.',
          'Visakhapatnam → BOTH Airport & Sea Port!',
        ],
        image: '/images/textbook/evs/l08/evs_l08_ap_ports_airports.svg',
        imageCaption: 'Summary of Andhra Pradesh Airports & Sea Ports (Page 222)',
      },
    },
    {
      id: 'eco-friendly',
      label: 'Eco-Friendly Travel',
      emoji: '⚡',
      card: {
        type: 'domain-map',
        title: 'Eco-Friendly Vehicles & Future Transport (పర్యావరణ హిత వాహనాలు — pp. 224–227)',
        rows: [
          {domain: 'Petrol & Diesel Vehicles', activity: 'Release black smoke causing air pollution (గాలి కాలుష్యం).'},
          {domain: 'Electric Vehicles (EVs)', activity: 'Electric scooters, cars, buses & trains run on batteries/electricity with zero smoke!'},
          {domain: 'Solar & CNG Vehicles', activity: 'Solar cars use sunlight (సౌర శక్తి). CNG uses compressed natural gas to cut pollution.'},
          {domain: 'In India (Do You Know!)', activity: 'Metro trains (Hyderabad, Chennai, Delhi), Vande Bharat Express (electric), and hydrogen buses being tested.'},
          {domain: 'Around the World', activity: 'Japan’s bullet trains; driverless trains & electric taxis in Dubai & Singapore; flying taxis being tested.'},
          {domain: 'Our Green Promise (మన బాధ్యత)', activity: 'Walk short distances · Ride a bicycle · Use public transport (buses/trains) · Never waste fuel!'},
        ],
      },
    },
    {
      id: 'bilingual-vocab',
      label: 'Key Words',
      emoji: '📝',
      card: {
        type: 'domain-map',
        title: 'Bilingual Key Words (కీలక పదాలు — EN ↔ తెలుగు)',
        rows: [
          {domain: 'Transport · Vehicle', activity: 'రవాణా · వాహనం'},
          {domain: 'Land · Water · Air Transport', activity: 'రోడ్డు రవాణా · జల రవాణా · వాయు రవాణా'},
          {domain: 'Plain · Hilly · Desert · Forest · Coastal', activity: 'మైదానం · కొండ · ఎడారి · అడవి · తీరప్రాంతం'},
          {domain: 'Electric Vehicle · Pollution · Environment', activity: 'విద్యుత్ వాహనం · కాలుష్యం · పర్యావరణం'},
        ],
      },
    },
    {
      id: 'improve',
      label: 'Improve Learning',
      emoji: '🏆',
      card: {
        type: 'tb-check',
        title: 'Improve Your Learning — How Do We Travel? (Pages 228–231)',
        subtitle: 'Test your knowledge of transport, AP geography & eco-friendly travel!',
        items: [
          {
            kind: 'mcq',
            id: 'evs8-iyl-3',
            number: 3,
            prompt: 'Hari lives in a hilly area. Why does he use a jeep more than a bus?',
            options: [{label: 'A) Roads are straight'}, {label: 'B) Roads are steep and narrow'}, {label: 'C) Roads are wide'}, {label: 'D) No roads'}],
            correctIndex: 1,
          },
          {
            kind: 'mcq',
            id: 'evs8-iyl-5',
            number: 5,
            prompt: 'Identify the correct match based on how people travel in different areas:',
            options: [{label: 'A) Boat – Desert'}, {label: 'B) Camel – Desert'}, {label: 'C) Aeroplane – River'}, {label: 'D) Train – Forest'}],
            correctIndex: 1,
          },
          {
            kind: 'mcq',
            id: 'evs8-iyl-8',
            number: 8,
            prompt: 'A village is surrounded by a river with no bridge. Which transport is best?',
            options: [{label: 'A) Bus'}, {label: 'B) Boat'}, {label: 'C) Bicycle'}, {label: 'D) Train'}],
            correctIndex: 1,
          },
          {
            kind: 'mcq',
            id: 'evs8-iyl-9',
            number: 9,
            prompt: 'To help reduce air pollution in your town, which vehicles should people use more?',
            options: [{label: 'A) Diesel cars'}, {label: 'B) Electric vehicles'}, {label: 'C) Old trucks'}, {label: 'D) Petrol bikes'}],
            correctIndex: 1,
          },
          {
            kind: 'reveal-answer',
            id: 'evs8-iyl-10',
            number: 10,
            prompt: 'Why is the camel called the "Ship of the Desert"? (ఒంటెను ఎడారి ఓడ అని ఎందుకు అంటారు?)',
            answer: 'It walks easily on hot sand and its hump helps it survive for weeks without drinking water.',
          },
        ],
      },
    },
  ],
};
