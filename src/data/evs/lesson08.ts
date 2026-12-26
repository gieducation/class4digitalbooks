import type {UnitLesson} from '../../types/curriculum';

/**
 * Class 4 EVS — Our Wonderful World (Semester 2)
 * Lesson 8: How Do We Travel? (మనం ఎలా ప్రయాణిస్తాము?) — TB pp. 210–231 COMPLETE
 */
export const evsLesson08: UnitLesson = {
  id: 'evs-c4-l08',
  subject: 'evs',
  number: 'Lesson 8',
  title: 'How Do We Travel? (మనం ఎలా ప్రయాణిస్తాము?)',
  subtitle: 'TB pp. 210–231 (Parts 8–9) — COMPLETE · WB Pending',
  month: 'December',
  pages: 'TB pp. 210–231',
  focusBadge: 'Transport Modes, AP Map & Eco-Vehicles',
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
  ],
};
