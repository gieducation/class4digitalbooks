import type {UnitLesson} from '../../types/curriculum';

/**
 * Class 4 English — Blossoms – 4 Workbook
 * Unit 5: The Magic Fish — Worksheets 5.1 to 5.9 (WB pp. 42–50; 5.10+ in Part 3)
 */
export const unit05: UnitLesson = {
  id: 'en-c4-u05',
  subject: 'english',
  number: 'Unit 5',
  title: 'The Magic Fish',
  subtitle: 'Greed brings grief · TB & WB Complete (pp. 42–54)',
  month: 'November',
  pages: 'WB 42–54',
  focusBadge: 'Past Tense · 10 Worksheets',
  lang: 'en-IN',
  steps: [
    {
      id: 'ws5-1',
      label: 'WS 5.1',
      emoji: '🐟',
      block: {
        type: 'quiz',
        title: 'Worksheet 5.1 — Reading & True/False (p. 42)',
        instruction: 'Based on: “Abhiram was a fisherman... ‘Go back home. Your wish is granted’, said the fish.”',
        questions: [
          {
            id: 'u5-w1-q1',
            prompt: '1. Where did Abhiram live?',
            options: ['In a big palace', 'In a village market', 'In a little hut near the sea', 'In a forest'],
            correctIndex: 2,
          },
          {
            id: 'u5-w1-q2',
            prompt: '2. What strange thing happened one day?',
            options: ['He caught many fish', 'He found gold in the sea', 'A golden fish spoke to him', 'His net broke'],
            correctIndex: 2,
          },
          {
            id: 'u5-w1-q3',
            prompt: '3. Why did Abhiram let the fish go?',
            options: ['He was afraid', 'He was kind', 'The fish was small', 'He was tired'],
            correctIndex: 1,
          },
          {
            id: 'u5-w1-q4',
            prompt: '4. What kind of person was Abhiram’s wife?',
            options: ['Kind and helpful', 'Greedy and unkind', 'Brave and honest', 'Quiet and shy'],
            correctIndex: 1,
          },
          {
            id: 'u5-w1-q5',
            prompt: '5. What does “popped up” mean in “The fish popped up its head”?',
            options: ['Went down slowly', 'Come up quickly', 'Swam away', 'Stayed under water'],
            correctIndex: 1,
          },
          {
            id: 'u5-w1-tf1',
            prompt: 'True / False: Abhiram kept the golden fish with him.',
            options: ['True', 'False'],
            correctIndex: 1,
          },
          {
            id: 'u5-w1-tf2',
            prompt: 'True / False: The wife asked for a big house with a huge garden.',
            options: ['True', 'False'],
            correctIndex: 0,
          },
          {
            id: 'u5-w1-tf3',
            prompt: 'True / False: The golden fish could speak.',
            options: ['True', 'False'],
            correctIndex: 0,
          },
        ],
      },
    },
    {
      id: 'ws5-2-match',
      label: 'WS 5.2',
      emoji: '🔗',
      block: {
        type: 'match',
        title: 'Worksheet 5.2 (II) — Match Words & Meanings (p. 43)',
        instruction: 'Match each word with its correct meaning.',
        pairs: [
          {id: 'm1', left: 'Palace', right: 'a very big, grand house'},
          {id: 'm2', left: 'Forced', right: 'made someone do something'},
          {id: 'm3', left: 'Enough', right: 'as much as needed'},
          {id: 'm4', left: 'Greedy', right: 'not happy with what you have'},
        ],
      },
    },
    {
      id: 'ws5-2-unscramble',
      label: 'WS 5.2 (III)',
      emoji: '🔤',
      block: {
        type: 'word-builder',
        title: 'Worksheet 5.2 (III) — Unscramble Words (p. 43)',
        instruction: 'Unscramble the letters to form words from “The Magic Fish”.',
        branches: [
          {prefix: 'sehou', suffixes: ['→'], results: ['house']},
          {prefix: 'acepal', suffixes: ['→'], results: ['palace']},
        ],
        unscramble: [
          {scrambled: 'sehou', answer: 'house'},
          {scrambled: 'fewi', answer: 'wife'},
          {scrambled: 'acepal', answer: 'palace'},
          {scrambled: 'eas', answer: 'sea'},
          {scrambled: 'emho', answer: 'home'},
          {scrambled: 'roneth', answer: 'throne'},
          {scrambled: 'ppyha', answer: 'happy'},
          {scrambled: 'owncr', answer: 'crown'},
          {scrambled: 'ldgo', answer: 'gold'},
          {scrambled: 'shwi', answer: 'wish'},
        ],
      },
    },
    {
      id: 'ws5-3',
      label: 'WS 5.3',
      emoji: '✍️',
      block: {
        type: 'quiz',
        title: 'Worksheet 5.3 — Fill Blanks & Wrong Spellings (p. 44)',
        instruction: 'Choose the right word or identify the wrongly spelt word in each row.',
        questions: [
          {id: 'w3-f1', prompt: '1. Abhiram’s wife wanted to be the ______ of the sea.', options: ['hut', 'ruler', 'storm', 'depths'], correctIndex: 1},
          {id: 'w3-f2', prompt: '2. There was a ______ in the sea when the fish came.', options: ['storm', 'greed', 'ruler', 'hut'], correctIndex: 0},
          {id: 'w3-f3', prompt: '3. The golden fish disappeared into the ______ of the sea.', options: ['hut', 'depths', 'storm', 'greed'], correctIndex: 1},
          {id: 'w3-s1', prompt: 'Wrong spelling: ruler, sea, angre, right', options: ['ruler', 'sea', 'angre', 'right'], correctIndex: 2},
          {id: 'w3-s2', prompt: 'Wrong spelling: strom, fish, serios, voice', options: ['strom (and serios)', 'fish', 'voice'], correctIndex: 0},
          {id: 'w3-s3', prompt: 'Wrong spelling: golden, answer, depths, disapeared', options: ['golden', 'answer', 'depths', 'disapeared'], correctIndex: 3},
          {id: 'w3-s4', prompt: 'Wrong spelling: greed, palase, little, home', options: ['greed', 'palase', 'little', 'home'], correctIndex: 1},
          {id: 'w3-s5', prompt: 'Wrong spelling: slave, proud, wish, desiers', options: ['slave', 'proud', 'wish', 'desiers'], correctIndex: 3},
        ],
      },
    },
    {
      id: 'ws5-4',
      label: 'WS 5.4',
      emoji: '🔢',
      block: {
        type: 'info-cards',
        title: 'Worksheet 5.4 — Event Order, Meanings & Word Building (p. 45)',
        cards: [
          {
            title: 'I. Correct Story Sequence (1 → 8)',
            subtitle:
              '1. Lived in a little hut → 2. Caught a big golden fish → 3. Let the fish go, went home empty-handed → 4. Wife forced him to ask for a big house → 5. Saw a big house in place of hut → 6. Wife wanted to be ruler of the sea → 7. Fish was angry at last wish → 8. Back to the little hut again!',
            emoji: '📜',
          },
          {
            title: 'II. Correct Meanings',
            subtitle: 'kind = caring · strange = unusual · throne = a royal seat · storm = violent weather with strong winds · huge = very big',
            emoji: '📖',
          },
          {
            title: 'III. New Words from Letters (e.g. fortunate → fur, art, ant, are)',
            subtitle: 'another: not, her, rat, ant · disappeared: read, pear, sip, pad · surprised: rise, side, red, sip · diamonds: mind, sand, man, nod · granted: get, ran, tea, ant',
            emoji: '✨',
          },
        ],
      },
    },
    {
      id: 'ws5-5',
      label: 'WS 5.5',
      emoji: '🎯',
      block: {
        type: 'quiz',
        title: 'Worksheet 5.5 — Antonyms, Odd One & ABC Order (p. 46)',
        questions: [
          {id: 'w5-a1', prompt: '1. Raju is cruel to animals. His sister is very ______.', options: ['greedy', 'kind'], correctIndex: 1},
          {id: 'w5-a2', prompt: '2. We have a small garden. Our school has a ______ garden.', options: ['uneven', 'huge'], correctIndex: 1},
          {id: 'w5-a3', prompt: '3. Mohan was last in the race. His friend came ______.', options: ['first', 'afraid'], correctIndex: 0},
          {id: 'w5-a4', prompt: '4. The pot looks ugly. The rose looks ______.', options: ['beautiful', 'colourful'], correctIndex: 0},
          {id: 'w5-o1', prompt: 'Odd One Out: hut, house, net, palace', options: ['hut', 'house', 'net', 'palace'], correctIndex: 2},
          {id: 'w5-o2', prompt: 'Odd One Out: water, wife, husband, son', options: ['water', 'wife', 'husband', 'son'], correctIndex: 0},
          {id: 'w5-o3', prompt: 'Odd One Out: gold, diamond, crown, chair', options: ['gold', 'diamond', 'crown', 'chair'], correctIndex: 3},
          {id: 'w5-o4', prompt: 'Odd One Out: ruler, school, king, queen', options: ['ruler', 'school', 'king', 'queen'], correctIndex: 1},
          {id: 'w5-o5', prompt: 'Odd One Out: storm, thunder, lightning, heat', options: ['storm', 'thunder', 'lightning', 'heat'], correctIndex: 3},
        ],
      },
    },
    {
      id: 'ws5-6',
      label: 'WS 5.6',
      emoji: '⚡',
      block: {
        type: 'sort',
        title: 'Worksheet 5.6 — Regular vs Irregular Past Verbs (p. 47)',
        instruction: 'Sort past tense verbs from Worksheet 5.6 into Regular (-ed) and Irregular.',
        buckets: [
          {id: 'regular', label: 'Regular (-ed)', color: '#1b7a45'},
          {id: 'irregular', label: 'Irregular', color: '#2466a8'},
        ],
        items: [
          {id: 'r1', label: 'painted', bucketId: 'regular'},
          {id: 'r2', label: 'played', bucketId: 'regular'},
          {id: 'r3', label: 'clapped', bucketId: 'regular'},
          {id: 'r4', label: 'watched', bucketId: 'regular'},
          {id: 'r5', label: 'visited', bucketId: 'regular'},
          {id: 'i1', label: 'came (come)', bucketId: 'irregular'},
          {id: 'i2', label: 'told (tell)', bucketId: 'irregular'},
          {id: 'i3', label: 'won (win)', bucketId: 'irregular'},
          {id: 'i4', label: 'bought (buy)', bucketId: 'irregular'},
          {id: 'i5', label: 'went (go)', bucketId: 'irregular'},
          {id: 'i6', label: 'caught (catch)', bucketId: 'irregular'},
          {id: 'i7', label: 'sat (sit)', bucketId: 'irregular'},
        ],
      },
    },
    {
      id: 'ws5-7',
      label: 'WS 5.7',
      emoji: '💬',
      block: {
        type: 'info-cards',
        title: 'Worksheet 5.7 — Inverted Commas & Dialogue (p. 48)',
        cards: [
          {title: '1. “Please open the window,” said the mother.', subtitle: 'Enclose exact spoken words inside “ ... ”.', emoji: '1️⃣'},
          {title: '2. “Why are you late?” asked the teacher.', subtitle: 'Keep the question mark inside the quotes.', emoji: '2️⃣'},
          {title: '3. The doctor said, “Take medicine on time.”', subtitle: 'Put a comma before the opening quote.', emoji: '3️⃣'},
          {title: '4. My friend shouted, “Help me please!”', subtitle: 'Keep the exclamation mark inside the quotes.', emoji: '4️⃣'},
          {title: '5. “What a tasty cake!” said Meena.', subtitle: 'Dialogue ends with quotation marks before “said Meena”.', emoji: '5️⃣'},
          {
            title: 'II. Sample Dialogue — Abhiram & Golden Fish',
            subtitle:
              'Abhiram: O fish, please come up from the depth of the sea. | Fish: Yes, why did you call me? | Abhiram: My wife asked me to seek a wish. | Fish: Let me know your wish. | Abhiram: My wife wants a big house with garden. | Fish: Okay, go back home. Your wish is granted.',
            emoji: '🐟',
          },
        ],
      },
    },
    {
      id: 'ws5-8',
      label: 'WS 5.8',
      emoji: '🪿',
      block: {
        type: 'reading',
        title: 'Worksheet 5.8 — The Goose & Golden Egg (p. 49)',
        passage: {
          title: 'Read the passage carefully and answer the questions.',
          lines: [
            'Once upon a time, there was a poor farmer. He had a goose. One day, the farmer went to feed the goose. To his surprise, he found the goose laying a golden egg. He felt very happy.',
            'Since then, the goose laid a golden egg every day, and soon, the farmer became very rich. The farmer was also very greedy and unkind. He thought there would be a number of golden eggs inside the goose.',
            'He wanted to have all the eggs at once, instead of only one egg every day. So, one day the cruel farmer killed the goose that had laid the golden eggs. He cut the poor goose open, but there was nothing inside her at all. His greediness resulted in grief.',
          ],
          questions: [
            {id: 'w8-q1', prompt: '1. What kind of person was the farmer?', options: ['Kind and helpful', 'Greedy and unkind', 'Honest and brave', 'Lazy and careless'], correctIndex: 1},
            {id: 'w8-q2', prompt: '2. Why was the goose important to the farmer?', options: ['It was his only pet', 'It laid one golden egg every day', 'It helped in farming', 'It protected his house'], correctIndex: 1},
            {id: 'w8-q3', prompt: '3. Why did the farmer become rich?', options: ['He sold his land', 'He worked very hard', 'He found treasure', 'The goose laid golden eggs daily'], correctIndex: 3},
            {id: 'w8-q4', prompt: '4. What would have happened if he had not been greedy?', options: ['Stayed rich for a long time', 'Lost the goose anyway', 'Become poor immediately', 'Nothing changed'], correctIndex: 0},
            {id: 'w8-q5', prompt: '5. Which proverb best matches the story?', options: ['Slow and steady wins.', 'A friend in need.', 'Greed brings grief.', 'Practice makes perfect.'], correctIndex: 2},
          ],
        },
      },
    },
    {
      id: 'ws5-9',
      label: 'WS 5.9',
      emoji: '📖',
      block: {
        type: 'reading',
        title: 'Worksheet 5.9 — Summary Comprehension (p. 50)',
        passage: {
          title: 'Read the summary of “The Magic Fish” and answer.',
          lines: [
            'Abhiram was a fisherman. He lived with his wife in a small hut near the sea. One day, he caught a golden fish. The fish spoke and asked him to let it go. Abhiram was kind, so he freed the fish.',
            'When he told his wife, she asked him to get a big house from the magic fish. The fish granted the wish. Later, she wanted a palace. Again, the fish granted the wish. But she was still not happy. Then she wanted to become the ruler of the sea.',
            'The fish became angry and disappeared. When Abhiram returned home, he found a little hut in place of the palace. They were back in their old little hut. Thus, his wife learned that greed brings grief.',
          ],
          questions: [
            {
              id: 'w9-q1',
              prompt: '1. Why did the golden fish disappear in the end?',
              options: [
                'It was tired of granting wishes.',
                'There was a big storm in the sea.',
                'Abhiram’s wife became greedy and wanted too much.',
                'The fish lost its magical power.',
              ],
              correctIndex: 2,
            },
            {
              id: 'w9-q2',
              prompt: '2. What message does the story mainly convey?',
              options: [
                'Magic can solve every problem.',
                'Fishermen are lucky people.',
                'Greed can lead to loss and unhappiness.',
                'Living in a palace is better than a hut.',
              ],
              correctIndex: 2,
            },
          ],
        },
      },
    },
    {
      id: 'ws5-10',
      label: 'WS 5.10',
      emoji: '💛',
      block: {
        type: 'quiz',
        title: 'Worksheet 5.10 — Self Reflections (p. 51)',
        instruction: 'Choose the kind, wise, and grateful choice in each situation.',
        questions: [
          {id: 'w10-q1', prompt: '1. When a fish asks for freedom, you would:', options: ['not let it go', 'let it go kindly'], correctIndex: 1},
          {id: 'w10-q2', prompt: '2. When someone asks you for help, you should:', options: ['ignore them', 'help if you can'], correctIndex: 1},
          {id: 'w10-q3', prompt: '3. If you already have a comfortable home, you should:', options: ['want a bigger one', 'be thankful'], correctIndex: 1},
          {id: 'w10-q4', prompt: '4. If your friend shares something with you, you should:', options: ['demand more', 'say “Thank you”'], correctIndex: 1},
          {id: 'w10-q5', prompt: '5. When you feel happy, you should:', options: ['share your happiness', 'show off'], correctIndex: 0},
          {id: 'w10-q6', prompt: '6. Wise Choice: Choose ______.', options: ['contentment', 'greed'], correctIndex: 0},
          {id: 'w10-q7', prompt: '7. If your friend gets a new bag:', options: ['Feel jealous', 'Feel happy for it'], correctIndex: 1},
          {id: 'w10-q8', prompt: '8. If you get extra chocolates:', options: ['Eat them all alone', 'Share with others'], correctIndex: 1},
          {id: 'w10-q9', prompt: '9. If you make a mistake:', options: ['Blame others', 'Accept it and improve'], correctIndex: 1},
          {id: 'w10-q10', prompt: '10. If you win a prize:', options: ['Boast', 'Stay humble'], correctIndex: 1},
        ],
      },
    },
  ],
};
