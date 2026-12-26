import type {UnitLesson} from '../../types/curriculum';

/**
 * Class 4 Maths Magic (Semester 2) — Unit 7: Data Handling (దత్తాంశ నిర్వహణ)
 * Interactive TB practice activities for Part 3 (TB pp. 74–76).
 * Continues in Part 4 (pp. 77–93). Workbook worksheets pending.
 */
export const unit07: UnitLesson = {
  id: 'ma-c4-u07',
  subject: 'maths',
  number: 'Unit 7',
  title: 'Data Handling (దత్తాంశ నిర్వహణ)',
  subtitle: 'TB pp. 74–76 (Part 3 of 11) · Continues in Part 4 · WB Pending',
  month: 'Dec–Jan',
  pages: 'TB pp. 74–76',
  focusBadge: 'Tally Marks & Tables',
  accent: '#059669',
  lang: 'en-IN',
  steps: [
    {
      id: 'ma-u07-s1',
      label: 'Orchard & Colours',
      emoji: '📊',
      block: {
        type: 'quiz',
        title: 'Tally Marks & Data Table Quiz (TB pp. 74–76)',
        questions: [
          {
            id: 'dh1',
            prompt: 'In the orchard (p.74), which tree has the HIGHEST count?',
            options: ['Orange (2)', 'Mango (3)', 'Guava (4)', 'Coconut (1)'],
            correctIndex: 2,
            explanation: 'Guava has 4 trees (||||), the highest in the orchard!',
          },
          {
            id: 'dh2',
            prompt: 'How many total trees are recorded in the orchard table (2+3+4+3+2+1)?',
            options: ['12', '14', '15', '16'],
            correctIndex: 2,
            explanation: '2 + 3 + 4 + 3 + 2 + 1 = 15 trees.',
          },
          {
            id: 'dh3',
            prompt: 'Fancy dress table (p.76): Which colour was worn by the MOST students?',
            options: ['Green (8)', 'Pink (10)', 'Red (6)', 'White (5)'],
            correctIndex: 1,
            explanation: 'Pink = 10 students (two groups of 5 tally marks).',
          },
          {
            id: 'dh4',
            prompt: 'Fancy dress table (p.76): Which colour was worn by the FEWEST students?',
            options: ['Brown (3)', 'Black (4)', 'Blue (4)', 'White (5)'],
            correctIndex: 0,
            explanation: 'Brown = 3 students (|||).',
          },
          {
            id: 'dh5',
            prompt: 'How many more students wore Pink (10) than Brown (3)?',
            options: ['5', '6', '7', '8'],
            correctIndex: 2,
            explanation: '10 − 3 = 7 more students!',
          },
        ],
      },
    },
  ],
};
