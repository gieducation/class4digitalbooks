import type {UnitLesson} from '../../types/curriculum';

/**
 * Class 4 EVS — Our Wonderful World (Semester 2)
 * Lesson 8: How Do We Travel? (మనం ఎలా ప్రయాణిస్తాము?) — TB pp. 210–231 · WB pp. 88–109 COMPLETE
 */
export const evsLesson08: UnitLesson = {
  id: 'evs-c4-l08',
  subject: 'evs',
  number: 'Lesson 8',
  title: 'How Do We Travel? (మనం ఎలా ప్రయాణిస్తాము?)',
  subtitle: 'TB pp. 210–231 · WB pp. 88–109 (WS 1–5 + Assessment) — COMPLETE',
  month: 'December',
  pages: 'TB pp. 210–231 · WB pp. 88–109',
  focusBadge: 'TB & WB Complete',
  accent: '#0284c7',
  lang: 'en-IN',
  steps: [
    {
      id: 'evs-l08-s1',
      label: 'Sort by Region',
      emoji: '🗺️',
      block: {
        type: 'sort',
        title: 'Sort Vehicles by Mode of Transport (TB pp. 212–220)',
        instruction: 'Place each vehicle into Land, Water, or Air transport.',
        buckets: [
          {id: 'land', label: 'Land Transport', color: '#f59e0b'},
          {id: 'water', label: 'Water Transport', color: '#0284c7'},
          {id: 'air', label: 'Air Transport', color: '#7c3aed'},
        ],
        items: [
          {id: 't1', label: 'APSRTC Bus', bucketId: 'land'},
          {id: 't2', label: 'Bullock Cart', bucketId: 'land'},
          {id: 't3', label: 'Putti (Coracle)', bucketId: 'water'},
          {id: 't4', label: 'Shikara / House Boat', bucketId: 'water'},
          {id: 't5', label: 'Cargo Ship', bucketId: 'water'},
          {id: 't6', label: 'Aeroplane', bucketId: 'air'},
          {id: 't7', label: 'Helicopter', bucketId: 'air'},
          {id: 't8', label: 'Vande Bharat Train', bucketId: 'land'},
        ],
      },
    },
    {
      id: 'evs-l08-s2',
      label: 'AP Ports & Travel Quiz',
      emoji: '🚢',
      block: {
        type: 'quiz',
        title: 'Transport & AP Airports/Ports Quiz (TB pp. 216–230)',
        questions: [
          {
            id: 'e8q1',
            prompt: 'Which city in Andhra Pradesh has BOTH an Airport and a Sea Port?',
            options: ['Kadapa', 'Kakinada', 'Visakhapatnam', 'Renigunta'],
            correctIndex: 2,
            explanation: 'Visakhapatnam has both an airport and a major sea port (p.222).',
          },
          {
            id: 'e8q2',
            prompt: 'Which animal is called the "Ship of the Desert"?',
            options: ['Yak', 'Camel', 'Donkey', 'Horse'],
            correctIndex: 1,
            explanation: 'Camels walk easily on hot sand and survive weeks with little water.',
          },
          {
            id: 'e8q3',
            prompt: 'What is a special place near the sea where ships are built and repaired?',
            options: ['Airport', 'Bus depot', 'Shipyard', 'Ghat road'],
            correctIndex: 2,
            explanation: 'Ships stop at a port; they are built and repaired at a shipyard (p.220).',
          },
          {
            id: 'e8q4',
            prompt: 'In hilly areas where vehicles cannot go, what is used to carry sick or elderly people?',
            options: ['Putti', 'Sledge', 'Doli (palanquin)', 'Tractor'],
            correctIndex: 2,
            explanation: 'People use a Doli (palanquin) in steep hilly areas without roads.',
          },
          {
            id: 'e8q5',
            prompt: 'Which vehicles help reduce air pollution the most?',
            options: ['Diesel lorries', 'Old petrol bikes', 'Electric & solar vehicles', 'Smoke-emitting vans'],
            correctIndex: 2,
            explanation: 'Electric, solar, and CNG vehicles help keep the air clean!',
          },
        ],
      },
    },
    {
      id: 'evs-l08-wb1',
      label: 'Mahesh’s Trip (WS 2)',
      emoji: '⛰️',
      block: {
        type: 'info-cards',
        title: 'WB WS 2: Mahesh’s Trip to the Temple Mind Map (WB p. 92)',
        subtitle: 'We change transport as the landform changes — from plains to forest, steep hill, and hilltop temple.',
        image: '/images/textbook/evs/wb/l08_wb_mahesh_trip.jpg',
        cards: [
          {title: '1. Plains', subtitle: 'Wide smooth roads → Travelled by Bus', emoji: '🚌'},
          {title: '2. Thick Forest', subtitle: 'Narrow tree-lined paths → Bags carried by Donkeys', emoji: '🌳'},
          {title: '3. Steep Hill', subtitle: 'Sharp Ghat curves → Climbed by Jeep', emoji: '🚙'},
          {title: '4. Top of the Hill', subtitle: 'Old woman in Doli · Others via Ropeway', emoji: '🚡'},
        ],
      },
    },
    {
      id: 'evs-l08-wb2',
      label: 'WB WS 2–5 Match',
      emoji: '🔋',
      block: {
        type: 'match',
        title: 'WB WS 3 & WS 5: Regions & Eco-Friendly Transport (WB pp. 96, 103)',
        instruction: 'Match each region or eco-friendly fuel with its correct pair.',
        pairs: [
          {id: 'w8p1', left: 'Rajasthan', right: 'Desert (Camel)'},
          {id: 'w8p2', left: 'Himalayas', right: 'Snow (Yak / Sledge)'},
          {id: 'w8p3', left: 'Dal Lake (Kashmir)', right: 'House boats'},
          {id: 'w8p4', left: 'CNG', right: 'Natural Gas'},
          {id: 'w8p5', left: 'Solar Energy', right: 'Sunlight'},
          {id: 'w8p6', left: 'Electric Bike', right: 'Battery (Clean air)'},
        ],
      },
    },
    {
      id: 'evs-l08-wb3',
      label: 'WB WS 1–5 & Test',
      emoji: '📝',
      block: {
        type: 'quiz',
        title: 'WB WS 1–5 & Assessment: Transport & Eco-Travel (WB pp. 88–109)',
        questions: [
          {
            id: 'e8wb1',
            prompt: 'WS 1 (Odd One Out, p. 90): Pick the odd one in (Bus, Car, Boat, Train) and (Aeroplane, Helicopter, Bicycle, Rocket):',
            options: ['Bus, Rocket', 'Boat, Bicycle', 'Car, Helicopter', 'Train, Aeroplane'],
            correctIndex: 1,
            explanation: 'Boat is water transport (others are land). Bicycle is land transport (others are air).',
          },
          {
            id: 'e8wb2',
            prompt: 'WS 3 (Srinu & Ali, p. 96): Why do bullock carts NOT work well in Rajasthan deserts?',
            options: ['Too many trees', 'Wheels sink in deep sand', 'Too cold for bulls', 'Too much water'],
            correctIndex: 1,
            explanation: 'Wheels sink in deep loose sand; camels have broad padded feet and carry loads safely.',
          },
          {
            id: 'e8wb3',
            prompt: 'WS 4 (p. 99–100): Name the sea port located in Nellore district & where a damaged ship is repaired:',
            options: ['Gannavaram · Airport', 'Krishnapatnam Port · Shipyard', 'Kadapa · Bus depot', 'Rajahmundry · Railway junction'],
            correctIndex: 1,
            explanation: 'Krishnapatnam Port (Nellore) handles low-cost exports by sea. Damaged ships are repaired at a Shipyard.',
          },
          {
            id: 'e8wb4',
            prompt: 'WS 5 (Rahul’s Eco-Friendly Week, p. 104): Best eco-friendly option for a far-away trip?',
            options: ['A big diesel truck', 'A petrol car', 'An electric metro train', 'An old jeep'],
            correctIndex: 2,
            explanation: 'An electric metro train carries many people cleanly without black smoke!',
          },
          {
            id: 'e8wb5',
            prompt: 'Assessment (p. 107): Why does Hari use a jeep in a hilly area, and how cross a river with NO bridge?',
            options: [
              'Roads are wide · By Bus',
              'Roads are steep and narrow · By Boat or Putti',
              'Roads are straight · By Aeroplane',
              'No roads · By Bullock cart',
            ],
            correctIndex: 1,
            explanation: 'Jeeps handle steep narrow Ghat curves safely. A Boat or Putti crosses rivers without bridges.',
          },
        ],
      },
    },
  ],
};
