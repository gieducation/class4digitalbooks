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
      id: 'evs-l11-wb1',
      label: 'WS 1: Facing East',
      emoji: '🌅',
      block: {
        type: 'info-cards',
        title: 'WB WS 1: A Boy Standing Facing the Rising Sun (WB p. 152)',
        subtitle: 'Stand facing the rising sun (East): North is on your left, South is on your right, West is behind you.',
        image: '/images/textbook/evs/wb/l11_wb_boy_east.jpg',
        cards: [
          {title: 'In Front → East (తూర్పు)', subtitle: 'The rising sun and the sea with boats', emoji: '🌅'},
          {title: 'Left Side → North (ఉత్తరం)', subtitle: 'Temple & hospital / clinic', emoji: '🛕'},
          {title: 'Right Side → South (దక్షిణం)', subtitle: 'School and playground', emoji: '🏫'},
          {title: 'Behind → West (పడమర)', subtitle: 'Turning back faces West', emoji: '🧭'},
        ],
      },
    },
    {
      id: 'evs-l11-ws1-quiz',
      label: 'WS 1: Village Quiz',
      emoji: '🧭',
      block: {
        type: 'quiz',
        title: 'WB WS 1: Boy Facing East & Ravi–Sita Passage (WB pp. 152–153)',
        questions: [
          {
            id: 'e11w1q1',
            prompt: 'Looking at the picture (p. 152), in which direction is the sea and if the boy turns back which way does he face?',
            options: ['Sea: West · Back: East', 'Sea: East · Back: West', 'Sea: North · Back: South', 'Sea: South · Back: North'],
            correctIndex: 1,
            explanation: 'In front (East) is the sea & rising sun. Turning back faces West!',
          },
          {
            id: 'e11w1q2',
            prompt: 'Ravi & Sita Passage: Where were they walking, and where does the Sun rise?',
            options: ['City · West', 'Village · East (తూర్పు)', 'Forest · North', 'School · South'],
            correctIndex: 1,
            explanation: 'They walked in their village and saw the sun rising in the East.',
          },
          {
            id: 'e11w1q3',
            prompt: 'In Ravi & Sita’s village, where is the Post Office?',
            options: ['North', 'South', 'East', 'West (పడమర)'],
            correctIndex: 3,
            explanation: 'School = East, Post Office = West, Library = South, Fields = North.',
          },
          {
            id: 'e11w1q4',
            prompt: 'What forms the boundaries (సరిహద్దులు) of Ravi & Sita’s village?',
            options: ['Buildings only', 'Roads, fields, and canals', 'Shops only', 'Rivers only'],
            correctIndex: 1,
            explanation: 'Roads, fields, and canals form the boundaries of their village.',
          },
        ],
      },
    },
    {
      id: 'evs-l11-ws2',
      label: 'WS 2: Mandal & T/F',
      emoji: '🏘️',
      block: {
        type: 'quiz',
        title: 'WB WS 2: Dhanu & Bhanu + True/False (WB pp. 155–156)',
        questions: [
          {
            id: 'e11w2q1',
            prompt: 'Dhanu is from Tuni Mandal and Bhanu is from Kotananduru Mandal. Both met in which district?',
            options: ['Srikakulam', 'Kakinada District', 'Visakhapatnam', 'Prakasam'],
            correctIndex: 1,
            explanation: 'Both Tuni and Kotananduru Mandals are part of Kakinada District!',
          },
          {
            id: 'e11w2q2',
            prompt: 'True or False: A mandal consists of only one village.',
            options: ['True (ఒప్పు)', 'False (తప్పు)'],
            correctIndex: 1,
            explanation: 'False! A mandal is made up of MANY villages.',
          },
          {
            id: 'e11w2q3',
            prompt: 'True or False: A district is made up of many mandals, and East is opposite of West.',
            options: ['True (ఒప్పు)', 'False (తప్పు)'],
            correctIndex: 0,
            explanation: 'True! Many mandals form one district, and East is opposite West.',
          },
          {
            id: 'e11w2q4',
            prompt: 'True or False: A map helps us know directions.',
            options: ['True (ఒప్పు)', 'False (తప్పు)'],
            correctIndex: 0,
            explanation: 'True! Maps show directions, boundaries, and locations clearly.',
          },
        ],
      },
    },
    {
      id: 'evs-l11-s1',
      label: 'Match Hierarchy',
      emoji: '🪜',
      block: {
        type: 'match',
        title: 'Match the Administrative Hierarchy (TB p. 290)',
        instruction: 'Match each unit with its meaning.',
        pairs: [
          {id: 'u1', left: 'Village (గ్రామం)', right: 'A small place where families live'},
          {id: 'u2', left: 'Mandal (మండలం)', right: 'A group of villages'},
          {id: 'u3', left: 'District (జిల్లా)', right: 'A group of mandals'},
          {id: 'u4', left: 'State (రాష్ట్రం)', right: 'A group of districts'},
          {id: 'u5', left: 'Country (దేశం)', right: 'A group of states together'},
        ],
      },
    },
    {
      id: 'evs-l11-wb2',
      label: 'WS 3: Districts Match',
      emoji: '📍',
      block: {
        type: 'match',
        title: 'WB WS 3: Match AP Districts to Headquarters (WB p. 158)',
        instruction: 'Pair each Andhra Pradesh district with its headquarters.',
        pairs: [
          {id: 'w11p1', left: 'East Godavari', right: 'Rajahmundry'},
          {id: 'w11p2', left: 'West Godavari', right: 'Bhimavaram'},
          {id: 'w11p3', left: 'Alluri Sitarama Raju', right: 'Paderu'},
          {id: 'w11p4', left: 'Krishna', right: 'Machilipatnam'},
          {id: 'w11p5', left: 'Annamayya', right: 'Madanapalli'},
        ],
      },
    },
    {
      id: 'evs-l11-s2',
      label: 'AP vs India Borders',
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
      id: 'evs-l11-ws4-match',
      label: 'WS 4: State Capitals',
      emoji: '🇮🇳',
      block: {
        type: 'match',
        title: 'WB WS 4: Match Indian States & Capitals (WB p. 163)',
        instruction: 'Match each Indian state with its capital city.',
        pairs: [
          {id: 'w11s1', left: 'Andhra Pradesh', right: 'Amaravati'},
          {id: 'w11s2', left: 'Telangana', right: 'Hyderabad'},
          {id: 'w11s3', left: 'Tamil Nadu', right: 'Chennai'},
          {id: 'w11s4', left: 'Karnataka', right: 'Bengaluru'},
          {id: 'w11s5', left: 'Madhya Pradesh', right: 'Bhopal'},
        ],
      },
    },
    {
      id: 'evs-l11-wb3',
      label: 'Assessment (p. 164)',
      emoji: '🏆',
      block: {
        type: 'quiz',
        title: 'WB WS 3–4 & Assessment: AP Evolution, India & Capitals (WB pp. 158–167)',
        questions: [
          {
            id: 'e11wb1',
            prompt: 'WS 3 (p. 158): In which year did Telangana become a separate state, leaving AP with 13 districts?',
            options: ['2000', '2010', '2014', '2020'],
            correctIndex: 2,
            explanation: 'In 2014 Telangana separated; AP then had 13 districts (now 28 districts with Amaravati as capital).',
          },
          {
            id: 'e11wb2',
            prompt: 'WS 4 (p. 161): India is part of which continent, and what is to its North?',
            options: ['Europe · Indian Ocean', 'Asia · Himalayan Mountains', 'Africa · Arabian Sea', 'Asia · Bay of Bengal'],
            correctIndex: 1,
            explanation: 'India is in Asia. North = Himalayas · South = Indian Ocean · East = Bay of Bengal · West = Arabian Sea.',
          },
          {
            id: 'e11wb3',
            prompt: 'How many districts are in AP and how many States & UTs in India?',
            options: ['26 districts · 29 States & 7 UTs', '28 districts · 28 States & 8 UTs', '13 districts · 28 States & 8 UTs', '28 districts · 28 States & 9 UTs'],
            correctIndex: 1,
            explanation: 'AP = 28 districts. India = 28 States + 8 Union Territories (capital: New Delhi).',
          },
          {
            id: 'e11wb4',
            prompt: 'WS 4 (p. 163): Put in order from SMALLEST to LARGEST area:',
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
            prompt: 'Assessment (p. 164): Top of a map = ___; Capital of AP = ___; Capital of Punjab = ___.',
            options: [
              'South · Visakhapatnam · Bhopal',
              'North · Amaravati · Chandigarh',
              'East · Kurnool · Bengaluru',
              'North · Amaravati · Chennai',
            ],
            correctIndex: 1,
            explanation: 'Top of a map is always North. AP capital = Amaravati. Punjab capital = Chandigarh.',
          },
        ],
      },
    },
  ],
};
