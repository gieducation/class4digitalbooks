import type {UnitLesson} from '../../types/curriculum';

/**
 * Class 4 EVS — Our Wonderful World (Semester 2)
 * Lesson 11: Where Are We? (మనం ఎక్కడ ఉన్నాం?) — TB pp. 276–293 · WB pp. 152–167 COMPLETE
 */
export const evsLesson11: UnitLesson = {
  id: 'evs-c4-l11',
  subject: 'evs',
  number: 'Lesson 11',
  title: 'Where Are We? (మనం ఎక్కడ ఉన్నాం?)',
  subtitle: 'TB pp. 276–293 · WB pp. 152–167 (WS 1–4 + Assessment) — COMPLETE',
  month: 'March',
  pages: 'TB pp. 276–293 · WB pp. 152–167',
  focusBadge: 'TB & WB Complete',
  accent: '#0d9488',
  lang: 'en-IN',
  steps: [
    {
      id: 'evs-l11-s1',
      label: 'Match Units',
      emoji: '🧭',
      block: {
        type: 'match',
        title: 'Match the Administrative Hierarchy (TB p. 290)',
        instruction: 'Match each unit with its meaning.',
        pairs: [
          {id: 'u1', left: 'Village', right: 'A small place where people live'},
          {id: 'u2', left: 'Mandal', right: 'A group of villages'},
          {id: 'u3', left: 'District', right: 'A group of mandals'},
          {id: 'u4', left: 'State', right: 'A group of districts'},
          {id: 'u5', left: 'Country', right: 'A group of states together'},
        ],
      },
    },
    {
      id: 'evs-l11-s2',
      label: 'AP vs India',
      emoji: '🗺️',
      block: {
        type: 'sort',
        title: 'Sort: Boundaries of AP vs India (TB pp. 286–287)',
        instruction: 'Sort each landmark into a boundary of Andhra Pradesh or a boundary of India.',
        buckets: [
          {id: 'ap', label: 'AP Boundary', color: '#0d9488'},
          {id: 'india', label: 'India Boundary', color: '#2563eb'},
        ],
        items: [
          {id: 'b1', label: 'Odisha & Chhattisgarh (North)', bucketId: 'ap'},
          {id: 'b2', label: 'Telangana & Karnataka (West)', bucketId: 'ap'},
          {id: 'b3', label: 'Tamil Nadu (South)', bucketId: 'ap'},
          {id: 'b4', label: 'Himalayan Mountains (North)', bucketId: 'india'},
          {id: 'b5', label: 'Indian Ocean (South)', bucketId: 'india'},
          {id: 'b6', label: 'Arabian Sea (West)', bucketId: 'india'},
        ],
      },
    },
    {
      id: 'evs-l11-s3',
      label: 'Maps Quiz',
      emoji: '🇮🇳',
      block: {
        type: 'quiz',
        title: 'Directions, AP & India Quiz (TB pp. 276–293)',
        questions: [
          {
            id: 'e11q1',
            prompt: 'Which direction is always shown at the top of a map?',
            options: ['North', 'South', 'East', 'West'],
            correctIndex: 0,
            explanation: 'The top of a map always points North (Q1, p.292).',
          },
          {
            id: 'e11q2',
            prompt: 'If you are standing facing North, which direction is behind you?',
            options: ['East', 'West', 'South', 'North'],
            correctIndex: 2,
            explanation: 'South is directly opposite North (Q6, p.292).',
          },
          {
            id: 'e11q3',
            prompt: 'How many districts are listed for Andhra Pradesh in this textbook (pp. 284–286)?',
            options: ['13', '26', '28', '30'],
            correctIndex: 2,
            explanation: 'The textbook lists 28 districts (including Markapuram and Polavaram).',
          },
          {
            id: 'e11q4',
            prompt: 'How many States and Union Territories does India have?',
            options: ['26 States & 6 UTs', '28 States & 8 UTs', '29 States & 7 UTs', '28 States & 9 UTs'],
            correctIndex: 1,
            explanation: 'India has 28 States and 8 Union Territories (p.286).',
          },
          {
            id: 'e11q5',
            prompt: 'What is the capital of Andaman and Nicobar Islands (p.288)?',
            options: ['Kavaratti', 'Sri Vijaya Puram (Port Blair)', 'Daman', 'Puducherry'],
            correctIndex: 1,
            explanation: 'Andaman and Nicobar Islands capital: Sri Vijaya Puram (Port Blair).',
          },
          {
            id: 'e11q6',
            prompt: 'What is the largest unit made up of many states?',
            options: ['Mandal', 'District', 'State', 'Country'],
            correctIndex: 3,
            explanation: 'Village → Mandal → District → State → Country (Q10, p.292).',
          },
        ],
      },
    },
    {
      id: 'evs-l11-wb1',
      label: 'Facing East (WS 1)',
      emoji: '🌅',
      block: {
        type: 'info-cards',
        title: 'WB WS 1: A Boy Standing Facing the Rising Sun (WB p. 152)',
        subtitle: 'Stand facing the rising sun (East): North is on your left, South is on your right, West is behind you.',
        image: '/images/textbook/evs/wb/l11_wb_boy_east.jpg',
        cards: [
          {title: 'In Front → East', subtitle: 'The rising sun and the sea with boats', emoji: '🌅'},
          {title: 'Left Side → North', subtitle: 'Temple & hospital / clinic', emoji: '🛕'},
          {title: 'Right Side → South', subtitle: 'School and playground', emoji: '🏫'},
          {title: 'Behind → West', subtitle: 'Turning back faces West', emoji: '🧭'},
        ],
      },
    },
    {
      id: 'evs-l11-wb2',
      label: 'WB Districts Match',
      emoji: '📍',
      block: {
        type: 'match',
        title: 'WB WS 3 & WS 4: Match AP Districts & State Capitals (WB pp. 158, 163)',
        instruction: 'Pair each Andhra Pradesh district or Indian state with its headquarters/capital.',
        pairs: [
          {id: 'w11p1', left: 'East Godavari (District)', right: 'Rajahmundry'},
          {id: 'w11p2', left: 'West Godavari (District)', right: 'Bhimavaram'},
          {id: 'w11p3', left: 'Alluri Sitarama Raju', right: 'Paderu'},
          {id: 'w11p4', left: 'Krishna (District)', right: 'Machilipatnam'},
          {id: 'w11p5', left: 'Annamayya (District)', right: 'Madanapalli'},
          {id: 'w11p6', left: 'Madhya Pradesh (State)', right: 'Bhopal'},
        ],
      },
    },
    {
      id: 'evs-l11-wb3',
      label: 'WB WS 1–4 & Test',
      emoji: '📝',
      block: {
        type: 'quiz',
        title: 'WB WS 1–4 & Assessment: Mandals, AP & India (WB pp. 152–167)',
        questions: [
          {
            id: 'e11wb1',
            prompt: 'WS 1 (Ravi & Sita, p. 153): They saw their school in the East and a Post Office in which direction?',
            options: ['Library — North', 'Post Office — West', 'Post Office — South', 'School — West'],
            correctIndex: 1,
            explanation: 'Post Office = West, Library = South, Fields = North, School & sunrise = East.',
          },
          {
            id: 'e11wb2',
            prompt: 'WS 2 (Dhanu & Bhanu, p. 155–156): Tuni & Kotananduru Mandals are both part of which district?',
            options: ['Srikakulam', 'Kakinada', 'Parvathipuram-Manyam', 'Visakhapatnam'],
            correctIndex: 1,
            explanation: 'Dhanu (Tuni Mandal) and Bhanu (Kotananduru Mandal) both belong to Kakinada District!',
          },
          {
            id: 'e11wb3',
            prompt: 'WS 3 (p. 158): In 2014 Telangana separated leaving AP with 13 districts. How many districts does AP have now?',
            options: ['13 districts', '23 districts', '26 districts', '28 districts'],
            correctIndex: 3,
            explanation: 'Both Textbook and Workbook state 28 districts in Andhra Pradesh with Amaravati as capital.',
          },
          {
            id: 'e11wb4',
            prompt: 'WS 4 (p. 163): Put these places in order from SMALLEST area to LARGEST area:',
            options: [
              'Mandal → Village → District → State → Country',
              'Village → Mandal → District → State → Country',
              'Village → District → Mandal → State → Country',
              'Village → Mandal → State → District → Country',
            ],
            correctIndex: 1,
            explanation: 'Village → Mandal → District → State → Country.',
          },
          {
            id: 'e11wb5',
            prompt: 'Assessment (p. 164): What is the capital of Andhra Pradesh & the capital of Punjab?',
            options: ['Visakhapatnam · Bhopal', 'Amaravati · Chandigarh', 'Kurnool · Bengaluru', 'Amaravati · Chennai'],
            correctIndex: 1,
            explanation: 'AP capital = Amaravati · Punjab capital = Chandigarh.',
          },
        ],
      },
    },
  ],
};
