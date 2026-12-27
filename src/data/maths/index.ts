import type {MisconceptionPoster, UnitLesson} from '../../types/curriculum';
import {unit05} from './unit05';
import {unit06} from './unit06';
import {unit07} from './unit07';
import {unit08} from './unit08';
import {unit09} from './unit09';

/**
 * Class 4 Maths – Maths Magic (Semester 2)
 * 100% COMPLETE — ALL Textbook (pp. 1–186), ALL Workbook (pp. 1–66), Mind Map & 2 Misconception Posters (pp. 67–68)!
 * - Unit 5: Division (TB pp. 2–29 · WB pp. 2–12) — TB & WB COMPLETE
 * - Unit 6: Fractions (TB pp. 30–73 · WB pp. 13–22) — TB & WB COMPLETE
 * - Unit 7: Data Handling (TB pp. 74–93 · WB pp. 23–32) — TB & WB COMPLETE
 * - Unit 8: Geometry (TB pp. 94–131 · WB pp. 33–50) — TB & WB COMPLETE
 * - Unit 9: Measurements (TB pp. 132–185 · WB pp. 51–66) — TB & WB COMPLETE
 * - Mind Map (p. 186) & 2 Misconception Posters (WB pp. 67–68) — COMPLETE
 */
export const MATHS_LESSONS: UnitLesson[] = [unit05, unit06, unit07, unit08, unit09];

export const MATHS_MISCONCEPTIONS: MisconceptionPoster[] = [
  {
    id: 'ma-mc-01',
    subject: 'maths',
    subjectLabel: 'Maths · WB Page 67',
    image: '/images/textbook/maths/wb/ma_mc_01_division.jpg',
    question:
      '32 circles are arranged in 4 rows.\nWhich of these will give the number of circles IN A ROW?',
    visualHint: '○○○○○○○○\n○○○○○○○○\n○○○○○○○○\n○○○○○○○○',
    options: [
      {label: 'A', text: '32 ÷ 4', pct: 46.4, isCorrect: true},
      {label: 'B', text: '4 × 8', pct: 40.6},
      {label: 'C', text: '24 + 8', pct: 5},
      {label: 'D', text: '4 − 1', pct: 3.5},
    ],
    mistakeSummary:
      'Students confuse finding items in one row (division) with representing the entire collection (multiplication).',
    explanation:
      'The correct answer is A) 32 ÷ 4 (46.4%). Dividing total circles (32) by the number of rows (4) gives the circles in each row (8). 40.6% picked B) 4 × 8 and 5% picked C) 24 + 8, both of which calculate the total (32) instead of one row. 3.5% picked D) 4 − 1.',
    correctionTips: [
      'Start smaller: draw 8 circles in 2 rows and ask how to find circles in one row (8 ÷ 2 = 4).',
      'Explain clearly what a row is and why +, −, or × do not split 32 circles equally into 4 rows.',
      'Once clear, move up to 32 circles in 4 rows (32 ÷ 4 = 8) and then larger arrays.',
    ],
  },
  {
    id: 'ma-mc-02',
    subject: 'maths',
    subjectLabel: 'Maths · WB Page 68',
    question: 'What is the sum of the given fractions? (Shaded parts of two 8-part squares)',
    image: '/images/textbook/maths/wb/ma_mc_02_fractions.jpg',
    options: [
      {label: 'A', text: '3/4', pct: 14},
      {label: 'B', text: '3/8', pct: 57, isCorrect: true},
      {label: 'C', text: '3/11', pct: 10},
      {label: 'D', text: '3/16', pct: 14},
    ],
    mistakeSummary:
      'Students add denominators along with numerators (8 + 8 = 16 or 3 + 8 = 11), or miscount the total equal parts as 4 instead of 8.',
    explanation:
      'The correct answer is B) 3/8 (57%). Both shapes are divided into 8 equal parts, showing 2/8 + 1/8 = 3/8. 14% chose A) 3/4 (counting 4 big quadrants instead of 8 parts), 14% chose D) 3/16 (adding denominators 8 + 8), and 10% chose C) 3/11 (adding numerator 3 + denominator 8).',
    correctionTips: [
      'Show visually that the denominator represents the total equal parts in ONE whole (here, 8 equal parts).',
      'Use fraction strips cut into eighths: combine 2 shaded eighths and 1 shaded eighth → 3 shaded eighths (3/8).',
      'Reinforce the rule for like fractions: add ONLY the numerators; keep the same denominator.',
    ],
  },
];
