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
      id: 'evs-l09-ws1',
      label: 'WS 1: Odd One Out',
      emoji: '🔍',
      block: {
        type: 'quiz',
        title: 'WB WS 1: Introduction to Communication — Odd One Out (WB pp. 110–112)',
        questions: [
          {
            id: 'e9w1q1',
            prompt: 'Odd One Out #1: Radio, Television, Newspaper, Bicycle',
            options: ['Radio', 'Television', 'Newspaper', 'Bicycle (vehicle)'],
            correctIndex: 3,
            explanation: 'Bicycle is a mode of transport; the others are means of communication.',
          },
          {
            id: 'e9w1q2',
            prompt: 'Odd One Out #2: Laughing, Crying, Sleeping, Waving hand',
            options: ['Laughing', 'Crying', 'Sleeping', 'Waving hand'],
            correctIndex: 2,
            explanation: 'Sleeping does not express a message to others; laughing, crying, and waving communicate feelings!',
          },
          {
            id: 'e9w1q3',
            prompt: 'Odd One Out #3: Invitation Card, Photo, Message, Ice-cream',
            options: ['Invitation Card', 'Photo', 'Message', 'Ice-cream (food)'],
            correctIndex: 3,
            explanation: 'Ice-cream is food; the other three share information.',
          },
        ],
      },
    },
    {
      id: 'evs-l09-ws2-match',
      label: 'WS 2: 4 Types Match',
      emoji: '🗣️',
      block: {
        type: 'match',
        title: 'WB WS 2: Identify the Type of Communication (WB p. 114)',
        instruction: 'Pair each daily action with its communication type.',
        pairs: [
          {id: 'w9t1', left: 'Talking to mother on a phone', right: 'Verbal (మౌఖిక)'},
          {id: 'w9t2', left: 'Waving hand to say Hello', right: 'Non-Verbal (మౌఖికేతర)'},
          {id: 'w9t3', left: 'Sending a photo on WhatsApp', right: 'Digital (డిజిటల్)'},
          {id: 'w9t4', left: 'Writing a letter to a friend', right: 'Written (రాతపూర్వక)'},
          {id: 'w9t5', left: 'Nodding head to say Yes', right: 'Non-Verbal (gesture)'},
        ],
      },
    },
    {
      id: 'evs-l09-ws2-quiz',
      label: 'WS 2: Koti & Ali',
      emoji: '💌',
      block: {
        type: 'quiz',
        title: 'WB WS 2: Koti & Ali Birthday Card Passage (WB pp. 114–116)',
        questions: [
          {
            id: 'e9w2q1',
            prompt: 'Which is an example of Verbal Communication?',
            options: ['Writing a letter', 'Talking on a phone', 'Using emojis', 'Making gestures'],
            correctIndex: 1,
            explanation: 'Talking on a phone uses spoken words (Verbal).',
          },
          {
            id: 'e9w2q2',
            prompt: 'Your teacher puts a finger on her lips in class. What does this gesture mean?',
            options: ['Talk loudly', 'Be silent (నిశ్శబ్దం)', 'Sing a song', 'Run outside'],
            correctIndex: 1,
            explanation: 'Finger on lips is a non-verbal gesture meaning "be silent."',
          },
          {
            id: 'e9w2q3',
            prompt: 'You must send a photo to relatives urgently. Which reaches FASTEST?',
            options: ['Courier', 'WhatsApp or Email', 'Giving in person', 'Newspaper ad'],
            correctIndex: 1,
            explanation: 'Digital apps like WhatsApp or Email deliver photos in seconds!',
          },
          {
            id: 'e9w2q4',
            prompt: 'What do you use to SEE and talk directly to a friend far away?',
            options: ['Newspaper', 'Letter', 'Video Call (వీడియో కాల్)', 'Radio'],
            correctIndex: 2,
            explanation: 'Video calls let you both see and talk in real time.',
          },
        ],
      },
    },
    {
      id: 'evs-l09-s1',
      label: 'WS 3: Personal vs Mass',
      emoji: '📡',
      block: {
        type: 'sort',
        title: 'WB WS 3: Sort Personal vs Mass Communication (WB p. 118)',
        instruction: 'Place each tool into Personal or Mass communication.',
        buckets: [
          {id: 'personal', label: 'Personal (వ్యక్తిగత)', color: '#7c3aed'},
          {id: 'mass', label: 'Mass Media (సామూహిక)', color: '#059669'},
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
      id: 'evs-l09-wb1',
      label: 'WS 3: Fast vs Slow',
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
      id: 'evs-l09-s2',
      label: 'WS 4: Olden vs Modern',
      emoji: '🕰️',
      block: {
        type: 'sort',
        title: 'WS 4 & TB p. 252: Olden vs Modern Tools',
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
      id: 'evs-l09-ws4-match',
      label: 'WS 4: Timeline & Apps',
      emoji: '📱',
      block: {
        type: 'match',
        title: 'WB WS 4–5: Time Periods & App Icons (WB pp. 122, 127)',
        instruction: 'Match each communication method or icon description to its period/app.',
        pairs: [
          {id: 'w9p1', left: 'Drumbeats & Pigeons', right: 'Ancient Period (ప్రాచీన కాలం)'},
          {id: 'w9p2', left: 'Letters & Telephone', right: 'Modern Period (ఆధునిక కాలం)'},
          {id: 'w9p3', left: 'Video calls & AI', right: 'Digital Period (డిజిటల్ కాలం)'},
          {id: 'w9p4', left: 'Blue "f" icon', right: 'Facebook'},
          {id: 'w9p5', left: 'Green phone bubble', right: 'WhatsApp'},
          {id: 'w9p6', left: 'Red play button', right: 'YouTube'},
        ],
      },
    },
    {
      id: 'evs-l09-s3',
      label: 'WS 5: Safe or Unsafe?',
      emoji: '🛡️',
      block: {
        type: 'sort',
        title: 'WB WS 5: Safe or Unsafe Online Habits? (WB p. 128)',
        instruction: 'Decide whether each digital habit is Safe or Unsafe.',
        buckets: [
          {id: 'safe', label: 'Safe (సురక్షితం)', color: '#16a34a'},
          {id: 'unsafe', label: 'Unsafe (అసురక్షితం)', color: '#dc2626'},
        ],
        items: [
          {id: 'sf1', label: 'Asking elders before using an app', bucketId: 'safe'},
          {id: 'sf2', label: 'Watching a story video with family', bucketId: 'safe'},
          {id: 'sf3', label: 'Checking if a message is true before sending', bucketId: 'safe'},
          {id: 'sf4', label: 'Using a mobile phone while elders watch', bucketId: 'safe'},
          {id: 'un1', label: 'Clicking a link sent by a stranger', bucketId: 'unsafe'},
          {id: 'un2', label: 'Sharing name & address online with everyone', bucketId: 'unsafe'},
        ],
      },
    },
    {
      id: 'evs-l09-wb2',
      label: 'Assessment & Facts',
      emoji: '🏆',
      block: {
        type: 'quiz',
        title: 'WB WS 5 (Raju’s Link), Key Facts & Assessment (WB pp. 126–132)',
        questions: [
          {
            id: 'e9q1',
            prompt: 'How many digits are in an Indian PIN code (Postal Index Number)?',
            options: ['4 digits', '5 digits', '6 digits', '8 digits'],
            correctIndex: 2,
            explanation: 'Indian PIN codes have 6 digits to locate the exact post office.',
          },
          {
            id: 'e9q2',
            prompt: 'Raju got a message: "You won 1 lakh rupees! Click the link." What should he do?',
            options: ['Click it quickly', 'Delete it & ask elders', 'Share with all friends', 'Send home address'],
            correctIndex: 1,
            explanation: 'Unknown prize links can hack your phone! Delete them and tell parents/elders.',
          },
          {
            id: 'e9q3',
            prompt: 'Who invented the first telephone in 1876?',
            options: ['Sushrutha', 'Alexander Graham Bell', 'Rabindranath Tagore', 'Bezawada Wilson'],
            correctIndex: 1,
            explanation: 'Alexander Graham Bell invented the telephone in 1876.',
          },
          {
            id: 'e9wb3',
            prompt: 'WS 4 (p. 124): Correct order from OLDEST (1) to NEWEST (5):',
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
            id: 'e9wb5',
            prompt: 'Assessment (p. 130): Best way for the government to inform everyone about "Pulse Polio"?',
            options: ['Writing letters to everyone', 'Announcing through TV or Radio', 'Calling every person', 'Sending a messenger to each house'],
            correctIndex: 1,
            explanation: 'Mass communication (TV, Radio, Newspapers) reaches millions of people at once!',
          },
        ],
      },
    },
  ],
};
