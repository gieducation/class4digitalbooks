import type {TextbookLesson} from '../../types/textbook';

/**
 * Class 4 EVS — Our Wonderful World (Semester 2)
 * Lesson 9: Communication / సమాచార ప్రసారం
 * Source: 4 TB Maths + EVS Part 9 (Printed pp. 232–244)
 * Status: Partial — continues in 4 TB Maths + EVS Part 10 (pp. 245–253)
 */
export const evsC4L09Tb: TextbookLesson = {
  id: 'evs-c4-l09',
  subject: 'evs',
  number: 'Lesson 9',
  title: 'Communication (సమాచార ప్రసారం)',
  subtitle: 'Types, Personal vs Mass & Timeline (QR: B8N2I1 · TE: Y8H7B7)',
  pages: 'Pages 232–244 (continues in Part 10)',
  focusBadge: 'CG-2 & CG-3 · Partial',
  lang: 'en-IN',
  partStatus: 'partial',
  continuedInPart: 'Part 10 (pp. 245–253)',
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
        title: 'Personal vs Mass Communication & History Timeline (Pages 240–244)',
        rows: [
          {domain: 'Personal Communication', activity: 'Message shared with 1 or a few people (Letter, Postcard, Phone call, Personal message).'},
          {domain: 'Mass Communication', activity: 'Message shared with MANY people at once (Television, Radio, Newspaper) — great for weather, sports & cyclone alerts!'},
          {domain: 'NEWS History (p.242)', activity: 'World’s first newspaper printed in Germany (1605). First TV broadcast in India began in Delhi (1959).'},
          {domain: 'Ancient Period', activity: 'Drumbeats, pigeons, horse messengers, letters — slow and limited.'},
          {domain: 'Modern Period', activity: 'Telephone, radio, mobile — fast and convenient.'},
          {domain: 'Present Period', activity: 'Internet, AI, video calls — instant and smart!'},
          {domain: 'Milestones (p.244)', activity: 'First letter service in India: 1854 · First telephone (Alexander Graham Bell): 1876 · First email: 1971 · India’s first mobile service: 1995.'},
        ],
      },
    },
    {
      id: 'continued',
      label: 'Part 10 Next',
      emoji: '⏭️',
      card: {
        type: 'continued',
        nextPartLabel: '4 TB Maths + EVS — Part 10',
        pendingPages: 'Printed pp. 245–253',
        note: 'Lesson 9 continues in Part 10 with digital safety rules, exercises & Improve Your Learning, followed by Lesson 10.',
      },
    },
  ],
};
