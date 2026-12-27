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
        title: 'Kavya’s Annual Day Invitation (కావ్య ఆహ్వానం — pp. 232–233)',
        image: '/images/textbook/evs/l09/l09_kavya_invitation.jpg',
        imageAlt: 'Kavya and her mother talking about sending an annual day invitation',
        prompts: [
          'Communication means sharing ideas, thoughts, or feelings with other people (ఆలోచనలు, భావాలను ఇతరులతో పంచుకోవడం).',
          'Even a smile or waving a hand is a way of communication!',
        ],
        story: [
          'One day, Kavya wanted to invite her grandmother to the school annual day. Her mother suggested three ideas: write a letter, make a phone call, or send a photo and message through a mobile.',
          'Kavya chose to send a photo of her invitation card through her mother’s mobile phone — fast and clear!',
          'ఒకరోజు కావ్య తన అమ్మమ్మను పాఠశాల వార్షికోత్సవానికి ఆహ్వానించాలని అనుకుంది. ఉత్తరం, ఫోన్ కాల్ కన్నా వేగంగా చేరేలా తన తల్లి మొబైల్‌లో ఆహ్వాన పత్రం ఫోటో పంపింది!',
        ],
        questions: [
          {
            id: 'evs9-q1',
            prompt: 'Which sends a message faster to someone far away?',
            options: [{label: 'A postcard letter (పోస్టుకార్డు)'}, {label: 'A mobile message (మొబైల్ సందేశం)'}],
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
        title: '4 Main Types of Communication (సమాచార ప్రసార రకాలు — pp. 234–239)',
        focusLetters: ['Verbal (మౌఖిక)', 'Non-Verbal (మౌఖికేతర)', 'Written (రాతపూర్వక)', 'Digital (డిజిటల్)'],
        outcomes: [
          'A. Verbal (Oral/Spoken): talking face-to-face or phone call (ఫోన్‌లో మాట్లాడటం).',
          'B. Non-Verbal: gestures, facial expressions, nodding, waving, emojis (Sad, Angry, Surprised, Neutral, Worried, Thinking, Happy).',
          'C. Written: letters, postcards, inland letters, envelopes, emails.',
          'D. Visual/Digital: mobiles, computers, WhatsApp, video calls, TV, online classes.',
        ],
        lines: [
          'Mime Activity (మూకాభినయం): Act out eating, reading, crying, or sleeping silently — friends guess!',
          'Remember: A smile communicates happiness without a single spoken word.',
        ],
        image: '/images/textbook/evs/l09/l09_types_diagram.jpg',
        imageCaption: '4 Types of Human Communication (Pages 234–235)',
      },
    },
    {
      id: 'nonverbal-emojis',
      label: 'Facial Expressions',
      emoji: '😊',
      card: {
        type: 'domain-map',
        title: 'Non-Verbal Communication: Emotions & Gestures (pp. 236–237)',
        image: '/images/textbook/evs/l09/l09_nonverbal_emojis.jpg',
        imageCaption: 'Sad, Angry, Surprised, Neutral, Worried, Thinking & Happy (p. 236)',
        rows: [
          {domain: 'Facial Expressions', activity: 'Smile = Happy · Frown = Sad/Angry · Wide eyes = Surprised.'},
          {domain: 'Hand Gestures', activity: 'Waving hand = Hello/Bye · Nodding head = Yes · Finger on lips = Silence.'},
          {domain: 'Mime Game (మూకాభినయం)', activity: 'Act out eating, reading, crying, or sleeping without words and let friends guess!'},
        ],
      },
    },
    {
      id: 'postal-pincode',
      label: 'Letters & PIN Code',
      emoji: '📮',
      card: {
        type: 'domain-map',
        title: 'Written Letters & India’s Postal System (ఉత్తరాలు & పిన్ కోడ్ — pp. 238–239)',
        image: '/images/textbook/evs/l09/l09_postal_items.jpg',
        imageCaption: 'Postcard · Envelope · Inland Letter (Page 238)',
        rows: [
          {domain: '3 Postal Cards', activity: 'Postcard (పోస్టుకార్డు) · Envelope (ఎన్వలప్ కవర్) · Inland Letter (ఇన్‌ల్యాండ్ లెటర్).'},
          {domain: 'Receiver’s Address', activity: 'Write Name, House No./Street, Village/Town, Mandal, District, and 6-digit PIN Code clearly.'},
          {domain: 'PIN Code (పిన్ కోడ్)', activity: 'Postal Index Number — a 6-digit code in India that helps post offices find the exact area.'},
          {domain: 'Do You Know! (p. 238)', activity: 'India has one of the largest postal systems in the world! First letter service started in 1854.'},
        ],
      },
    },
    {
      id: 'personal-mass',
      label: 'Personal vs Mass',
      emoji: '📺',
      card: {
        type: 'domain-map',
        title: 'Personal vs Mass Communication (వ్యక్తిగత vs సామూహిక — pp. 240–243)',
        image: '/images/textbook/evs/l09/l09_personal_vs_mass.jpg',
        imageCaption: 'Personal (chatting, letter) vs Mass (TV news, radio) — p. 240',
        rows: [
          {domain: 'Personal Communication (వ్యక్తిగత)', activity: 'Message shared with 1 or a few people: Letter, Postcard, Phone call, Personal message.'},
          {domain: 'Mass Communication (సామూహిక)', activity: 'Message shared with MANY people at the same time: Television, Radio, Newspaper.'},
          {domain: 'Why Mass Media Helps', activity: 'Gives weather updates, cyclone alerts, sports, health info (like Pulse Polio announcements).'},
          {domain: 'NEWS Facts (p. 242)', activity: 'World’s first newspaper: Germany (1605). First TV broadcast in India: Delhi (1959).'},
        ],
      },
    },
    {
      id: 'timeline',
      label: 'History Timeline',
      emoji: '⏳',
      card: {
        type: 'domain-map',
        title: 'Journey of Communication — Past to Present (pp. 242–245)',
        image: '/images/textbook/evs/l09/l09_timeline_journey.jpg',
        imageCaption: 'Drumbeats → Horse messenger → Pigeon → Radio & Telephone → Smartphones (p. 244)',
        rows: [
          {domain: 'Ancient Period (ప్రాచీన కాలం)', activity: 'Drumbeats (డప్పు శబ్దాలు), Pigeons (పావురాలు), Horse messengers — slow and limited.'},
          {domain: 'Modern Period (ఆధునిక కాలం)', activity: 'Letters, Telegrams, Radio, Landline Telephone, Mobile — fast and convenient.'},
          {domain: 'Present / Digital Period (డిజిటల్ కాలం)', activity: 'Internet, Emails, Video calls, AI — instant and smart!'},
          {domain: 'Key Dates (p. 244)', activity: '1854: First letter service in India · 1876: Telephone (Alexander Graham Bell) · 1971: First email · 1995: India’s first mobile service.'},
          {domain: 'Space Communication', activity: 'Today we can talk to astronauts in space using satellites (ఉపగ్రహాలు)!'},
        ],
      },
    },
    {
      id: 'digital-safety',
      label: 'Digital Safety',
      emoji: '🛡️',
      card: {
        type: 'listen-story',
        title: 'Modern Apps & Internet Safety (ఆధునిక యాప్‌లు & ఇంటర్నెట్ భద్రత — pp. 246–249)',
        image: '/images/textbook/evs/l09/l09_digital_safety.jpg',
        imageAlt: 'Kavya and her mother checking whether a holiday message is false',
        prompts: [
          'Social & learning apps: WhatsApp, YouTube, Facebook, Instagram, X, Google Meet, Zoom, and DIKSHA.',
          'Always verify online information before believing or forwarding it!',
        ],
        story: [
          'One day, Kavya’s mother received a message: “No school tomorrow!” When Kavya and her mother checked the official school website together, they found the message was FALSE.',
          '3 Smart Steps before sharing: (1) Check who sent it. (2) Check from two trusted sources. (3) Ask an adult or teacher before believing or forwarding.',
          'Digital Safety Rules: Never click unknown links · Ask elders before downloading apps · Never share name, photo, or address with strangers · Use mobiles only for limited, safe time.',
        ],
        questions: [
          {
            id: 'evs9-safe-1',
            prompt: 'Clicking an unknown link in a game is:',
            options: [{label: 'Safe (సురక్షితం)'}, {label: 'Unsafe (అసురక్షితం)'}],
            correctIndex: 1,
          },
          {
            id: 'evs9-safe-2',
            prompt: 'Asking elders before using a new app is:',
            options: [{label: 'Safe (సురక్షితం)'}, {label: 'Unsafe (అసురక్షితం)'}],
            correctIndex: 0,
          },
          {
            id: 'evs9-safe-3',
            prompt: 'Forwarding unknown messages without checking is:',
            options: [{label: 'Safe (సురక్షితం)'}, {label: 'Unsafe (అసురక్షితం)'}],
            correctIndex: 1,
          },
          {
            id: 'evs9-safe-4',
            prompt: 'Watching a story video together with family is:',
            options: [{label: 'Safe (సురక్షితం)'}, {label: 'Unsafe (అసురక్షితం)'}],
            correctIndex: 0,
          },
        ],
      },
    },
    {
      id: 'bilingual-vocab',
      label: 'Key Words',
      emoji: '📝',
      card: {
        type: 'domain-map',
        title: 'Bilingual Key Words (కీలక పదాలు — EN ↔ తెలుగు)',
        image: '/images/textbook/evs/l09/l09_digital_apps_row.jpg',
        imageCaption: 'Digital & learning apps: WhatsApp, YouTube, Facebook, Instagram, X, Meet, Zoom & DIKSHA',
        rows: [
          {domain: 'Communication · Gesture', activity: 'సమాచార ప్రసారం · సైగ / అభినయం'},
          {domain: 'Verbal · Non-Verbal · Written', activity: 'మౌఖిక · మౌఖికేతర · రాతపూర్వక'},
          {domain: 'Personal · Mass Communication', activity: 'వ్యక్తిగత · సామూహిక సమాచార ప్రసారం'},
          {domain: 'PIN Code · Fake News · Digital Safety', activity: 'పిన్ కోడ్ · నకిలీ వార్త · డిజిటల్ భద్రత'},
        ],
      },
    },
    {
      id: 'improve-learning',
      label: 'Improve Learning',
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
          {
            kind: 'mcq',
            id: 'e9-tb-news',
            number: 12,
            image: '/images/textbook/evs/l09/l09_news_compass.jpg',
            prompt: 'NEWS brings information from North, East, West & South. Where was the world’s first newspaper printed (1605)?',
            options: [{label: 'Germany'}, {label: 'India'}, {label: 'Japan'}, {label: 'USA'}],
            correctIndex: 0,
          },
          {
            kind: 'mcq',
            id: 'e9-tb-wheel',
            number: 13,
            image: '/images/textbook/evs/l09/l09_timeline_wheel.jpg',
            prompt: 'Which tool is the OLDEST in the Timeline Wheel of Communication?',
            options: [{label: 'Drumbeats (Long ago)'}, {label: 'Letter'}, {label: 'Telephone'}, {label: 'Internet'}],
            correctIndex: 0,
          },
        ],
      },
    },
  ],
};
