import type {UnitLesson} from '../../types/curriculum';

/**
 * Class 4 Maths Magic (Semester 2) — Unit 9: Measurements (కొలతలు)
 * Interactive TB practice activities (TB pp. 132–185 — COMPLETE).
 * Workbook worksheets pending.
 */
export const unit09: UnitLesson = {
  id: 'ma-c4-u09',
  subject: 'maths',
  number: 'Unit 9',
  title: 'Measurements (కొలతలు)',
  subtitle: 'TB pp. 132–185 (Parts 5–7) — COMPLETE · WB Pending',
  month: 'Feb–Mar',
  pages: 'TB pp. 132–185',
  focusBadge: 'Length, Weight, Capacity, Time & Money',
  accent: '#0d9488',
  lang: 'en-IN',
  steps: [
    {
      id: 'ma-u09-s1',
      label: 'Unit Conversions',
      emoji: '🔄',
      block: {
        type: 'match',
        title: 'Match Equivalent Metric Units & Time (TB pp. 134–168)',
        instruction: 'Pair each measurement with its exact equivalent value.',
        pairs: [
          {id: 'm1', left: '1 metre (m)', right: '100 centimetres (cm)'},
          {id: 'm2', left: '1 kilogram (kg)', right: '1000 grams (g)'},
          {id: 'm3', left: '1 litre (L)', right: '1000 millilitres (ml)'},
          {id: 'm4', left: '½ litre (two 250 ml jars)', right: '500 ml'},
          {id: 'm5', left: '1 minute', right: '60 seconds'},
        ],
      },
    },
    {
      id: 'ma-u09-s2',
      label: 'Length, Weight & Capacity',
      emoji: '⚖️',
      block: {
        type: 'quiz',
        title: 'Length, Weight & Capacity Quiz (TB pp. 136–159)',
        questions: [
          {
            id: 'mq1',
            prompt: 'Convert 754 cm into metres and centimetres:',
            options: ['75 m 4 cm', '7 m 54 cm', '7 m 4 cm', '70 m 54 cm'],
            correctIndex: 1,
            explanation: '754 ÷ 100 = 7 remainder 54 → 7 m 54 cm.',
          },
          {
            id: 'mq2',
            prompt: 'Rangaiah bought 13 kg 500 g of laddu and 10 kg 750 g of mysore pak. Total weight?',
            options: ['23 kg 250 g', '24 kg 250 g', '23 kg 750 g', '24 kg 500 g'],
            correctIndex: 1,
            explanation: '500 g + 750 g = 1250 g = 1 kg 250 g. 13 + 10 + 1 = 24 kg → 24 kg 250 g.',
          },
          {
            id: 'mq3',
            prompt: 'A buffalo gives 3 L 250 ml milk in the morning and 2 L 750 ml in the evening. Total?',
            options: ['5 L', '5 L 500 ml', '6 L', '6 L 250 ml'],
            correctIndex: 2,
            explanation: '250 + 750 = 1000 ml = 1 L. 3 + 2 + 1 = 6 L.',
          },
          {
            id: 'mq4',
            prompt: 'A 5 L vessel has 2 L 150 ml water. How much more fills it? (p.184 Q1)',
            options: ['2 L 85 ml', '2 L 850 ml', '3 L 850 ml', '7 L 150 ml'],
            correctIndex: 1,
            explanation: '5000 ml − 2150 ml = 2850 ml = 2 L 850 ml.',
          },
          {
            id: 'mq5',
            prompt: 'Which is heavier: 4 kg 900 g or 4800 g?',
            options: ['4800 g', '4 kg 900 g', 'Both are equal', 'Cannot compare'],
            correctIndex: 1,
            explanation: '4 kg 900 g = 4900 g > 4800 g.',
          },
        ],
      },
    },
    {
      id: 'ma-u09-s3',
      label: 'Time & Money Quiz',
      emoji: '💰',
      block: {
        type: 'quiz',
        title: 'Time, Calendar & Money Quiz (TB pp. 160–183)',
        questions: [
          {
            id: 'tm1',
            prompt: 'When the seconds hand is at 7, how many seconds past the minute is it?',
            options: ['7 seconds', '25 seconds', '35 seconds', '42 seconds'],
            correctIndex: 2,
            explanation: 'Each number is 5 seconds: 7 × 5 = 35 seconds.',
          },
          {
            id: 'tm2',
            prompt: 'How do we write 16th August 1945 in short date format (DD.MM.YYYY)?',
            options: ['08.16.1945', '16.08.1945', '1945.08.16', '16.1945.08'],
            correctIndex: 1,
            explanation: 'Day (16) . Month (08) . Year (1945).',
          },
          {
            id: 'tm3',
            prompt: 'Sivaiah bought items for ₹1685 and gave ₹2000. How much change should he get?',
            options: ['₹315', '₹415', '₹325', '₹215'],
            correctIndex: 0,
            explanation: '2000 − 1685 = ₹315.',
          },
          {
            id: 'tm4',
            prompt: 'Appala Naidu bought a goat for ₹8950 and sold it for ₹9850. What was his profit?',
            options: ['₹800', '₹900', '₹1000', '₹950'],
            correctIndex: 1,
            explanation: '9850 − 8950 = ₹900 profit.',
          },
          {
            id: 'tm5',
            prompt: 'Padmaja has ₹6450 and her mother has ₹2530. After spending ₹5645, how much is left?',
            options: ['₹3335', '₹3435', '₹2335', '₹3345'],
            correctIndex: 0,
            explanation: '6450 + 2530 = 8980. 8980 − 5645 = ₹3335.',
          },
        ],
      },
    },
  ],
};
