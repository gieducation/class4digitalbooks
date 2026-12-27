import type {UnitLesson} from '../../types/curriculum';

/**
 * Class 4 English — Blossoms – 4 Workbook
 * Unit 8: The Tree and the River — ALL 10 Worksheets (8.1–8.10) + Check Point 4 + Verbs Reference Charts (WB pp. 84–103)
 */
export const unit08: UnitLesson = {
  id: 'en-c4-u08',
  subject: 'english',
  number: 'Unit 8',
  title: 'The Tree and the River',
  subtitle: 'Protect nature · TB & WB Complete (pp. 84–103)',
  month: 'February',
  pages: 'WB 84–103',
  focusBadge: 'Adverbs · Linkers · Verbs Chart',
  lang: 'en-IN',
  steps: [
    {
      id: 'ws8-1',
      label: 'WS 8.1',
      emoji: '🌳',
      block: {
        type: 'quiz',
        title: 'Worksheet 8.1 — Comprehension & Synonyms (p. 84)',
        questions: [
          {id: 'u8-w1-1', prompt: '1. How did the tree and the river treat each other?', options: ['Lived in a forest', 'Shared happiness and helped each other', 'Were very old', 'Belonged to Green Club'], correctIndex: 1},
          {id: 'u8-w1-2', prompt: '2. What does “severe drought set in” mean?', options: ['Heavy rainfall started', 'No rain for a long time', 'River overflowed', 'Forest grew bigger'], correctIndex: 1},
          {id: 'u8-w1-3', prompt: '3. What quality is shown when they comforted each other?', options: ['Anger', 'Jealousy', 'Friendship and care', 'Fear'], correctIndex: 2},
          {id: 'u8-w1-4', prompt: '4. What problem did the tree face?', options: ['Too much water', 'People cut it down & no water for roots', 'No leaves', 'No wildlife'], correctIndex: 1},
          {id: 'u8-w1-s1', prompt: 'Synonym of “shining”:', options: ['bright', 'dirty'], correctIndex: 0},
          {id: 'u8-w1-s2', prompt: 'Synonym of “choking”:', options: ['blocking', 'cleaning'], correctIndex: 0},
          {id: 'u8-w1-s3', prompt: 'Synonym of “mercy”:', options: ['kindness', 'cruelty'], correctIndex: 0},
          {id: 'u8-w1-s4', prompt: 'Synonym of “comforted”:', options: ['consoled', 'hurt'], correctIndex: 0},
          {id: 'u8-w1-s5', prompt: 'Synonym of “sorrows”:', options: ['joy', 'sadness'], correctIndex: 1},
        ],
      },
    },
    {
      id: 'ws8-2-3',
      label: 'WS 8.2–8.3',
      emoji: '📝',
      block: {
        type: 'quiz',
        title: 'Worksheets 8.2 & 8.3 — T/F, Odd One & Spellings (pp. 85–86)',
        questions: [
          {id: 'w2-tf1', prompt: 'WS 8.2: The Green Club takes care of plants and trees.', options: ['True', 'False'], correctIndex: 0},
          {id: 'w2-tf2', prompt: 'WS 8.2: The tree and the river wrote a letter to the King.', options: ['True', 'False'], correctIndex: 1},
          {id: 'w2-tf3', prompt: 'WS 8.2: The tree and the river requested help to stay alive.', options: ['True', 'False'], correctIndex: 0},
          {id: 'w2-o1', prompt: 'Odd One: green club – market – green volunteers – tree', options: ['green club', 'market', 'green volunteers', 'tree'], correctIndex: 1},
          {id: 'w2-o2', prompt: 'Odd One: trees – plants – roots – chair', options: ['trees', 'plants', 'roots', 'chair'], correctIndex: 3},
          {id: 'w3-sp1', prompt: 'WS 8.3 Wrong spelling: clean, fresh, happpy, change', options: ['clean', 'fresh', 'happpy', 'change'], correctIndex: 2},
          {id: 'w3-sp2', prompt: 'WS 8.3 Wrong spelling: difference, thankful, leter, nature', options: ['difference', 'thankful', 'leter', 'nature'], correctIndex: 2},
          {id: 'w3-sp3', prompt: 'WS 8.3 Wrong spelling: months, beccame, steps, river', options: ['months', 'beccame', 'steps', 'river'], correctIndex: 1},
        ],
      },
    },
    {
      id: 'ws8-4-match',
      label: 'WS 8.4',
      emoji: '🔗',
      block: {
        type: 'match',
        title: 'Worksheet 8.4 — Collocations & Anagrams (p. 87)',
        instruction: 'Match each word partner in Column A with Column B (plus anagrams below!).',
        pairs: [
          {id: 'c1', left: 'heavy', right: 'rain'},
          {id: 'c2', left: 'strong', right: 'wind'},
          {id: 'c3', left: 'green', right: 'leaves'},
          {id: 'c4', left: 'lucky', right: 'number'},
          {id: 'c5', left: 'bright', right: 'sun'},
        ],
      },
    },
    {
      id: 'ws8-4-anagrams',
      label: 'Anagrams',
      emoji: '🔀',
      block: {
        type: 'word-builder',
        title: 'Worksheet 8.4 (III) — Anagrams (p. 87)',
        instruction: 'Rearrange the letters of each word to match the clue!',
        branches: [
          {prefix: 'genre', suffixes: ['→'], results: ['green']},
          {prefix: 'heart', suffixes: ['→'], results: ['earth']},
        ],
        unscramble: [
          {scrambled: 'heart (planet)', answer: 'earth'},
          {scrambled: 'flog (sport)', answer: 'golf'},
          {scrambled: 'super (keep money)', answer: 'purse'},
          {scrambled: 'flow (animal)', answer: 'wolf'},
          {scrambled: 'tea (verb)', answer: 'eat'},
          {scrambled: 'bleat (furniture)', answer: 'table'},
        ],
      },
    },
    {
      id: 'ws8-5',
      label: 'WS 8.5',
      emoji: '➡️',
      block: {
        type: 'quiz',
        title: 'Worksheet 8.5 — Adverbs & Linkers (p. 88)',
        questions: [
          {id: 'w5-1', prompt: '1. Water the plants ______ (gentle).', options: ['gently', 'gentlely'], correctIndex: 0},
          {id: 'w5-2', prompt: '2. Read books ______ (silent) in the library.', options: ['silently', 'silentness'], correctIndex: 0},
          {id: 'w5-3', prompt: '3. Listen to your teacher ______ (careful).', options: ['carefully', 'carefull'], correctIndex: 0},
          {id: 'w5-4', prompt: '4. The children are playing ______ the classroom.', options: ['outside', 'upstairs'], correctIndex: 0},
          {id: 'w5-5', prompt: '5. The bird is flying ______ the tree.', options: ['above', 'backward'], correctIndex: 0},
          {id: 'w5-6', prompt: '6. The soldiers marched ______.', options: ['forward', 'below'], correctIndex: 0},
          {id: 'w5-7', prompt: '7. Correct linker order for morning routine:', options: ['First → Next → Then → After that → Finally', 'Finally → First → Then → Next'], correctIndex: 0},
        ],
      },
    },
    {
      id: 'ws8-sort',
      label: 'Sort Adverbs',
      emoji: '🗂️',
      block: {
        type: 'sort',
        title: 'Sort: Adverbs of Manner (How?) vs Place (Where?)',
        instruction: 'Sort each adverb into the right column based on what it tells us.',
        buckets: [
          {id: 'manner', label: 'Manner (How?)', color: '#2466a8'},
          {id: 'place', label: 'Place (Where?)', color: '#1b7a45'},
        ],
        items: [
          {id: 'u8s1', label: 'gently', bucketId: 'manner'},
          {id: 'u8s2', label: 'silently', bucketId: 'manner'},
          {id: 'u8s3', label: 'carefully', bucketId: 'manner'},
          {id: 'u8s4', label: 'happily', bucketId: 'manner'},
          {id: 'u8s5', label: 'outside', bucketId: 'place'},
          {id: 'u8s6', label: 'upstairs', bucketId: 'place'},
          {id: 'u8s7', label: 'downstairs', bucketId: 'place'},
          {id: 'u8s8', label: 'inside', bucketId: 'place'},
          {id: 'u8s9', label: 'everywhere', bucketId: 'place'},
        ],
      },
    },
    {
      id: 'ws8-6',
      label: 'WS 8.6',
      emoji: '✉️',
      block: {
        type: 'info-cards',
        title: 'Worksheet 8.6 — Punctuation Table & Birthday Tree Letter (p. 89)',
        cards: [
          {title: 'I respect elders.', subtitle: 'Statement (information/facts) → ends with full stop ( . )', emoji: '●'},
          {title: 'How old are you?', subtitle: 'Question (asks information) → ends with question mark ( ? )', emoji: '❓'},
          {title: 'Shut the door.', subtitle: 'Command / Request → ends with full stop ( . )', emoji: '👉'},
          {title: 'Wow, beautiful!', subtitle: 'Strong feeling / emotion → ends with exclamation mark ( ! )', emoji: '❗'},
          {
            title: 'II. Sample Letter — Planting a Tree on Birthday',
            subtitle:
              'Dear Friend, I am very happy to tell you about my birthday celebration. I planted a sapling in my garden. My parents helped me to plant it and promised to take care of it daily. I felt proud. You should also plant a tree on your birthday. Yours lovingly, ______.',
            emoji: '🎂',
          },
        ],
      },
    },
    {
      id: 'ws8-7-8',
      label: 'WS 8.7–8.8',
      emoji: '♻️',
      block: {
        type: 'reading',
        title: 'Worksheet 8.7 — Ravi, Meena & the Clean Park (p. 90)',
        passage: {
          title: 'Read the story and choose the correct answer.',
          lines: [
            'Ravi and Meena were good friends. They loved playing in the park near their house. One day, they saw plastic covers and waste lying on the ground. The plants looked dry and sad.',
            'Ravi said, “We should keep our park clean.” Meena agreed. They picked up the waste and put it in the dustbin. They also planted two small saplings near the swing. Every day, they watered the plants after school hours.',
            'Soon, the park became green and beautiful. Birds and butterflies started coming again. Ravi and Meena felt proud. They understood that it is our duty to keep the nature clean and green.',
          ],
          questions: [
            {id: 'w7-1', prompt: '1. Why did Ravi and Meena feel sad in the park?', options: ['Swings broken', 'The park was dirty', 'It was raining', 'No children'], correctIndex: 1},
            {id: 'w7-2', prompt: '2. What did they do first to improve the park?', options: ['Planted big trees', 'Complained to police', 'Picked up the waste', 'Went home'], correctIndex: 2},
            {id: 'w7-3', prompt: '3. What quality did Ravi and Meena show?', options: ['Responsibility', 'Carelessness', 'Laziness', 'Anger'], correctIndex: 0},
            {id: 'w7-4', prompt: '4. Which action helps protect nature the most?', options: ['Cutting trees', 'Throwing plastic', 'Wasting water', 'Planting and watering trees'], correctIndex: 3},
          ],
        },
      },
    },
    {
      id: 'ws8-9-10',
      label: 'WS 8.9–8.10',
      emoji: '🧦',
      block: {
        type: 'info-cards',
        title: 'Worksheets 8.9 & 8.10 — Sock Song Adverbs & Self Reflections (pp. 92–93)',
        cards: [
          {
            title: 'WS 8.9: 9 Adverbs of Place from “Sock Song”',
            subtitle: '1. upstairs · 2. downstairs · 3. anywhere · 4. nowhere · 5. here · 6. there · 7. inside · 8. outside · 9. somewhere / around',
            emoji: '📍',
          },
          {
            title: 'WS 8.10: Responsible Nature Habits',
            subtitle: 'Pick up plastic wrappers · Plant a sapling on Environment Day · Water dry plants · Politely remind friends to close the tap · Save electricity & use cloth bags!',
            emoji: '🌍',
          },
        ],
      },
    },
    {
      id: 'cp4',
      label: 'Check Point 4',
      emoji: '🏆',
      block: {
        type: 'quiz',
        title: 'Check Point – 4: Lessons VII & VIII (pp. 97–99)',
        instruction: 'Review “Birbal Caught the Thief” and “The Tree and the River”!',
        questions: [
          {id: 'cp4-1', prompt: '1. Why did one servant’s stick become shorter by two inches?', options: ['Grew longer', 'Birbal cut it', 'He cut it out of fear'], correctIndex: 2},
          {id: 'cp4-2', prompt: '2. Anagram of “listen” (keeping quiet):', options: ['silent', 'enlist'], correctIndex: 0},
          {id: 'cp4-3', prompt: '3. Anagram of “flow” (a wild animal):', options: ['owlf', 'wolf'], correctIndex: 1},
          {id: 'cp4-4', prompt: '4. My mother ______ (cook) dinner when the power went out.', options: ['was cooking', 'were cooking'], correctIndex: 0},
          {id: 'cp4-5', prompt: '5. The cat is hiding ______ the sofa.', options: ['behind', 'backward'], correctIndex: 0},
          {id: 'cp4-6', prompt: '6. Punctuate: “We didnt meet Ramas friends at the park.”', options: ['We didn’t meet Rama’s friends at the park.', 'We did’nt meet Ramas’ friends.'], correctIndex: 0},
        ],
      },
    },
    {
      id: 'verbs-chart',
      label: 'Verbs Chart 1',
      emoji: '📊',
      block: {
        type: 'info-cards',
        title: 'Regular & Irregular Verbs Chart — V₁ → V₂ (WB p. 102)',
        subtitle: 'Quick-study table of regular (-ed) and irregular past tense verbs from the workbook.',
        image: '/images/textbook/english/wb/en_wb_verbs_chart_1.jpg',
        cards: [
          {
            title: 'Regular Verbs (add -ed)',
            subtitle:
              'ask → asked · arrive → arrived · call → called · play → played · clean → cleaned · visit → visited · copy → copied · mix → mixed · talk → talked · dance → danced · finish → finished · walk → walked · create → created',
            emoji: '✅',
          },
          {
            title: 'Irregular Verbs (change spelling)',
            subtitle:
              'be → was/were · do → did · say → said · begin → began · break → broke · find → found · eat → ate · make → made · know → knew · draw → drew · get → got · go → went · run → ran',
            emoji: '⚡',
          },
        ],
      },
    },
    {
      id: 'verbs-chart-2',
      label: 'Verbs Chart 2',
      emoji: '⭐',
      block: {
        type: 'info-cards',
        title: 'Regular & Irregular Verbs Chart — V₁ → V₂ → V₃ (WB p. 103)',
        subtitle: 'Learn, practice, and speak confidently with all three verb forms!',
        image: '/images/textbook/english/wb/en_wb_verbs_chart_2.jpg',
        cards: [
          {
            title: 'Regular Verbs (V₁ → V₂ → V₃)',
            subtitle:
              'play → played → played · walk → walked → walked · clean → cleaned → cleaned · talk → talked → talked · open → opened → opened · help → helped → helped · wash → washed → washed · cook → cooked → cooked · jump → jumped → jumped · start → started → started',
            emoji: '✅',
          },
          {
            title: 'Irregular Verbs (V₁ → V₂ → V₃)',
            subtitle:
              'go → went → gone · see → saw → seen · eat → ate → eaten · take → took → taken · make → made → made · give → gave → given · bring → brought → brought · come → came → come · run → ran → run · write → wrote → written',
            emoji: '⭐',
          },
        ],
      },
    },
  ],
};
