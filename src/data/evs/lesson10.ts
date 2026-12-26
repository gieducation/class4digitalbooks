import type {UnitLesson} from '../../types/curriculum';

/**
 * Class 4 EVS — Our Wonderful World (Semester 2)
 * Lesson 10: Festivals, Heritage and Tourist Places — TB pp. 254–275 · WB pp. 133–151 COMPLETE
 */
export const evsLesson10: UnitLesson = {
  id: 'evs-c4-l10',
  subject: 'evs',
  number: 'Lesson 10',
  title: 'Festivals, Heritage and Tourist Places',
  subtitle: 'TB pp. 254–275 · WB pp. 133–151 (WS 1–5 + Assessment) — COMPLETE',
  month: 'February',
  pages: 'TB pp. 254–275 · WB pp. 133–151',
  focusBadge: 'TB & WB Complete',
  accent: '#ea580c',
  lang: 'en-IN',
  steps: [
    {
      id: 'evs-l10-s1',
      label: 'Sort Festivals',
      emoji: '🎊',
      block: {
        type: 'sort',
        title: 'Sort: National vs Religious Festivals (TB p. 272 Q5)',
        instruction: 'Place each festival in the correct group.',
        buckets: [
          {id: 'national', label: 'National Festivals', color: '#0284c7'},
          {id: 'religious', label: 'Religious Festivals', color: '#ea580c'},
        ],
        items: [
          {id: 'f1', label: 'Independence Day', bucketId: 'national'},
          {id: 'f2', label: 'Republic Day', bucketId: 'national'},
          {id: 'f3', label: 'Gandhi Jayanti', bucketId: 'national'},
          {id: 'f4', label: 'Christmas', bucketId: 'religious'},
          {id: 'f5', label: 'Deepavali', bucketId: 'religious'},
          {id: 'f6', label: 'Ramzan', bucketId: 'religious'},
        ],
      },
    },
    {
      id: 'evs-l10-s2',
      label: 'Match Heritage',
      emoji: '🏛️',
      block: {
        type: 'match',
        title: 'Match AP Heritage Places (TB p. 274 Q16)',
        instruction: 'Match each famous place with what it is known for.',
        pairs: [
          {id: 'h1', left: 'Lepakshi temple', right: 'Nandi statue'},
          {id: 'h2', left: 'Amaravathi', right: 'Buddhist site'},
          {id: 'h3', left: 'Kondapalli', right: 'Wooden toys'},
          {id: 'h4', left: 'Bobbili', right: 'Veena'},
          {id: 'h5', left: 'Chandragiri', right: 'Raja Mahal'},
        ],
      },
    },
    {
      id: 'evs-l10-s3',
      label: 'Heritage Quiz',
      emoji: '🌙',
      block: {
        type: 'quiz',
        title: 'Festivals, Moon Phases & AP Places Quiz (TB pp. 254–275)',
        questions: [
          {
            id: 'e10q1',
            prompt: 'Which festival is celebrated on New Moon Day (Amavasya)?',
            options: ['Ramzan', 'Diwali', 'Buddha Poornima', 'Karthika Pournami'],
            correctIndex: 1,
            explanation: 'Diwali is celebrated on Amavasya (New Moon Day). Ramzan: Crescent Moon; Buddha Poornima & Karthika Pournami: Full Moon.',
          },
          {
            id: 'e10q2',
            prompt: 'What is the main event of Pydithalli Ammavari Jatara in Vizianagaram?',
            options: ['Boat race', 'Sirimanotsavam', 'Ratha Yatra', 'Kite festival'],
            correctIndex: 1,
            explanation: 'In Sirimanotsavam, a tall decorated tamarind pole (Sirimanu) is taken in procession (p.258).',
          },
          {
            id: 'e10q3',
            prompt: 'Which soft wood is used to make famous Kondapalli wooden toys?',
            options: ['Teak', 'Tella Poniki', 'Bamboo', 'Neem'],
            correctIndex: 1,
            explanation: 'Kondapalli toys are crafted from soft wood called Tella Poniki (p.266).',
          },
          {
            id: 'e10q4',
            prompt: 'Which river formed the deep natural Borra Caves in Araku Valley?',
            options: ['Krishna', 'Penna', 'Gosthani', 'Godavari'],
            correctIndex: 2,
            explanation: 'Borra Caves were formed by the Gosthani river over millions of years (p.268).',
          },
          {
            id: 'e10q5',
            prompt: 'Which rare bird is Rollapadu Wildlife Sanctuary (Nandyala) known for?',
            options: ['Penguin', 'Great Indian Bustard (Battameka)', 'Ostrich', 'Flamingo'],
            correctIndex: 1,
            explanation: 'Rollapadu Wildlife Sanctuary protects the rare Great Indian Bustard (Battameka).',
          },
          {
            id: 'e10q6',
            prompt: 'From which cold region do pelicans and painted storks migrate to Telineelapuram in winter?',
            options: ['Siberia', 'Australia', 'Africa', 'Arabia'],
            correctIndex: 0,
            explanation: 'Every winter, pelicans and painted storks migrate all the way from Siberia to Telineelapuram (Srikakulam).',
          },
        ],
      },
    },
    {
      id: 'evs-l10-wb1',
      label: 'WB WS 3 Match Moon',
      emoji: '🌕',
      block: {
        type: 'match',
        title: 'WB WS 3: Match Moon Phases & Festivals (WB p. 141)',
        instruction: 'Pair each moon term or festival with its correct match.',
        pairs: [
          {id: 'w10p1', left: 'Pournami', right: 'Full Moon Day'},
          {id: 'w10p2', left: 'Amavasya', right: 'New Moon Day'},
          {id: 'w10p3', left: 'Ramzan', right: 'Crescent Moon'},
          {id: 'w10p4', left: 'Diwali', right: 'Festival of lights'},
          {id: 'w10p5', left: 'Moon', right: 'Natural satellite'},
        ],
      },
    },
    {
      id: 'evs-l10-wb2',
      label: 'WB WS 1–5 & Test',
      emoji: '📝',
      block: {
        type: 'quiz',
        title: 'WB WS 1–5 & Assessment: Jataras, Caves & Sanctuaries (WB pp. 133–151)',
        questions: [
          {
            id: 'e10wb1',
            prompt: 'WS 1 (p. 133): When is Gandhi Jayanti celebrated, and what type of festival is Ramzan?',
            options: ['Jan 26 · National', 'Aug 15 · Religious', 'Oct 2 · Religious', 'Dec 25 · National'],
            correctIndex: 2,
            explanation: 'Gandhi Jayanti (Oct 2) is a National festival. Ramzan, Diwali & Christmas are Religious festivals.',
          },
          {
            id: 'e10wb2',
            prompt: 'WS 2 (p. 137): Pydithalli Ammavari Jatara is held in ___ after ___, with a tall ___ pole (Sirimanu).',
            options: ['Nellore · Ugadi · Bamboo', 'Vizianagaram · Dussehra · Tamarind', 'Kadapa · Sankranti · Neem', 'Guntur · Diwali · Teak'],
            correctIndex: 1,
            explanation: 'Held in Vizianagaram after Dussehra; Yellamma Thalli festival is celebrated in Summer.',
          },
          {
            id: 'e10wb3',
            prompt: 'WS 5 (p. 147–148): What is Kolleru Lake, Coringa, and the deepest part of Belum Caves?',
            options: [
              'Saltwater · Desert · Gosthani',
              'Freshwater · Mangrove · Patalganga',
              'Artificial · Hill · Siberia',
              'Saltwater · Mangrove · Patalganga',
            ],
            correctIndex: 1,
            explanation: 'Kolleru = Freshwater lake · Coringa = Mangrove forest · Belum deepest part = Patalganga · Borra = Gosthani river.',
          },
          {
            id: 'e10wb4',
            prompt: 'WS 5 True/False (p. 148): Rollapadu Wildlife Sanctuary is famous for elephants.',
            options: ['True', 'False'],
            correctIndex: 1,
            explanation: 'False! Rollapadu is famous for the rare Great Indian Bustard (Battameka).',
          },
          {
            id: 'e10wb5',
            prompt: 'Assessment (p. 150): Where is India’s space center in Andhra Pradesh located?',
            options: ['Amaravathi', 'Lepakshi', 'Sriharikota', 'Kondapalli'],
            correctIndex: 2,
            explanation: 'ISRO’s Satish Dhawan Space Centre is located at Sriharikota in Andhra Pradesh.',
          },
        ],
      },
    },
  ],
};
