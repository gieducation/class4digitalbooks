import type {UnitLesson} from '../../types/curriculum';

/**
 * Class 4 EVS — Our Wonderful World (Semester 2)
 * Lesson 9: Communication (సమాచార ప్రసారం) — Partial pp. 232–244 (continues in Part 10)
 */
export const evsLesson09: UnitLesson = {
  id: 'evs-c4-l09',
  subject: 'evs',
  number: 'Lesson 9',
  title: 'Communication (సమాచార ప్రసారం)',
  subtitle: 'TB pp. 232–244 (Part 9 of 11) · Continues in Part 10 · WB Pending',
  month: 'Dec–Jan',
  pages: 'TB pp. 232–244',
  focusBadge: 'Types, Mass Media & Timeline',
  accent: '#7c3aed',
  lang: 'en-IN',
  steps: [
    {
      id: 'evs-l09-s1',
      label: 'Personal vs Mass',
      emoji: '📡',
      block: {
        type: 'sort',
        title: 'Sort: Personal vs Mass Communication (TB pp. 240–242)',
        instruction: 'Place each tool into Personal or Mass communication.',
        buckets: [
          {id: 'personal', label: 'Personal', color: '#7c3aed'},
          {id: 'mass', label: 'Mass Media', color: '#059669'},
        ],
        items: [
          {id: 'c1', label: 'Postcard', bucketId: 'personal'},
          {id: 'c2', label: 'Letter', bucketId: 'personal'},
          {id: 'c3', label: 'Phone Call', bucketId: 'personal'},
          {id: 'c4', label: 'Radio', bucketId: 'mass'},
          {id: 'c5', label: 'Television (TV)', bucketId: 'mass'},
          {id: 'c6', label: 'Newspaper', bucketId: 'mass'},
        ],
      },
    },
    {
      id: 'evs-l09-s2',
      label: 'Communication Quiz',
      emoji: '📞',
      block: {
        type: 'quiz',
        title: 'Communication Milestones Quiz (TB pp. 234–244)',
        questions: [
          {
            id: 'e9q1',
            prompt: 'How many digits are in an Indian PIN code (Postal Index Number)?',
            options: ['4 digits', '5 digits', '6 digits', '8 digits'],
            correctIndex: 2,
            explanation: 'PIN codes in India have 6 digits to identify the right post office area.',
          },
          {
            id: 'e9q2',
            prompt: 'Smiling, waving a hand, and using emojis are examples of:',
            options: ['Written communication', 'Non-verbal communication', 'Mass communication', 'Postal service'],
            correctIndex: 1,
            explanation: 'Communicating without words using expressions/gestures is non-verbal communication.',
          },
          {
            id: 'e9q3',
            prompt: 'Who invented the first telephone in 1876?',
            options: ['Sushrutha', 'Alexander Graham Bell', 'Rabindranath Tagore', 'Bezawada Wilson'],
            correctIndex: 1,
            explanation: 'Alexander Graham Bell invented the telephone in 1876 (p.244).',
          },
          {
            id: 'e9q4',
            prompt: 'Where was the world’s first newspaper printed in 1605?',
            options: ['India', 'Japan', 'Germany', 'USA'],
            correctIndex: 2,
            explanation: 'World’s first newspaper: Germany (1605). First TV in India: Delhi (1959).',
          },
          {
            id: 'e9q5',
            prompt: 'When did India’s first mobile phone service start?',
            options: ['1854', '1959', '1971', '1995'],
            correctIndex: 3,
            explanation: 'India’s first letter service: 1854 · First email: 1971 · First mobile in India: 1995.',
          },
        ],
      },
    },
  ],
};
