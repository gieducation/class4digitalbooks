import type {MisconceptionPoster, UnitLesson} from '../../types/curriculum';
import {evsLesson07} from './lesson07';
import {evsLesson08} from './lesson08';
import {evsLesson09} from './lesson09';
import {evsLesson10} from './lesson10';
import {evsLesson11} from './lesson11';

/**
 * Class 4 EVS / పరిసరాల విజ్ఞానం (Our Wonderful World — Semester 2)
 * 100% COMPLETE — ALL 5 TB Lessons (pp. 187–297), ALL 5 WB Lessons (pp. 69–167), Mind Map, Maps, Childline 1098 & Misconception Poster (p. 168)!
 * - Lesson 7: Professions and Services (TB pp. 188–209 · WB pp. 70–87) — TB & WB COMPLETE
 * - Lesson 8: How Do We Travel? (TB pp. 210–231 · WB pp. 88–109) — TB & WB COMPLETE
 * - Lesson 9: Communication (TB pp. 232–253 · WB pp. 110–132) — TB & WB COMPLETE
 * - Lesson 10: Festivals, Heritage and Tourist Places (TB pp. 254–275 · WB pp. 133–151) — TB & WB COMPLETE
 * - Lesson 11: Where Are We? (TB pp. 276–293 · WB pp. 152–167) — TB & WB COMPLETE
 */
export const EVS_LESSONS: UnitLesson[] = [
  evsLesson07,
  evsLesson08,
  evsLesson09,
  evsLesson10,
  evsLesson11,
];

export const EVS_MISCONCEPTIONS: MisconceptionPoster[] = [
  {
    id: 'evs-mc-01',
    subject: 'evs',
    subjectLabel: 'EVS · WB Page 168',
    image: '/images/textbook/evs/wb/evs_mc_01_carpenter.jpg',
    question: 'Which of the following is the TOOL of a carpenter?',
    options: [
      {label: 'A', text: 'wood', pct: 47},
      {label: 'B', text: 'sand', pct: 4},
      {label: 'C', text: 'hammer', pct: 43, isCorrect: true},
      {label: 'D', text: 'scissors', pct: 3},
    ],
    mistakeSummary:
      'Students confuse the material a worker shapes (wood) with the tool they use (hammer).',
    explanation:
      'The correct answer is C) hammer (43%). However, 47% chose A) wood — confusing an essential carpentry material with a tool! 4% chose B) sand and 3% chose D) scissors (a tool for tailoring/crafting, not carpentry).',
    correctionTips: [
      'Make a 3-column class chart: Profession | Material worked on | Tools used (e.g., Carpenter | Wood | Hammer, Saw).',
      'Show real objects or pictures and let students sort each item as either a "Tool" or a "Material".',
      'Highlight the keyword "TOOL" when reading questions aloud in class.',
    ],
  },
];
