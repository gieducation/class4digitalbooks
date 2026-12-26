import type {TextbookLesson} from '../../types/textbook';

/**
 * Class 4 Maths Magic (Semester 2) — Unit 7: Data Handling / దత్తాంశ నిర్వహణ
 * Source: 4 TB Maths + EVS Part 3 (PDF pp. 26–28 · Printed pp. 74–76)
 * Status: Partial — continues in 4 TB Maths + EVS Part 4 (pp. 77–93)
 */
export const maC4U07Tb: TextbookLesson = {
  id: 'ma-c4-u07',
  subject: 'maths',
  number: 'Unit 7',
  title: 'Data Handling (దత్తాంశ నిర్వహణ)',
  subtitle: 'Tally marks, tables & analysis (QR: L3S8L2 · TE: B9J2U3)',
  pages: 'Pages 74–76 (continues in Part 4)',
  focusBadge: 'CG-4 & CG-5 · Tally Marks',
  lang: 'en-IN',
  partStatus: 'partial',
  continuedInPart: 'Part 4 (pp. 77–93)',
  steps: [
    {
      id: 'intro',
      label: '7.0 Intro',
      emoji: '🌳',
      card: {
        type: 'rhyme',
        title: '7.0 Introduction — Counting Orchard Trees with Tally Marks (Pages 74–75)',
        focusLetters: ['| = 1', '|| = 2', '||| = 3', '|||| = 4', '𝍸 = 5'],
        outcomes: [
          'Sort, identify tally marks and classify data. (CG-5)',
          'Represent & interpret data in tabular form, pictographs, and bar graphs. (CG-4)',
          'Orchard table: Orange || (2) · Mango ||| (3) · Guava |||| (4) · Pomegranate ||| (3) · Papaya || (2) · Coconut | (1)',
        ],
        lines: [
          'Instead of walking around the garden 6 separate times, tally marks let you count all trees in ONE round!',
          'Telugu: గణన చిహ్నాల (Tally marks) సహాయంతో దత్తాంశాన్ని సులభంగా లెక్కించి పట్టికలో రాయవచ్చు.',
        ],
        image: '/images/textbook/maths/u07/u07_orchard_trees.jpg',
        imageCaption: 'Count the orchard trees using tally marks (Page 74)',
      },
    },
    {
      id: 'sec-7-1',
      label: '7.1 Fancy Dress',
      emoji: '📊',
      card: {
        type: 'tb-check',
        title: '7.1 Data Collection & Analysis — Fancy Dress Colours (Page 76)',
        subtitle:
          'Total students = 40  |  Red: 6 · Green: 8 · Pink: 10 · Black: 4 · Brown: 3 · White: 5 · Blue: 4',
        items: [
          {
            kind: 'mcq',
            id: 'ma-u07-fd-1',
            number: 1,
            prompt: 'Which is the MOST commonly worn colour in the class?',
            options: [{label: 'Red (6)'}, {label: 'Green (8)'}, {label: 'Pink (10)'}, {label: 'White (5)'}],
            correctIndex: 2,
          },
          {
            kind: 'mcq',
            id: 'ma-u07-fd-2',
            number: 2,
            prompt: 'Which is the LEAST worn colour in the class?',
            options: [{label: 'Black (4)'}, {label: 'Brown (3)'}, {label: 'Blue (4)'}, {label: 'White (5)'}],
            correctIndex: 1,
          },
          {
            kind: 'reveal-answer',
            id: 'ma-u07-fd-3',
            number: 3,
            prompt: 'How do you write 10 (Pink) and 8 (Green) in tally marks?',
            answer: '10 = two groups of 5 (𝍸 𝍸).   |   8 = one group of 5 + 3 strokes (𝍸 |||).',
          },
        ],
      },
    },
    {
      id: 'continued',
      label: 'Part 4 Next',
      emoji: '⏭️',
      card: {
        type: 'continued',
        nextPartLabel: '4 TB Maths + EVS — Part 4',
        pendingPages: 'Printed pp. 77–93',
        note: 'Unit 7 continues in Part 4 with Pictographs, Bar Graphs, Exercises & Improve Your Learning.',
      },
    },
  ],
};
