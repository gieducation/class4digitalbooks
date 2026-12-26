import type {UnitLesson} from '../../types/curriculum';

/**
 * Class 4 EVS — Our Wonderful World (Semester 2)
 * Lesson 10: Festivals, Heritage and Tourist Places — TB COMPLETE (pp. 254–275)
 */
export const evsLesson10: UnitLesson = {
  id: 'evs-c4-l10',
  subject: 'evs',
  number: 'Lesson 10',
  title: 'Festivals, Heritage and Tourist Places',
  subtitle: 'TB pp. 254–275 (Complete) · WB Pending',
  month: 'February',
  pages: 'TB pp. 254–275',
  focusBadge: 'Festivals, Moon & AP Heritage',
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
  ],
};
