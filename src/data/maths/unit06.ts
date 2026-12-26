import type {UnitLesson} from '../../types/curriculum';

/**
 * Class 4 Maths Magic (Semester 2) — Unit 6: Fractions (భిన్నాలు)
 * Interactive TB practice activities for Part 2 (TB pp. 30–48).
 * Continues in Part 3 (pp. 49–73). Workbook worksheets pending.
 */
export const unit06: UnitLesson = {
  id: 'ma-c4-u06',
  subject: 'maths',
  number: 'Unit 6',
  title: 'Fractions (భిన్నాలు)',
  subtitle: 'TB pp. 30–73 Complete! · WB Pending',
  month: 'Nov–Dec',
  pages: 'TB pp. 30–73',
  focusBadge: 'TB Complete · Like & Equivalent',
  accent: '#0284c7',
  lang: 'en-IN',
  steps: [
    {
      id: 'ma-u06-s1',
      label: 'Terms & Match',
      emoji: '🧩',
      block: {
        type: 'match',
        title: 'Match Fraction Terms (TB pp. 32–44)',
        instruction: 'Connect each fraction concept to its exact meaning.',
        pairs: [
          {id: 'p1', left: 'Half (½)', right: '1 of 2 equal parts (సగం)'},
          {id: 'p2', left: 'Quarter (¼)', right: '1 of 4 equal parts (పావు)'},
          {id: 'p3', left: 'Numerator', right: 'Top number — parts taken (లవము)'},
          {id: 'p4', left: 'Denominator', right: 'Bottom number — total equal parts (హారము)'},
          {id: 'p5', left: 'Unit Fraction', right: 'Any fraction with numerator 1 (ఏకాంక భిన్నం)'},
          {id: 'p6', left: 'Three fourths', right: '3/4 (3 out of 4 equal parts)'},
        ],
      },
    },
    {
      id: 'ma-u06-s2',
      label: 'Part of Group',
      emoji: '☂️',
      block: {
        type: 'quiz',
        title: 'Write Fractions for Groups (TB pp. 36–41)',
        questions: [
          {
            id: 'f1',
            prompt: '3 out of 4 umbrellas are coloured purple. What fraction is coloured?',
            options: ['1/4', '2/4', '3/4', '4/3'],
            correctIndex: 2,
            explanation: 'Coloured = 3 (numerator), Total = 4 (denominator) → 3/4.',
          },
          {
            id: 'f2',
            prompt: '7 out of 8 hats are coloured pink. Fraction of coloured hats?',
            options: ['1/8', '7/8', '8/7', '6/8'],
            correctIndex: 1,
            explanation: '7 pink hats out of 8 total hats = 7/8.',
          },
          {
            id: 'f3',
            prompt: 'In the fraction 3/11, what is the total number of equal parts?',
            options: ['3', '8', '11', '14'],
            correctIndex: 2,
            explanation: 'The denominator (11) shows total equal parts.',
          },
          {
            id: 'f4',
            prompt: '5 out of 7 leaves are green. Fraction of green leaves?',
            options: ['2/7', '5/7', '5/2', '7/5'],
            correctIndex: 1,
            explanation: '5 green leaves out of 7 total = 5/7.',
          },
          {
            id: 'f5',
            prompt: 'Rahul wrote 3/5 for a square split into 8 equal triangles (3 shaded). What is correct?',
            options: ['3/5 is right', '3/8', '5/8', '3/4'],
            correctIndex: 1,
            explanation: 'There are 8 equal triangles total, so 3 shaded = 3/8.',
          },
        ],
      },
    },
    {
      id: 'ma-u06-s3',
      label: 'Unit Fractions',
      emoji: '🎂',
      block: {
        type: 'quiz',
        title: 'Unit Fractions & Cake Sharing (TB pp. 44–48)',
        questions: [
          {
            id: 'u1',
            prompt: 'Which of these is a UNIT fraction?',
            options: ['2/5', '3/4', '1/8', '4/4'],
            correctIndex: 2,
            explanation: 'A unit fraction always has numerator = 1 (1/8).',
          },
          {
            id: 'u2',
            prompt: 'In which case does Padmaja get MORE cake?',
            options: ['Shared among 9 people (1/9)', 'Shared among 11 people (1/11)', 'Both equal', 'Cannot tell'],
            correctIndex: 0,
            explanation: 'Fewer people sharing means bigger slices: 1/9 > 1/11!',
          },
          {
            id: 'u3',
            prompt: 'Arrange from BIGGEST slice to SMALLEST slice:',
            options: ['1/5, 1/4, 1/3, 1/2', '1/2, 1/3, 1/4, 1/5', '1/4, 1/2, 1/5, 1/3', '1/3, 1/2, 1/4, 1/5'],
            correctIndex: 1,
            explanation: 'Smaller denominator gives a larger unit fraction: 1/2 > 1/3 > 1/4 > 1/5.',
          },
          {
            id: 'u4',
            prompt: 'How many pieces of 1/6 make a complete whole cake?',
            options: ['3', '4', '5', '6'],
            correctIndex: 3,
            explanation: '6 pieces of 1/6 = 6/6 = 1 whole cake.',
          },
          {
            id: 'u5',
            prompt: 'If 5 friends each get 1/5 of a cake, what share do Padmaja, Myra and Guna have together?',
            options: ['2/5', '3/5', '4/5', '1/3'],
            correctIndex: 1,
            explanation: '1/5 + 1/5 + 1/5 = 3/5 of the cake.',
          },
        ],
      },
    },
    {
      id: 'ma-u06-s4',
      label: 'Like Fractions (Ex-1)',
      emoji: '🍬',
      block: {
        type: 'sort',
        title: 'Sort Like vs Unlike Fractions (TB p.54)',
        instruction: 'Group fractions with denominator 6 vs fractions with other denominators.',
        buckets: [
          {id: 'like6', label: 'Like Fractions (/6)', hint: 'Denominator is 6'},
          {id: 'other', label: 'Different Denominator', hint: 'Not /6'},
        ],
        items: [
          {id: 'l1', label: '2/6', bucketId: 'like6'},
          {id: 'l2', label: '3/8', bucketId: 'other'},
          {id: 'l3', label: '4/6', bucketId: 'like6'},
          {id: 'l4', label: '1/5', bucketId: 'other'},
          {id: 'l5', label: '5/6', bucketId: 'like6'},
          {id: 'l6', label: '2/7', bucketId: 'other'},
          {id: 'l7', label: '3/6', bucketId: 'like6'},
          {id: 'l8', label: '6/9', bucketId: 'other'},
        ],
      },
    },
    {
      id: 'ma-u06-s5',
      label: 'Add & Sub (Ex-2, 3)',
      emoji: '➕',
      block: {
        type: 'quiz',
        title: 'Add, Subtract & Word Problems (TB pp. 60–66)',
        questions: [
          {
            id: 'a1',
            prompt: 'Padmaja gave 2/10 cake to Guna and 5/10 to Parthu. What fraction did both take?',
            options: ['7/20', '7/10', '3/10', '5/10'],
            correctIndex: 1,
            explanation: '2/10 + 5/10 = (2 + 5)/10 = 7/10.',
          },
          {
            id: 'a2',
            prompt: '18/20 − 11/20 = ?',
            options: ['7/20', '29/20', '7/40', '8/20'],
            correctIndex: 0,
            explanation: 'Subtract numerators only: (18 − 11)/20 = 7/20.',
          },
          {
            id: 'a3',
            prompt: 'Arya mixes 4/7 L apple juice and 2/7 L orange juice. Total fruit punch?',
            options: ['6/14 L', '6/7 L', '2/7 L', '7/7 L'],
            correctIndex: 1,
            explanation: '4/7 + 2/7 = 6/7 litres.',
          },
          {
            id: 'a4',
            prompt: 'From a 5/9 unit ribbon, 2/9 is cut off. How much remains?',
            options: ['3/9', '7/9', '3/0', '2/9'],
            correctIndex: 0,
            explanation: '5/9 − 2/9 = 3/9 units.',
          },
          {
            id: 'a5',
            prompt: 'Raman ate 9/10 pizza and Jagan ate 6/10. How much more did Raman eat?',
            options: ['2/10', '3/10', '4/10', '15/10'],
            correctIndex: 1,
            explanation: '9/10 − 6/10 = 3/10 more pizza.',
          },
          {
            id: 'a6',
            prompt: 'Harika offered 1/2 sheet or 2/4 sheet. Which is bigger?',
            options: ['1/2 is bigger', '2/4 is bigger', 'Both are EQUAL', 'Neither'],
            correctIndex: 2,
            explanation: '1/2 and 2/4 are equivalent fractions — exact same size!',
          },
        ],
      },
    },
    {
      id: 'ma-u06-s6',
      label: 'Improve Learning',
      emoji: '🏆',
      block: {
        type: 'quiz',
        title: 'Improve Your Learning — Unit 6 Review (TB pp. 70–72)',
        questions: [
          {
            id: 'il1',
            prompt: 'Magic Triangle (b): Right edge 3/10 + 5/10 + 1/10 = 9/10. What goes in the bottom blank between 2/10 and 1/10?',
            options: ['4/10', '5/10', '6/10', '7/10'],
            correctIndex: 2,
            explanation: '2/10 + 6/10 + 1/10 = 9/10!',
          },
          {
            id: 'il2',
            prompt: 'An octagon has 8 equal triangles and 1 is shaded. How many more must be shaded to make half (½)?',
            options: ['2', '3', '4', '5'],
            correctIndex: 1,
            explanation: 'Half of 8 is 4 triangles, so 4 − 1 = 3 more!',
          },
          {
            id: 'il3',
            prompt: 'Which fraction is closest to 1?',
            options: ['1/6', '2/6', '3/6', '5/6'],
            correctIndex: 3,
            explanation: '5/6 is only 1/6 away from 6/6 = 1.',
          },
          {
            id: 'il4',
            prompt: 'Madhulatha used 3/10 m and 5/10 m from a 1 m lace. How much lace is LEFT?',
            options: ['8/10 m', '2/10 m', '3/10 m', '1/10 m'],
            correctIndex: 1,
            explanation: 'Used = 8/10 m. Left = 10/10 − 8/10 = 2/10 m.',
          },
          {
            id: 'il5',
            prompt: 'School is 7/8 km from Usha’s house. Priya’s house is 3/8 km on the way. Distance from Priya’s house to school?',
            options: ['3/8 km', '4/8 km', '5/8 km', '10/8 km'],
            correctIndex: 1,
            explanation: '7/8 − 3/8 = 4/8 km (= 1/2 km).',
          },
        ],
      },
    },
  ],
};
