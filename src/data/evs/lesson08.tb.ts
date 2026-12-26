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
        title: 'Nihanya’s Dasara Journey (Pages 210–213)',
        prompts: [
          'Three main modes of transport: LAND (bus, train, car, bicycle), WATER (boat, ship), AIR (aeroplane, helicopter).',
          'Transport moves both people AND goods, connecting towns and villages.',
        ],
        story: [
          'During the Dasara holidays, Nihanya travelled with her family from Nathavaram to Tuni by bus, seeing tractors, bikes, and bullock carts on the road. From Tuni, they took a train to Vijayawada to visit grandparents.',
          'In Vijayawada, they rode a boat on the Krishna river to Bhavani Island! Later, from Gannavaram Airport, they flew by aeroplane to Chennai — her very first flight!',
        ],
        questions: [
          {
            id: 'evs8-q1',
            prompt: 'Which mode of transport did Nihanya use to visit Bhavani Island?',
            options: [{label: 'Bus'}, {label: 'Train'}, {label: 'Boat'}, {label: 'Aeroplane'}],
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
      id: 'landforms',
      label: 'By Region',
      emoji: '🏜️',
      card: {
        type: 'domain-map',
        title: 'Transport in Different Areas (Pages 214–221)',
        rows: [
          {domain: 'Plains (మైదాన ప్రాంతాలు)', activity: 'Flat, smooth, wide roads — bicycles, bikes, cars, buses (APSRTC), trains, lorries, tractors & bullock carts (good on muddy roads).'},
          {domain: 'Hilly Areas (కొండ ప్రాంతాలు)', activity: 'Steep, curved ghat roads — strong jeeps & buses; donkeys/horses carry goods; ropeways; Doli (palanquin) carries sick or elderly.'},
          {domain: 'Forests (అడవి ప్రాంతాలు)', activity: 'Thick trees & narrow footpaths (e.g., Nallamala forest) — walking & animals; govt now laying roads.'},
          {domain: 'Deserts (ఎడారి ప్రాంతాలు)', activity: 'Hot sand, no roads — CAMEL ("Ship of the Desert"). Its hump stores energy/fat to survive weeks without water.'},
          {domain: 'Snowy Areas (మంచు ప్రాంతాలు)', activity: 'Polar regions & snowy Himalayas — sledges pulled by dogs, or yaks in North India.'},
          {domain: 'Rivers & Canals', activity: 'Godavari & Krishna rivers (Lanka islands) — putti (coracle) & boats. Kashmir Dal Lake: shikaras & house boats.'},
          {domain: 'Airports, Ports & Shipyard', activity: 'Airport: where aeroplanes take off/land. Port: where ships stop. Shipyard: special place near sea where ships are built & repaired.'},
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
          'AP Airports: Visakhapatnam, Rajahmundry, Vijayawada (Gannavaram), Kadapa, Renigunta, Orvakallu, Puttaparthi.',
          'AP Sea Ports: Visakhapatnam, Kakinada, Krishnapatnam.',
          'Table p.224: ONLY Visakhapatnam has BOTH an Airport AND a Sea Port!',
        ],
        lines: [
          'Eco-Friendly Vehicles (p.224): Electrical Scooter, Solar Car, CNG Car, Electrical Train.',
          'India: Metro trains (Hyderabad, Chennai, Delhi), Vande Bharat Express (electric), hydrogen buses being tested!',
          'World: Japan’s bullet trains, driverless trains & electric taxis in Dubai & Singapore.',
        ],
        image: '/images/textbook/evs/l08/evs_l08_ap_ports_airports.svg',
        imageCaption: 'Summary of Andhra Pradesh Airports & Sea Ports (Page 222)',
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
        ],
      },
    },
  ],
};
