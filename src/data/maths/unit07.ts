import type {UnitLesson} from '../../types/curriculum';

/**
 * Class 4 Maths Magic (Semester 2) — Unit 7: Data Handling (దత్తాంశ నిర్వహణ)
 * Interactive TB practice activities (TB pp. 74–93 — COMPLETE, Parts 3 & 4).
 * Workbook worksheets pending.
 */
export const unit07: UnitLesson = {
  id: 'ma-c4-u07',
  subject: 'maths',
  number: 'Unit 7',
  title: 'Data Handling (దత్తాంశ నిర్వహణ)',
  subtitle: 'TB pp. 74–93 Complete! · WB Pending',
  month: 'Dec–Jan',
  pages: 'TB pp. 74–93',
  focusBadge: 'TB Complete · Pictograph & Bar Graph',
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
    {
      id: 'ma-u07-s2',
      label: 'Pictographs',
      emoji: '🍦',
      block: {
        type: 'quiz',
        title: 'Pictographs & Scales (TB pp. 78–81)',
        questions: [
          {
            id: 'pg1',
            prompt: 'Fruits pictograph (p.78): Which fruit was collected the MOST?',
            options: ['Mango (6)', 'Banana (9)', 'Papaya (8)', 'Apple (4)'],
            correctIndex: 1,
            explanation: 'Banana = 9 pictures (the highest out of 50 total).',
          },
          {
            id: 'pg2',
            prompt: 'Ice cream bars (1 icon = 10): Total bars sold from Mon–Sat (50+40+60+80+50+30)?',
            options: ['290', '300', '310', '320'],
            correctIndex: 2,
            explanation: '50 + 40 + 60 + 80 + 50 + 30 = 310 ice cream bars!',
          },
          {
            id: 'pg3',
            prompt: 'Paddy yield (1 bag = 5 bags): Swamy has 5 icons. How many bags did he yield?',
            options: ['15', '20', '25', '30'],
            correctIndex: 2,
            explanation: '5 × 5 = 25 paddy bags!',
          },
          {
            id: 'pg4',
            prompt: 'Creatures’ homes (p.90, 1 star = 5): Anthills have 4 stars. How many anthills?',
            options: ['15', '20', '25', '4'],
            correctIndex: 1,
            explanation: '4 × 5 = 20 anthills!',
          },
        ],
      },
    },
    {
      id: 'ma-u07-s3',
      label: 'Bar Graphs & Review',
      emoji: '🏆',
      block: {
        type: 'quiz',
        title: 'Bar Graphs & Improve Your Learning (TB pp. 86–92)',
        questions: [
          {
            id: 'bg1',
            prompt: 'Pavani’s day (p.86): Sleeping (8 hrs) + At School (6 hrs) = ?',
            options: ['12 hrs', '13 hrs', '14 hrs', '15 hrs'],
            correctIndex: 2,
            explanation: '8 + 6 = 14 hours!',
          },
          {
            id: 'bg2',
            prompt: 'Flower vendor (p.90, 1 unit = 10): Total flowers used (Rose 30, Jasmine 40, Lily 60, Marigold 90)?',
            options: ['200', '210', '220', '240'],
            correctIndex: 2,
            explanation: '30 + 40 + 60 + 90 = 220 flowers!',
          },
          {
            id: 'bg3',
            prompt: 'Math test results (p.92): How many students scored below 70 marks (10 + 15)?',
            options: ['10', '15', '25', '45'],
            correctIndex: 2,
            explanation: '10 (50–69) + 15 (0–49) = 25 students.',
          },
          {
            id: 'bg4',
            prompt: 'Stamp collection (p.92): Total stamps by Ali(10), John(20), Devi(30), Hari(15), Kavita(25)?',
            options: ['90', '95', '100', '105'],
            correctIndex: 2,
            explanation: '10 + 20 + 30 + 15 + 25 = 100 stamps!',
          },
          {
            id: 'bg5',
            prompt: 'If 1 ball icon = 5 balls, how many ball icons show 65 balls?',
            options: ['5', '11', '13', '65'],
            correctIndex: 2,
            explanation: '65 ÷ 5 = 13 ball icons!',
          },
        ],
      },
    },
  ],
};
