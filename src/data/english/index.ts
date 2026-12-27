import type {MisconceptionPoster, UnitLesson} from '../../types/curriculum';
import {unit05} from './unit05';
import {unit06} from './unit06';
import {unit07} from './unit07';
import {unit08} from './unit08';

/**
 * Class 4 English – Blossoms – 4 (Semester 2) — Units 5–8 (TB pp. 45–107 · WB pp. 41–103)
 * 100% COMPLETE — ALL Textbook, Workbook (40 worksheets + Check Points 3 & 4 + Verbs Charts), and 2 Misconception Posters!
 */
export const ENGLISH_LESSONS: UnitLesson[] = [unit05, unit06, unit07, unit08];

export const ENGLISH_MISCONCEPTIONS: MisconceptionPoster[] = [
  {
    id: 'en-mc-01',
    subject: 'english',
    subjectLabel: 'English · Page 100',
    image: '/images/textbook/english/wb/en_mc_01_verbs.jpg',
    question:
      'She called her friends, asked them to come over, and they began to play video games together.\nIdentify the irregular verb from the given sentence.',
    options: [
      {label: 'A', text: 'began', pct: 53, isCorrect: true},
      {label: 'B', text: 'called', pct: 12},
      {label: 'C', text: 'asked', pct: 8},
      {label: 'D', text: 'play', pct: 24},
    ],
    mistakeSummary:
      'Students confuse regular past tense (-ed) verbs or familiar base verbs (play) with irregular verbs that change spelling.',
    explanation:
      'The correct answer is A) began (53%). Irregular verbs change their form in the past tense instead of adding -ed (begin → began). 24% chose “play” (base verb), while 12% and 8% chose “called” and “asked” (regular -ed verbs).',
    correctionTips: [
      'Sort past tense verbs into two buckets: Regular (-ed) vs Irregular (spelling changes).',
      'Check how the verb changes in the past tense (begin → began, go → went) instead of picking familiar words.',
      'Use the Regular & Irregular Verbs Chart (pp. 102–103) daily during reading and sentence writing.',
    ],
  },
  {
    id: 'en-mc-02',
    subject: 'english',
    subjectLabel: 'English · Page 101',
    image: '/images/textbook/english/wb/en_mc_02_prepositions.jpg',
    question: 'Which of these correctly completes the given sentence?\n“The baby woke up ______ the night.”',
    options: [
      {label: 'A', text: 'at', pct: 45},
      {label: 'B', text: 'in', pct: 40, isCorrect: true},
      {label: 'C', text: 'on', pct: 7},
      {label: 'D', text: 'for', pct: 5},
    ],
    mistakeSummary:
      'Students pick “at” from hearing “at night” without distinguishing a specific clock time from a point inside a period (“in the night”).',
    explanation:
      'The correct answer is B) in (40%), referring to a general point within a larger timeframe (“in/during the night”). 45% picked “at” (used for exact times like “at 8 pm”), 7% picked “on” (days/dates), and 5% picked “for” (duration like “for an hour”).',
    correctionTips: [
      'Teach prepositions of time with real examples: at 7 o’clock, in the morning/in the night, on Monday, for two hours.',
      'Contrast “at night” (general habit) with “in the night” (during a specific night).',
      'Create a visual preposition chart and practice short fill-in-the-blank sentences every week.',
    ],
  },
];
