import type {UnitLesson} from '../../types/curriculum';

/**
 * Class 4 EVS — Our Wonderful World (Semester 2)
 * Lesson 7: Professions and Services (వృత్తులు మరియు సేవలు) — TB pp. 188–209 · WB pp. 70–87 COMPLETE
 */
export const evsLesson07: UnitLesson = {
  id: 'evs-c4-l07',
  subject: 'evs',
  number: 'Lesson 7',
  title: 'Professions and Services (వృత్తులు మరియు సేవలు)',
  subtitle: 'TB pp. 188–209 · WB pp. 70–87 (WS 1–4 + Assessment) — COMPLETE',
  month: 'November',
  pages: 'TB pp. 188–209 · WB pp. 70–87',
  focusBadge: 'TB & WB Complete',
  accent: '#15803d',
  lang: 'en-IN',
  steps: [
    {
      id: 'evs-l07-s1',
      label: 'Match Professions',
      emoji: '🤝',
      block: {
        type: 'match',
        title: 'Match Each Professional with Their Service (TB pp. 202–208)',
        instruction: 'Pair each worker with what they do for our community.',
        pairs: [
          {id: 'p1', left: 'Florist', right: 'Sells flowers'},
          {id: 'p2', left: 'Chemist / Pharmacist', right: 'Sells medicines'},
          {id: 'p3', left: 'Plumber', right: 'Fits water pipes and taps'},
          {id: 'p4', left: 'Electrician', right: 'Repairs electrical appliances'},
          {id: 'p5', left: 'Mason', right: 'Builds houses using trowel & plumb line'},
        ],
      },
    },
    {
      id: 'evs-l07-s2',
      label: 'Tools & AP Crafts Quiz',
      emoji: '🧰',
      block: {
        type: 'quiz',
        title: 'Professions, Famous Days & AP Crafts Quiz (TB pp. 192–209)',
        questions: [
          {
            id: 'e7q1',
            prompt: 'Who is considered the first surgeon in the world?',
            options: ['B.C. Roy', 'Sushrutha', 'Sarvepalli Radhakrishnan', 'Bezawada Wilson'],
            correctIndex: 1,
            explanation: 'Sushrutha is considered the first surgeon in the world (p.192).',
          },
          {
            id: 'e7q2',
            prompt: 'Whose birthday (5th September) is celebrated as National Teachers’ Day in India?',
            options: ['Savitribai Phule', 'Dr. B.C. Roy', 'Dr. Sarvepalli Radhakrishnan', 'Mahatma Gandhi'],
            correctIndex: 2,
            explanation: 'Sept 5 is Dr. Sarvepalli Radhakrishnan’s birthday. Savitribai Phule was India’s first woman teacher!',
          },
          {
            id: 'e7q3',
            prompt: 'Which tool is used by a FARMER to harvest crops?',
            options: ['Trowel', 'Sickle', 'Bobbin', 'Spirit level'],
            correctIndex: 1,
            explanation: 'Farmers use a sickle to harvest crops, plough to till, and spade to dig soil.',
          },
          {
            id: 'e7q4',
            prompt: 'Kondapalli and Etikoppaka in Andhra Pradesh are famous for:',
            options: ['Chillies', 'Wooden toys', 'Cotton mills', 'Shipbuilding'],
            correctIndex: 1,
            explanation: 'Both villages make famous handmade wooden toys painted with natural colours.',
          },
          {
            id: 'e7q5',
            prompt: 'Who issues land rights passbooks needed by farmers?',
            options: ['Bank Manager', 'Tahsildar', 'Electrical Engineer', 'Tailor'],
            correctIndex: 1,
            explanation: 'Tahsildar issues land passbooks; Agricultural Officer gives subsidised seeds/tools; Bank Manager gives low-interest loans.',
          },
        ],
      },
    },
    {
      id: 'evs-l07-wb1',
      label: 'WB WS 2–3 Match',
      emoji: '🔧',
      block: {
        type: 'match',
        title: 'WB WS 2 & WS 3: Match Professions & Tools (WB pp. 74, 79)',
        instruction: 'Pair each worker with their exact main tool or service.',
        pairs: [
          {id: 'w7p1', left: 'Soldier', right: 'Protects the country'},
          {id: 'w7p2', left: 'Lawyer', right: 'Gives legal advice'},
          {id: 'w7p3', left: 'Farmer', right: 'Plough'},
          {id: 'w7p4', left: 'Tailor', right: 'Sewing machine'},
          {id: 'w7p5', left: 'Weaver', right: 'Loom'},
          {id: 'w7p6', left: 'Green grocer', right: 'Weighing machine'},
        ],
      },
    },
    {
      id: 'evs-l07-wb2',
      label: 'WB WS 1–4 & Test',
      emoji: '📝',
      block: {
        type: 'quiz',
        title: 'WB WS 1–4 & Assessment: Professions, Major Unnikrishnan & Dignity (WB pp. 70–87)',
        questions: [
          {
            id: 'e7wb1',
            prompt: 'WS 1 (Sita’s Birthday, p. 71): True or False — They bought fruits and vegetables from a shopkeeper.',
            options: ['True', 'False'],
            correctIndex: 1,
            explanation: 'False! The shopkeeper sold them chocolates and biscuits (WS 1 Q2).',
          },
          {
            id: 'e7wb2',
            prompt: 'WS 2 (p. 75): Which bravery award did Major Unnikrishnan receive after the 2008 Mumbai attacks?',
            options: ['Padma Shri', 'Bharat Ratna', 'Ashoka Chakra', 'Arjuna Award'],
            correctIndex: 2,
            explanation: 'Major Unnikrishnan, a brave soldier, led with courage and was awarded the Ashoka Chakra.',
          },
          {
            id: 'e7wb3',
            prompt: 'WS 2 (p. 75): National Doctors’ Day is celebrated every year on ___ and India’s first woman teacher was ___.',
            options: [
              '1st July · Savitribai Phule',
              '5th September · Sushrutha',
              '1st July · Dr. Sarvepalli Radhakrishnan',
              '15th August · Savitribai Phule',
            ],
            correctIndex: 0,
            explanation: 'Doctors’ Day = 1st July · Teachers’ Day = 5th Sept · First surgeon = Sushrutha · First woman teacher = Savitribai Phule.',
          },
          {
            id: 'e7wb4',
            prompt: 'WS 3 (Raju & Ravi, p. 79): What problem did Raju (farmer) face, and what did he say they must NOT lose?',
            options: ['Too much rain · Money', 'Less rain · Hope', 'No seeds · Food', 'No tools · Time'],
            correctIndex: 1,
            explanation: 'Less rain hurt crops and cement/brick prices rose, yet Raju said: "We should not lose hope."',
          },
          {
            id: 'e7wb5',
            prompt: 'WS 4 (p. 82): Who repairs electrical items, fixes taps/pipes, and sells flowers?',
            options: ['Electrician · Plumber · Florist', 'Plumber · Electrician · Pharmacist', 'Electrician · Pharmacist · Sanitation worker', 'Florist · Plumber · Electrician'],
            correctIndex: 0,
            explanation: 'Electrician → electrical items · Plumber → taps & pipes · Florist → flowers · Pharmacist → medicines.',
          },
          {
            id: 'e7wb6',
            prompt: 'Assessment (p. 85): If there were NO sanitation workers, what would happen — and why respect ALL jobs?',
            options: [
              'Roads stay clean · Only rich people work',
              'Surroundings become dirty · Every job is useful to society',
              'More food · Some jobs are not important',
              'More traffic · Work is not necessary',
            ],
            correctIndex: 1,
            explanation: 'Without sanitation workers, surroundings become dirty. Every honest job deserves dignity and respect!',
          },
        ],
      },
    },
  ],
};
