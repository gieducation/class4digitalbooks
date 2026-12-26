import type {UnitLesson} from '../../types/curriculum';

/**
 * Class 4 EVS — Our Wonderful World (Semester 2)
 * Lesson 7: Professions and Services (వృత్తులు మరియు సేవలు) — TB pp. 188–209 COMPLETE
 */
export const evsLesson07: UnitLesson = {
  id: 'evs-c4-l07',
  subject: 'evs',
  number: 'Lesson 7',
  title: 'Professions and Services (వృత్తులు మరియు సేవలు)',
  subtitle: 'TB pp. 188–209 (Parts 7–8) — COMPLETE · WB Pending',
  month: 'November',
  pages: 'TB pp. 188–209',
  focusBadge: 'Helpers, Tools & Dignity of Labour',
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
  ],
};
