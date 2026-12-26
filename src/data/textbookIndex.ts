import type {TextbookLesson} from '../types/textbook';
import {teC4L06Tb} from './telugu/lesson06.tb';
import {teC4L07Tb} from './telugu/lesson07.tb';
import {teC4L08Tb} from './telugu/lesson08.tb';
import {teC4L09Tb} from './telugu/lesson09.tb';
import {enC4U05Tb} from './english/unit05.tb';
import {enC4U06Tb} from './english/unit06.tb';
import {enC4U07Tb} from './english/unit07.tb';
import {enC4U08Tb} from './english/unit08.tb';
import {maC4U05Tb} from './maths/unit05.tb';
import {maC4U06Tb} from './maths/unit06.tb';
import {maC4U07Tb} from './maths/unit07.tb';
import {maC4U08Tb} from './maths/unit08.tb';
import {maC4U09Tb} from './maths/unit09.tb';
import {evsC4L07Tb} from './evs/lesson07.tb';
import {evsC4L08Tb} from './evs/lesson08.tb';
import {evsC4L09Tb} from './evs/lesson09.tb';
import {evsC4L10Tb} from './evs/lesson10.tb';
import {evsC4L11Tb} from './evs/lesson11.tb';

/**
 * Central registry linking each Class 4 lesson ID to its paired
 * interactive Textbook module (`te-c4-l06`–`l09`, `en-c4-u05`–`u08`,
 * `ma-c4-u05`–`u09`, `evs-c4-l07`–`l11`).
 */
export const TEXTBOOK_LESSONS: Record<string, TextbookLesson> = {
  [teC4L06Tb.id]: teC4L06Tb,
  [teC4L07Tb.id]: teC4L07Tb,
  [teC4L08Tb.id]: teC4L08Tb,
  [teC4L09Tb.id]: teC4L09Tb,
  [enC4U05Tb.id]: enC4U05Tb,
  [enC4U06Tb.id]: enC4U06Tb,
  [enC4U07Tb.id]: enC4U07Tb,
  [enC4U08Tb.id]: enC4U08Tb,
  [maC4U05Tb.id]: maC4U05Tb,
  [maC4U06Tb.id]: maC4U06Tb,
  [maC4U07Tb.id]: maC4U07Tb,
  [maC4U08Tb.id]: maC4U08Tb,
  [maC4U09Tb.id]: maC4U09Tb,
  [evsC4L07Tb.id]: evsC4L07Tb,
  [evsC4L08Tb.id]: evsC4L08Tb,
  [evsC4L09Tb.id]: evsC4L09Tb,
  [evsC4L10Tb.id]: evsC4L10Tb,
  [evsC4L11Tb.id]: evsC4L11Tb,
};

export function getTextbookLesson(lessonId: string): TextbookLesson | undefined {
  return TEXTBOOK_LESSONS[lessonId];
}

export function getTextbookStepCount(lessonId: string): number {
  const tb = TEXTBOOK_LESSONS[lessonId];
  if (!tb) return 0;
  return tb.steps.filter((s) => s.card.type !== 'continued').length;
}
