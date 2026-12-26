import type {UnitLesson} from '../../types/curriculum';

/**
 * Class 4 English — Blossoms – 4 Workbook
 * Unit 7: Birbal Caught the Thief — Worksheets 7.1 to 7.8 (WB pp. 71–78; 7.9+ in Part 4)
 */
export const unit07: UnitLesson = {
  id: 'en-c4-u07',
  subject: 'english',
  number: 'Unit 7',
  title: 'Birbal Caught the Thief',
  subtitle: 'Wisdom & wit · TB & WB Complete (pp. 71–83)',
  month: 'Dec–Jan',
  pages: 'WB 71–83',
  focusBadge: 'Past Continuous · 10 WS',
  lang: 'en-IN',
  steps: [
    {
      id: 'ws7-1',
      label: 'WS 7.1',
      emoji: '💎',
      block: {
        type: 'quiz',
        title: 'Worksheet 7.1 — Comprehension & Synonyms (p. 71)',
        questions: [
          {id: 'u7-w1-q1', prompt: '1. Where did the rich merchant live?', options: ['In a big city', 'In a village', 'In a palace', 'Near a river'], correctIndex: 1},
          {id: 'u7-w1-q2', prompt: '2. What did the merchant do after suspecting his servants?', options: ['Punished all servants', 'Searched the forest', 'Left the village', 'Went to King Akbar’s court'], correctIndex: 3},
          {id: 'u7-w1-q3', prompt: '3. Why did King Akbar ask Birbal to help?', options: ['Birbal was rich', 'Birbal was a servant', 'Known for wisdom & problem-solving', 'Lived near the forest'], correctIndex: 2},
          {id: 'u7-w1-s1', prompt: 'Synonym of “surrounded”:', options: ['broken', 'covered'], correctIndex: 1},
          {id: 'u7-w1-s2', prompt: 'Synonym of “quietly”:', options: ['silently', 'loudly'], correctIndex: 0},
          {id: 'u7-w1-s3', prompt: 'Synonym of “precious”:', options: ['cheap', 'valuable'], correctIndex: 1},
          {id: 'u7-w1-s4', prompt: 'Synonym of “denied”:', options: ['refused', 'accepted'], correctIndex: 0},
          {id: 'u7-w1-s5', prompt: 'Synonym of “suspected”:', options: ['believed without proof', 'confirmed'], correctIndex: 0},
        ],
      },
    },
    {
      id: 'ws7-2-match',
      label: 'WS 7.2',
      emoji: '🔗',
      block: {
        type: 'match',
        title: 'Worksheet 7.2 (II) — Match the Facts (p. 72)',
        instruction: 'Match each part with its right ending.',
        pairs: [
          {id: 'm1', left: 'Birbal went to the house', right: 'to find the thief.'},
          {id: 'm2', left: 'The servants', right: 'denied the theft.'},
          {id: 'm3', left: 'The sticks', right: 'were of equal length.'},
          {id: 'm4', left: 'The real thief’s stick', right: 'would grow longer.'},
          {id: 'm5', left: 'All servants', right: 'must come back tomorrow.'},
        ],
      },
    },
    {
      id: 'ws7-2-unscramble',
      label: 'WS 7.2 (III)',
      emoji: '🔤',
      block: {
        type: 'word-builder',
        title: 'Worksheet 7.2 (III) — Unscramble Words (p. 72)',
        instruction: 'Unscramble the letters to form meaningful words from the story.',
        branches: [
          {prefix: 'lensto', suffixes: ['→'], results: ['stolen']},
          {prefix: 'ickst', suffixes: ['→'], results: ['stick']},
        ],
        unscramble: [
          {scrambled: 'vantsser', answer: 'servants'},
          {scrambled: 'lensto', answer: 'stolen'},
          {scrambled: 'antchmer', answer: 'merchant'},
          {scrambled: 'monddia', answer: 'diamond'},
          {scrambled: 'ickst', answer: 'stick'},
          {scrambled: 'rrowtom', answer: 'tomorrow'},
          {scrambled: 'hesinc', answer: 'inches'},
          {scrambled: 'eftthi', answer: 'thief'},
          {scrambled: 'ntmeom', answer: 'moment'},
          {scrambled: 'iedden', answer: 'denied'},
        ],
      },
    },
    {
      id: 'ws7-3-4',
      label: 'WS 7.3–7.4',
      emoji: '📝',
      block: {
        type: 'quiz',
        title: 'Worksheets 7.3 & 7.4 — T/F, Spellings & Antonyms (pp. 73–74)',
        questions: [
          {id: 'w3-tf1', prompt: 'WS 7.3: One servant’s stick was longer by two inches.', options: ['True', 'False'], correctIndex: 1},
          {id: 'w3-tf2', prompt: 'WS 7.3: Birbal shouted to catch the servant with the shorter stick.', options: ['True', 'False'], correctIndex: 0},
          {id: 'w3-sp1', prompt: 'Wrong spelling: servant – theif – merchant – stick', options: ['servant', 'theif', 'merchant', 'stick'], correctIndex: 1},
          {id: 'w3-sp2', prompt: 'Wrong spelling: tomorrow – present – deneid – moment', options: ['tomorrow', 'present', 'deneid', 'moment'], correctIndex: 2},
          {id: 'w3-sp3', prompt: 'Wrong spelling: kigdom – diamonds – forest – minister', options: ['kigdom', 'diamonds', 'forest', 'minister'], correctIndex: 0},
          {id: 'w4-ant1', prompt: 'WS 7.4 Antonym: The merchant was ______ (poor).', options: ['rich', 'sad'], correctIndex: 0},
          {id: 'w4-ant2', prompt: 'WS 7.4 Antonym: Someone entered ______ (loudly).', options: ['slowly', 'quietly'], correctIndex: 1},
          {id: 'w4-ant3', prompt: 'WS 7.4 Antonym: The diamonds were ______ (worthless).', options: ['precious', 'heavy'], correctIndex: 0},
          {id: 'w4-ant4', prompt: 'WS 7.4 Antonym: The servants ______ (admitted) the theft.', options: ['denied', 'liked'], correctIndex: 0},
        ],
      },
    },
    {
      id: 'ws7-5',
      label: 'WS 7.5',
      emoji: '🧩',
      block: {
        type: 'info-cards',
        title: 'Worksheet 7.5 — ABC Order, Odd One & “MERCHANT” Words (p. 75)',
        cards: [
          {title: 'II. Odd One Out', subtitle: '1. forest (others are people) · 2. stick (others are valuables) · 3. village (others are court roles) · 4. diamond (others are times of day) · 5. inch (others are places)', emoji: '🎯'},
          {
            title: 'III. Clues using letters of “MERCHANT”',
            subtitle: '1. small insect: ant · 2. wear on head: hat · 3. gives eggs: hen · 4. says mew: cat · 5. decorate floor: mat · 6. hot drink: tea · 7. body part to hear: ear · 8. payment for lease: rent · 9. between 9 & 11: ten · 10. plural of man: men',
            emoji: '✨',
          },
          {
            title: 'I. Alphabetical Order (Sets 1–2)',
            subtitle: '1. Birbal, enquire, house, merchant, servant · 2. again, denied, diamond, previous, stolen',
            emoji: '🔤',
          },
        ],
      },
    },
    {
      id: 'ws7-6',
      label: 'WS 7.6',
      emoji: '⏳',
      block: {
        type: 'quiz',
        title: 'Worksheet 7.6 — Past Continuous Tense (p. 76)',
        questions: [
          {id: 'w6-1', prompt: '1. The teacher stopped the children when they ______ (go) out.', options: ['was going', 'were going', 'went'], correctIndex: 1},
          {id: 'w6-2', prompt: '2. The doctor ______ (examine) the patient when I entered.', options: ['was examining', 'were examining', 'examines'], correctIndex: 0},
          {id: 'w6-3', prompt: '3. Kumari fell down while she ______ (climb) the tree.', options: ['was climbing', 'were climbing', 'climbs'], correctIndex: 0},
          {id: 'w6-4', prompt: '4. While Vaishu ______ (do) her homework, lights went off.', options: ['was doing', 'were doing', 'does'], correctIndex: 0},
          {id: 'w6-5', prompt: '5. The boys ______ (play) cricket when it started to rain.', options: ['was playing', 'were playing', 'plays'], correctIndex: 1},
          {id: 'w6-6', prompt: 'Rewrite “I played in the park.” in Past Continuous:', options: ['I was playing in the park.', 'I were playing in the park.'], correctIndex: 0},
        ],
      },
    },
    {
      id: 'ws7-sort',
      label: 'Sort Tenses',
      emoji: '🗂️',
      block: {
        type: 'sort',
        title: 'Sort: Simple Past vs Past Continuous',
        instruction: 'Put each verb phrase into the correct tense basket!',
        buckets: [
          {id: 'past', label: 'Simple Past (completed)', color: '#b45309'},
          {id: 'cont', label: 'Past Continuous (was/were + -ing)', color: '#1b7a45'},
        ],
        items: [
          {id: 'u7s1', label: 'stole the diamonds', bucketId: 'past'},
          {id: 'u7s2', label: 'called Birbal', bucketId: 'past'},
          {id: 'u7s3', label: 'cut the stick', bucketId: 'past'},
          {id: 'u7s4', label: 'denied the theft', bucketId: 'past'},
          {id: 'u7s5', label: 'was examining the patient', bucketId: 'cont'},
          {id: 'u7s6', label: 'were going out', bucketId: 'cont'},
          {id: 'u7s7', label: 'was climbing the tree', bucketId: 'cont'},
          {id: 'u7s8', label: 'were playing cricket', bucketId: 'cont'},
        ],
      },
    },
    {
      id: 'ws7-7',
      label: 'WS 7.7',
      emoji: '✉️',
      block: {
        type: 'info-cards',
        title: 'Worksheet 7.7 — Apostrophes & Letter to Lineman (p. 77)',
        cards: [
          {title: '1. Arent you coming today with me?', subtitle: 'Aren’t you coming today with me?', emoji: '1️⃣'},
          {title: '2. We didnt meet Ramas friends at park.', subtitle: 'We didn’t meet Rama’s friends at the park.', emoji: '2️⃣'},
          {title: '3. Jayaram is the best friend of Laxmans brother.', subtitle: 'Jayaram is the best friend of Laxman’s brother.', emoji: '3️⃣'},
          {title: '4. Its important to tell your mother when youll be at home.', subtitle: 'It’s important to tell your mother when you’ll be at home.', emoji: '4️⃣'},
          {
            title: 'II. Letter to the Electrical Lineman (completed)',
            subtitle:
              'I would like to inform you that there are tree branches near my house. The tree branches are touching the power line. This may lead to power cuts and danger during wind and rain. I kindly request you to remove the branches as early as possible.',
            emoji: '⚡',
          },
        ],
      },
    },
    {
      id: 'ws7-8',
      label: 'WS 7.8',
      emoji: '🫏',
      block: {
        type: 'reading',
        title: 'Worksheet 7.8 — The Salt Seller & the Donkey (p. 78)',
        passage: {
          title: 'Read the passage carefully and choose the correct answer.',
          lines: [
            'A salt seller carried salt bags on his donkey every day. On the way to the market, they had to cross a small stream. One day, the donkey fell into the water. The salt dissolved, and the bag became light. The donkey felt happy and planned a trick. It started falling into the stream every day.',
            'The seller understood the donkey’s trick. He loaded a bag of cotton the next day. When the donkey fell into the water again, the cotton became heavy. The donkey learned its lesson and never repeated the trick.',
          ],
          questions: [
            {id: 'w8-1', prompt: '1. What did the salt seller carry to the market every day?', options: ['Cotton bags', 'Rice bags', 'Salt bags', 'Sugar bags'], correctIndex: 2},
            {id: 'w8-2', prompt: '2. Why did the salt bag become light?', options: ['The donkey dropped it', 'The salt dissolved in water', 'The bag was empty', 'The seller removed some salt'], correctIndex: 1},
            {id: 'w8-3', prompt: '3. How did the seller teach the donkey a lesson?', options: ['Punished it', 'Sold it', 'Loaded a cotton bag', 'Stopped crossing the stream'], correctIndex: 2},
            {id: 'w8-4', prompt: '4. What happened when the cotton bag fell into the water?', options: ['It became lighter', 'It became heavier', 'It disappeared', 'Remained the same'], correctIndex: 1},
            {id: 'w8-5', prompt: '5. What lesson did the donkey learn?', options: ['Hardwork is easy', 'Cheating can cause trouble', 'Water is dangerous', 'Cotton is useful'], correctIndex: 1},
          ],
        },
      },
    },
    {
      id: 'ws7-9',
      label: 'WS 7.9',
      emoji: '🧠',
      block: {
        type: 'reading',
        title: 'Worksheet 7.9 — Summary Comprehension (p. 79)',
        passage: {
          title: 'Read the passage carefully and answer.',
          lines: [
            'Once there was a rich merchant who lived in a small village. One night, someone stole his precious diamonds. The merchant asked his servants about the theft, but all of them denied it. He then went to King Akbar for help. Akbar asked his wise minister Birbal to solve the problem.',
            'Birbal gave equal sticks to all the servants and said that the thief’s stick would grow longer by two inches. The next day, one servant brought a stick that was shorter by two inches. Birbal understood that the servant had cut the stick out of fear. Thus, the thief was caught, and the merchant got justice.',
          ],
          questions: [
            {id: 'w9-1', prompt: '1. Why was one servant’s stick shorter the next day?', options: ['It grew longer', 'He lost part of it', 'He cut it out of fear', 'Birbal cut it'], correctIndex: 2},
            {id: 'w9-2', prompt: '2. Which quality of Birbal helped to catch the thief?', options: ['Strength', 'Wisdom', 'Anger', 'Wealth'], correctIndex: 1},
          ],
        },
      },
    },
    {
      id: 'ws7-10',
      label: 'WS 7.10',
      emoji: '💡',
      block: {
        type: 'quiz',
        title: 'Worksheet 7.10 — Self Reflections (p. 80)',
        instruction: 'Choose the intelligent, witty, and wise response in each situation.',
        questions: [
          {id: 'w10-1', prompt: '1. If you face a problem, you should:', options: ['panic immediately', 'think calmly and find a solution'], correctIndex: 1},
          {id: 'w10-2', prompt: '2. If someone tries to trick you, you should:', options: ['think carefully before acting', 'believe blindly'], correctIndex: 0},
          {id: 'w10-3', prompt: '3. When you make a decision, you should:', options: ['act without thinking', 'consider the result first'], correctIndex: 1},
          {id: 'w10-4', prompt: '4. If two friends are fighting, you should:', options: ['encourage the fight', 'help them solve it peacefully'], correctIndex: 1},
          {id: 'w10-5', prompt: '5. If you do not understand something, you should:', options: ['ask questions politely', 'stay silent always'], correctIndex: 0},
          {id: 'w10-6', prompt: '6. Witty choice: Use ______.', options: ['clever ideas', 'force'], correctIndex: 0},
          {id: 'w10-7', prompt: '7. If your plan fails:', options: ['Give up', 'Try a new idea'], correctIndex: 1},
          {id: 'w10-8', prompt: '8. If you are successful:', options: ['Become proud', 'Stay humble and thankful'], correctIndex: 1},
        ],
      },
    },
  ],
};
