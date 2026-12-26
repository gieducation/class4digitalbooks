import type {UnitLesson} from '../../types/curriculum';

/**
 * Class 4 EVS — Our Wonderful World (Semester 2)
 * Lesson 9: Communication (సమాచార ప్రసారం) — TB pp. 232–253 · WB pp. 110–132 COMPLETE
 */
export const evsLesson09: UnitLesson = {
  id: 'evs-c4-l09',
  subject: 'evs',
  number: 'Lesson 9',
  title: 'Communication (సమాచార ప్రసారం)',
  subtitle: 'TB pp. 232–253 · WB pp. 110–132 (WS 1–5 + Assessment) — COMPLETE',
  month: 'Dec–Jan',
  pages: 'TB pp. 232–253 · WB pp. 110–132',
  focusBadge: 'TB & WB Complete',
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
      label: 'Olden vs Modern',
      emoji: '🕰️',
      block: {
        type: 'sort',
        title: 'Sort: Olden vs Modern Tools (TB p. 252 Q9)',
        instruction: 'Group each communication tool into Olden or Modern.',
        buckets: [
          {id: 'olden', label: 'Olden Tools', color: '#d97706'},
          {id: 'modern', label: 'Modern Tools', color: '#2563eb'},
        ],
        items: [
          {id: 'o1', label: 'Drumbeats', bucketId: 'olden'},
          {id: 'o2', label: 'Pigeons', bucketId: 'olden'},
          {id: 'o3', label: 'Telegram', bucketId: 'olden'},
          {id: 'o4', label: 'Inland Letter', bucketId: 'olden'},
          {id: 'o5', label: 'Smoke Signals', bucketId: 'olden'},
          {id: 'm1', label: 'Smartphone', bucketId: 'modern'},
          {id: 'm2', label: 'Video Call', bucketId: 'modern'},
          {id: 'm3', label: 'E-mail', bucketId: 'modern'},
        ],
      },
    },
    {
      id: 'evs-l09-s3',
      label: 'Safe or Unsafe?',
      emoji: '🛡️',
      block: {
        type: 'sort',
        title: 'Activity: Safe or Unsafe Online Habits? (TB p. 248)',
        instruction: 'Decide whether each digital habit is Safe or Unsafe.',
        buckets: [
          {id: 'safe', label: 'Safe', color: '#16a34a'},
          {id: 'unsafe', label: 'Unsafe', color: '#dc2626'},
        ],
        items: [
          {id: 'sf1', label: 'Asking elders before using an app', bucketId: 'safe'},
          {id: 'sf2', label: 'Watching a story video with family', bucketId: 'safe'},
          {id: 'un1', label: 'Clicking a link in a game', bucketId: 'unsafe'},
          {id: 'un2', label: 'Forwarding unknown messages', bucketId: 'unsafe'},
          {id: 'un3', label: 'Sharing home address with strangers', bucketId: 'unsafe'},
          {id: 'sf3', label: 'Verifying news on trusted sources', bucketId: 'safe'},
        ],
      },
    },
    {
      id: 'evs-l09-s4',
      label: 'Communication Quiz',
      emoji: '📞',
      block: {
        type: 'quiz',
        title: 'Communication & Safety Quiz (TB pp. 234–253)',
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
            prompt: 'A traffic police officer using a whistle and hand signals is an example of:',
            options: ['Written communication', 'Verbal communication', 'Non-verbal communication', 'Mass communication'],
            correctIndex: 2,
            explanation: 'Communicating without words using signals/gestures is non-verbal communication (Q2, p.250).',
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
            prompt: 'Which pair shows Modern Communication tools (Q6, p.252)?',
            options: ['Letter – Radio', 'Email – Smartphone', 'Drum beats – Newspaper', 'Smoke signals – TV'],
            correctIndex: 1,
            explanation: 'Email and Smartphone are both modern digital communication tools.',
          },
          {
            id: 'e9q5',
            prompt: 'Which saves paper and helps protect trees?',
            options: ['Postal letters', 'Digital messages', 'Newspapers', 'Printed flyers'],
            correctIndex: 1,
            explanation: 'Digital messages save paper and protect trees (Q10, p.252).',
          },
          {
            id: 'e9q6',
            prompt: 'When did India’s first mobile phone service start?',
            options: ['1854', '1959', '1971', '1995'],
            correctIndex: 3,
            explanation: 'First letter service: 1854 · First email: 1971 · First mobile in India: 1995.',
          },
        ],
      },
    },
    {
      id: 'evs-l09-wb1',
      label: 'WB Fast vs Slow',
      emoji: '⚡',
      block: {
        type: 'sort',
        title: 'WB WS 3: Sort Fast vs Slow Communication Tools (WB p. 121)',
        instruction: 'Place each tool into Fast (instant) or Slow (takes a few days).',
        buckets: [
          {id: 'fast', label: 'Fast (Instant)', color: '#7c3aed'},
          {id: 'slow', label: 'Slow (Takes Days)', color: '#d97706'},
        ],
        items: [
          {id: 'fs1', label: 'Mobile Phone', bucketId: 'fast'},
          {id: 'fs2', label: 'Email', bucketId: 'fast'},
          {id: 'fs3', label: 'WhatsApp', bucketId: 'fast'},
          {id: 'fs4', label: 'Postcard', bucketId: 'slow'},
          {id: 'fs5', label: 'Inland Letter', bucketId: 'slow'},
        ],
      },
    },
    {
      id: 'evs-l09-wb2',
      label: 'WB WS 1–5 & Test',
      emoji: '📝',
      block: {
        type: 'quiz',
        title: 'WB WS 1–5 & Assessment: Types, Timeline & App Safety (WB pp. 110–132)',
        questions: [
          {
            id: 'e9wb1',
            prompt: 'WS 1 (Odd One Out, p. 112): Pick the odd item in (Radio, TV, Newspaper, Bicycle) & (Invitation, Photo, Message, Ice-cream):',
            options: ['Radio, Photo', 'Bicycle, Ice-cream', 'TV, Message', 'Newspaper, Invitation'],
            correctIndex: 1,
            explanation: 'Bicycle is a vehicle and Ice-cream is food — the others are means of communication.',
          },
          {
            id: 'e9wb2',
            prompt: 'WS 2 (p. 114–116): Waving your hand or teacher putting a finger on her lips is which type of communication?',
            options: ['Written', 'Verbal', 'Non-Verbal (gesture)', 'Mass'],
            correctIndex: 2,
            explanation: 'Gestures and facial expressions without words are Non-Verbal communication.',
          },
          {
            id: 'e9wb3',
            prompt: 'WS 4 (p. 124): Order from OLDEST (1) to NEWEST (5):',
            options: [
              'Pigeons → Drumbeats → Radio → Postcard → Video Call',
              'Drumbeats → Pigeons → Postcard → Radio/Telephone → Computer/Video',
              'Postcard → Pigeons → Drumbeats → Telephone → Video Call',
              'Drumbeats → Postcard → Pigeons → Telephone → Computer',
            ],
            correctIndex: 1,
            explanation: 'Ancient (Drumbeats → Pigeons) → Modern (Postcard → Radio/Telephone) → Digital (Computer/Video).',
          },
          {
            id: 'e9wb4',
            prompt: 'WS 5 (p. 127): Match the apps — blue "f", green phone bubble, camera, red play button, Meet icon:',
            options: [
              'Facebook · WhatsApp · Instagram · YouTube · Google Meet',
              'Instagram · WhatsApp · Facebook · Google Meet · YouTube',
              'Facebook · YouTube · Instagram · WhatsApp · Google Meet',
              'WhatsApp · Facebook · YouTube · Instagram · Google Meet',
            ],
            correctIndex: 0,
            explanation: 'f = Facebook · Green phone = WhatsApp · Camera = Instagram · Red play = YouTube · Meet = Google Meet.',
          },
          {
            id: 'e9wb5',
            prompt: 'Assessment (p. 130): Best way for the government to inform everyone at once about "Pulse Polio"?',
            options: ['Writing letters to everyone', 'Announcing through TV or Radio', 'Calling every person', 'Sending a messenger to each house'],
            correctIndex: 1,
            explanation: 'Mass communication (TV, Radio, Newspapers) reaches millions of people at the same time!',
          },
        ],
      },
    },
  ],
};
