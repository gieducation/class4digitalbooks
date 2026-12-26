import type {TextbookLesson} from '../../types/textbook';

/**
 * Class 4 EVS — Our Wonderful World (Semester 2)
 * Lesson 9: Communication / సమాచార ప్రసారం
 * Source: 4 TB Maths + EVS Parts 9–10 (Printed pp. 232–253)
 * Status: COMPLETE
 */
export const evsC4L09Tb: TextbookLesson = {
  id: 'evs-c4-l09',
  subject: 'evs',
  number: 'Lesson 9',
  title: 'Communication (సమాచార ప్రసారం)',
  subtitle: 'Types, Personal vs Mass, Timeline & Digital Safety (QR: B8N2I1 · TE: Y8H7B7)',
  pages: 'Pages 232–253',
  focusBadge: 'CG-2 & CG-3',
  lang: 'en-IN',
  partStatus: 'complete',
  steps: [
    {
      id: 'intro',
      label: 'Kavya’s Invitation',
      emoji: '💌',
      card: {
        type: 'listen-story',
        title: 'Kavya’s Annual Day Invitation (Pages 232–233)',
        prompts: [
          'Communication means sharing ideas, thoughts, or feelings with other people.',
          'Even a smile or waving a hand is a way of communication!',
        ],
        story: [
          'One day, Kavya wanted to invite her grandmother to the school annual day. Her mother suggested three ideas: write a letter, make a phone call, or send a photo and message through a mobile.',
          'Kavya chose to send a photo of her invitation card through her mother’s mobile phone — fast and clear!',
        ],
        questions: [
          {
            id: 'evs9-q1',
            prompt: 'Which sends a message faster to someone far away?',
            options: [{label: 'A postcard letter'}, {label: 'A mobile message'}],
            correctIndex: 1,
          },
        ],
      },
    },
    {
      id: 'types',
      label: '4 Types',
      emoji: '🗣️',
      card: {
        type: 'rhyme',
        title: '4 Main Types of Communication (Pages 234–239)',
        focusLetters: ['Verbal', 'Non-Verbal', 'Written', 'Visual / Digital'],
        outcomes: [
          'A. Verbal (Oral/Spoken): talking face-to-face or phone call.',
          'B. Non-Verbal: gestures, facial expressions, nodding, waving, emojis (Sad, Angry, Surprised, Neutral, Worried, Thinking, Happy).',
          'C. Written: letters, postcards, inland letters, envelopes, emails.',
          'D. Visual/Digital: mobiles, computers, WhatsApp, video calls, TV, online classes.',
        ],
        lines: [
          'Do You Know (p.238): PIN code = Postal Index Number (6 digits in India).',
          'India has one of the largest postal systems in the world!',
        ],
        image: '/images/textbook/evs/l09/evs_l09_comm_types.svg',
        imageCaption: '4 Types of Human Communication (Pages 234–235)',
      },
    },
    {
      id: 'personal-mass',
      label: 'Personal vs Mass',
      emoji: '📺',
      card: {
        type: 'domain-map',
        title: 'Personal vs Mass Communication & History Timeline (Pages 240–245)',
        rows: [
          {domain: 'Personal Communication', activity: 'Message shared with 1 or a few people (Letter, Postcard, Phone call, Personal message).'},
          {domain: 'Mass Communication', activity: 'Message shared with MANY people at once (Television, Radio, Newspaper) — great for weather, sports & cyclone alerts!'},
          {domain: 'NEWS History (p.242)', activity: 'World’s first newspaper printed in Germany (1605). First TV broadcast in India began in Delhi (1959).'},
          {domain: 'Ancient Period', activity: 'Drumbeats, pigeons, horse messengers, letters — slow and limited.'},
          {domain: 'Modern Period', activity: 'Telephone, radio, mobile — fast and convenient.'},
          {domain: 'Present Period', activity: 'Internet, AI, video calls — instant and smart!'},
          {domain: 'Milestones (pp.244–245)', activity: 'First letter service in India: 1854 · First telephone (Alexander Graham Bell): 1876 · First email: 1971 · India’s first mobile service: 1995.'},
        ],
      },
    },
    {
      id: 'digital-safety',
      label: 'Digital Safety',
      emoji: '🛡️',
      card: {
        type: 'listen-story',
        title: 'Modern Apps & Internet Safety (Pages 246–249)',
        image: '/images/textbook/evs/l09/l09_digital_safety.jpg',
        imageAlt: 'Kavya and her mother checking whether a holiday message is false',
        prompts: [
          'Social media & learning apps: WhatsApp, YouTube, Facebook, Instagram, X, Google Meet, Zoom, and educational apps like DIKSHA.',
          'Always verify information from authentic sources before believing or sharing it online!',
        ],
        story: [
          'One day, Kavya’s mother received a message: “No school tomorrow!” When Kavya and her mother checked the official school website together, they found the message was FALSE.',
          '3 Smart Steps before sharing: (1) Check who sent it. (2) Check from two trusted sources. (3) Ask an adult or teacher before believing or forwarding.',
          'Digital Safety Tips: Never click unknown links/ads · Ask elders before downloading apps · Don’t talk to strangers online · Never share name, photo, or address · Be kind and polite · Check before forwarding · Use mobile only for limited, safe time.',
        ],
        questions: [
          {
            id: 'evs9-safe-1',
            prompt: 'Clicking an unknown link in a game is:',
            options: [{label: 'Safe'}, {label: 'Unsafe'}],
            correctIndex: 1,
          },
          {
            id: 'evs9-safe-2',
            prompt: 'Asking elders before using a new app is:',
            options: [{label: 'Safe'}, {label: 'Unsafe'}],
            correctIndex: 0,
          },
          {
            id: 'evs9-safe-3',
            prompt: 'Forwarding unknown messages without checking is:',
            options: [{label: 'Safe'}, {label: 'Unsafe'}],
            correctIndex: 1,
          },
          {
            id: 'evs9-safe-4',
            prompt: 'Watching a story video together with family is:',
            options: [{label: 'Safe'}, {label: 'Unsafe'}],
            correctIndex: 0,
          },
        ],
      },
    },
    {
      id: 'improve-learning',
      label: 'Key Words & Qs',
      emoji: '✅',
      card: {
        type: 'tb-check',
        title: 'Key Words & Improve your Learning (Pages 250–253)',
        subtitle: 'Communication · Verbal · Non-Verbal · Sign Language · Mass · Digital · PIN Code · Internet',
        items: [
          {
            kind: 'mcq',
            id: 'e9-tb-q2',
            number: 2,
            prompt: 'A traffic police officer uses a whistle and hand signals to control vehicles. This is an example of:',
            options: [
              {label: 'A) Written'},
              {label: 'B) Verbal'},
              {label: 'C) Non-verbal'},
              {label: 'D) Mass communication'},
            ],
            correctIndex: 2,
          },
          {
            kind: 'mcq',
            id: 'e9-tb-q4',
            number: 4,
            prompt: 'You want to inform everyone in your town about a school talent show at the same time. Which tool would you use?',
            options: [
              {label: 'A) Writing personal letters'},
              {label: 'B) Local Newspaper or Radio announcement'},
              {label: 'C) Going to each house individually'},
              {label: 'D) Staying silent'},
            ],
            correctIndex: 1,
          },
          {
            kind: 'mcq',
            id: 'e9-tb-q6',
            number: 6,
            prompt: 'Identify the correct pair of Modern Communication tools.',
            options: [
              {label: 'A) Letter – Radio'},
              {label: 'B) Email – Smartphone'},
              {label: 'C) Drum beats – Newspaper'},
              {label: 'D) Smoke signals – Television'},
            ],
            correctIndex: 1,
          },
          {
            kind: 'mcq',
            id: 'e9-tb-q8',
            number: 8,
            prompt: 'During an emergency, which method does the government use to inform millions of people at once?',
            options: [
              {label: 'A) Letters'},
              {label: 'B) Mass Media (TV/Radio)'},
              {label: 'C) Postcards'},
              {label: 'D) Door-to-door visits'},
            ],
            correctIndex: 1,
          },
          {
            kind: 'mcq',
            id: 'e9-tb-q10',
            number: 10,
            prompt: 'If you want to save paper and protect trees, which type of communication will you choose?',
            options: [
              {label: 'A) Postal letters'},
              {label: 'B) Digital messages'},
              {label: 'C) Newspapers'},
              {label: 'D) Books'},
            ],
            correctIndex: 1,
          },
          {
            kind: 'mcq',
            id: 'e9-tb-q11',
            number: 11,
            prompt: 'A farmer wants to know the daily market prices of vegetables. Which tool is most helpful?',
            options: [
              {label: 'A) Personal Letter'},
              {label: 'B) Radio/Mobile Apps'},
              {label: 'C) Cinema'},
              {label: 'D) Post box'},
            ],
            correctIndex: 1,
          },
          {
            kind: 'reveal-answer',
            id: 'e9-tb-q9',
            number: 9,
            prompt: 'Classify into Olden Tools vs Modern Tools: Drumbeats, Smartphone, Pigeons, Telegram, Video Call, Inland Letter, Smoke Signals, E-mail.',
            answer: 'Olden Tools: Drumbeats, Pigeons, Telegram, Inland Letter, Smoke Signals · Modern Tools: Smartphone, Video Call, E-mail.',
          },
        ],
      },
    },
  ],
};
