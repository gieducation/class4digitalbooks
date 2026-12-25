import type {UnitLesson} from '../../types/curriculum';

/**
 * Class 4 English — Blossoms – 4 Workbook
 * Unit 6: The Seed of Truth — ALL 10 Worksheets (6.1–6.10) + Check Point 3 (WB pp. 55–70)
 */
export const unit06: UnitLesson = {
  id: 'en-c4-u06',
  subject: 'english',
  number: 'Unit 6',
  title: 'The Seed of Truth',
  subtitle: 'Honesty is the best policy · TB & WB Complete (pp. 55–70)',
  month: 'December',
  pages: 'WB 55–70',
  focusBadge: 'Prefixes · Future Tense · 10 WS',
  lang: 'en-IN',
  steps: [
    {
      id: 'ws6-1',
      label: 'WS 6.1',
      emoji: '🌱',
      block: {
        type: 'quiz',
        title: 'Worksheet 6.1 — King Vidyadhara & Pingala (p. 55)',
        instruction: 'Read “Vidyadhara was... a great care of the seed.” and choose the right answer.',
        questions: [
          {id: 'u6-w1-q1', prompt: '1. Vidyadhara was the king of ______ kingdom.', options: ['Magadha', 'Gandhara', 'Kosala', 'Avanti'], correctIndex: 1},
          {id: 'u6-w1-q2', prompt: '2. Why was the king worried as he grew older?', options: ['He was ill.', 'He lost his kingdom.', 'He had no children to rule after him.', 'The people disliked him.'], correctIndex: 2},
          {id: 'u6-w1-q3', prompt: '3. The king gave all children seeds mainly to test their ______.', options: ['wealth', 'strength', 'honesty and care', 'intelligence'], correctIndex: 2},
          {id: 'u6-w1-q4', prompt: '4. Which value is clearly reflected in Pingala’s actions?', options: ['competition', 'honesty', 'anger', 'greed'], correctIndex: 1},
          {id: 'u6-w1-q5', prompt: '5. Which quality of the king is highlighted?', options: ['Powerful and brave', 'Rich and ambitious', 'Just and wise', 'Strict and cruel'], correctIndex: 2},
          {id: 'u6-w1-f1', prompt: 'Fill in: The king loved spending time ______.', options: ['hunting', 'gardening', 'travelling', 'painting'], correctIndex: 1},
          {id: 'u6-w1-f2', prompt: 'Fill in: Pingala was the son of a ______.', options: ['merchant', 'teacher', 'farmer', 'minister'], correctIndex: 2},
          {id: 'u6-w1-f3', prompt: 'Fill in: The king gave the children ______ months to grow the plant.', options: ['two', 'three', 'six', 'four'], correctIndex: 1},
        ],
      },
    },
    {
      id: 'ws6-2',
      label: 'WS 6.2',
      emoji: '🔗',
      block: {
        type: 'match',
        title: 'Worksheet 6.2 — Match the Facts (p. 56)',
        instruction: 'Match each story detail on the left with the right ending.',
        pairs: [
          {id: 'm1', left: 'Pingala’s father', right: 'advised him kindly.'},
          {id: 'm2', left: 'Pingala carried', right: 'an empty pot.'},
          {id: 'm3', left: 'The other children', right: 'laughed at Pingala.'},
          {id: 'm4', left: 'The courtyard looked', right: 'like a garden.'},
          {id: 'm5', left: 'The king was unhappy', right: 'because the children were dishonest.'},
        ],
      },
    },
    {
      id: 'ws6-2-tf',
      label: 'WS 6.2 (TF)',
      emoji: '✅',
      block: {
        type: 'quiz',
        title: 'Worksheet 6.2 (III) — True or False (p. 56)',
        questions: [
          {id: 'u6-tf1', prompt: '1. Pingala’s father felt angry with him because the seed did not grow.', options: ['True', 'False'], correctIndex: 1},
          {id: 'u6-tf2', prompt: '2. Pingala’s father advised him to take the empty pot to the palace.', options: ['True', 'False'], correctIndex: 0},
          {id: 'u6-tf3', prompt: '3. Pingala went to the palace without carrying any pot.', options: ['True', 'False'], correctIndex: 1},
          {id: 'u6-tf4', prompt: '4. The other children laughed at Pingala when they saw his empty pot.', options: ['True', 'False'], correctIndex: 0},
          {id: 'u6-tf5', prompt: '5. The king arrived after all the children had left the palace.', options: ['True', 'False'], correctIndex: 1},
        ],
      },
    },
    {
      id: 'ws6-3',
      label: 'WS 6.3',
      emoji: '📖',
      block: {
        type: 'quiz',
        title: 'Worksheet 6.3 — Synonyms & Wrong Spellings (p. 57)',
        questions: [
          {id: 'w3-syn1', prompt: 'Synonym of “end”: Pingala stood at the end of the line.', options: ['middle', 'last'], correctIndex: 1},
          {id: 'w3-syn2', prompt: 'Synonym of “stopped”: The king stopped when he reached Pingala.', options: ['paused', 'ran'], correctIndex: 0},
          {id: 'w3-syn3', prompt: 'Synonym of “enquired”: The king enquired about the empty pot.', options: ['asked', 'shouted'], correctIndex: 0},
          {id: 'w3-syn4', prompt: 'Synonym of “tried”: Pingala tried his best.', options: ['attempted', 'ignored'], correctIndex: 0},
          {id: 'w3-syn5', prompt: 'Synonym of “honest”: The king said Pingala was honest.', options: ['truthful', 'clever'], correctIndex: 0},
          {id: 'w3-sp1', prompt: 'Wrong spelling: Palace, Courtyard, Childern, Garden', options: ['Palace', 'Courtyard', 'Childern', 'Garden'], correctIndex: 2},
          {id: 'w3-sp2', prompt: 'Wrong spelling: Empty, Flower, Pot, Colur', options: ['Empty', 'Flower', 'Pot', 'Colur'], correctIndex: 3},
          {id: 'w3-sp3', prompt: 'Wrong spelling: King, Crown, Prince, Rular', options: ['King', 'Crown', 'Prince', 'Rular'], correctIndex: 3},
          {id: 'w3-sp4', prompt: 'Wrong spelling: Honest, Truthful, Truely, Kind', options: ['Honest', 'Truthful', 'Truely', 'Kind'], correctIndex: 2},
          {id: 'w3-sp5', prompt: 'Wrong spelling: Seed, Plant, Manure, Soill', options: ['Seed', 'Plant', 'Manure', 'Soill'], correctIndex: 3},
        ],
      },
    },
    {
      id: 'ws6-4',
      label: 'WS 6.4',
      emoji: '🧺',
      block: {
        type: 'sort',
        title: 'Worksheet 6.4 — Prefixes (un-, il-, im-, in-) (p. 58)',
        instruction: 'Sort each base word into the prefix bucket that forms its opposite.',
        buckets: [
          {id: 'un', label: 'un-', color: '#1b7a45'},
          {id: 'il', label: 'il-', color: '#2466a8'},
          {id: 'im', label: 'im-', color: '#b45309'},
          {id: 'in', label: 'in-', color: '#7c3aed'},
        ],
        items: [
          {id: 'p1', label: 'able (unable)', bucketId: 'un'},
          {id: 'p2', label: 'expected (unexpected)', bucketId: 'un'},
          {id: 'p3', label: 'legible (illegible)', bucketId: 'il'},
          {id: 'p4', label: 'legal (illegal)', bucketId: 'il'},
          {id: 'p5', label: 'polite (impolite)', bucketId: 'im'},
          {id: 'p6', label: 'possible (impossible)', bucketId: 'im'},
          {id: 'p7', label: 'correct (incorrect)', bucketId: 'in'},
          {id: 'p8', label: 'discipline (indiscipline)', bucketId: 'in'},
          {id: 'p9', label: 'visible (invisible)', bucketId: 'in'},
        ],
      },
    },
    {
      id: 'ws6-5',
      label: 'WS 6.5',
      emoji: '⏭️',
      block: {
        type: 'quiz',
        title: 'Worksheet 6.5 — Simple Future Tense (p. 59)',
        instruction: 'Choose the Simple Future Tense (will + V₁) form.',
        questions: [
          {id: 'w5-1', prompt: '1. I ______ (go) to school tomorrow.', options: ['went', 'will go', 'goes'], correctIndex: 1},
          {id: 'w5-2', prompt: '2. Hitesh ______ (play) cricket next Sunday.', options: ['played', 'will play', 'plays'], correctIndex: 1},
          {id: 'w5-3', prompt: '3. We ______ (visit) the park tomorrow evening.', options: ['visited', 'visits', 'will visit'], correctIndex: 2},
          {id: 'w5-4', prompt: '4. My father ______ (buy) fruits this evening.', options: ['will buy', 'bought', 'buys'], correctIndex: 0},
          {id: 'w5-5', prompt: '5. They ______ (watch) a movie next Sunday.', options: ['watched', 'will watch', 'watches'], correctIndex: 1},
          {id: 'w5-6', prompt: 'Negative of “Venu will teach a lesson.”', options: ['Venu will not teach a lesson.', 'Venu did not teach a lesson.'], correctIndex: 0},
        ],
      },
    },
    {
      id: 'ws6-6-poster',
      label: 'WS 6.6',
      emoji: '💧',
      block: {
        type: 'reading',
        title: 'Worksheet 6.6 (III) — Save Water Poster (p. 60)',
        passage: {
          title: 'Observe the poster carefully and mark True or False.',
          image: '/images/workbook/english/u06/wb_save_water_poster.jpg',
          lines: [
            'Punctuation practice (WS 6.6 I–II): Where are you going? · We bought apples, oranges, and bananas. · What a beautiful flower it is! · Revathi, Bharathi, Sravanthi are sisters. · Chennai, Mumbai, Kolkata, and Delhi are big cities in India.',
          ],
          questions: [
            {id: 'sw1', prompt: '1. The poster is about tips on saving water.', options: ['True', 'False'], correctIndex: 0},
            {id: 'sw2', prompt: '2. We should take bath/shower for a long time.', options: ['True', 'False'], correctIndex: 1},
            {id: 'sw3', prompt: '3. We should not wash clothes with the tap running.', options: ['True', 'False'], correctIndex: 0},
            {id: 'sw4', prompt: '4. We should brush our teeth with the running tap.', options: ['True', 'False'], correctIndex: 1},
            {id: 'sw5', prompt: '5. Everyone should do his/her part to save every drop of water.', options: ['True', 'False'], correctIndex: 0},
          ],
        },
      },
    },
    {
      id: 'ws6-7',
      label: 'WS 6.7',
      emoji: '👛',
      block: {
        type: 'reading',
        title: 'Worksheet 6.7 — Arjun & the Lost Purse (p. 61)',
        passage: {
          title: 'Read the story and choose the correct answer.',
          lines: [
            'Arjun was walking home from school. On the way, he found a small purse near a shop. He opened it and saw some money and an Identity card inside. For a moment, he thought about buying chocolates with the money. But he remembered that the money did not belong to him.',
            'Arjun went to the shopkeeper and showed him the purse. Soon, an old man came looking for it. The purse was his. He was very worried because it had his money and important cards.',
            'When the old man got his purse back, he thanked Arjun and blessed him. The shopkeeper praised Arjun for his honesty. Arjun understood that telling the truth and being honest always brings respect and joy.',
          ],
          questions: [
            {id: 'w7-1', prompt: '1. Where was Arjun going when he found the purse?', options: ['To the park', 'To school', 'Home from school', 'To market'], correctIndex: 2},
            {id: 'w7-2', prompt: '2. What was inside the purse?', options: ['Money and an identity card', 'Clothes', 'Food items', 'A letter'], correctIndex: 0},
            {id: 'w7-3', prompt: '3. Why did Arjun not keep the money?', options: ['He was afraid', 'He did not like money', 'It did not belong to him', 'The shopkeeper stopped him'], correctIndex: 2},
            {id: 'w7-4', prompt: '4. What did the shopkeeper do after Arjun returned the purse?', options: ['Scolded him', 'Praised him', 'Ignored him', 'Gave him money'], correctIndex: 1},
            {id: 'w7-5', prompt: '5. What lesson did Arjun learn?', options: ['Money is important', 'Shops are busy', 'Honesty brings respect and joy', 'Chocolates are tasty'], correctIndex: 2},
          ],
        },
      },
    },
    {
      id: 'ws6-8-9',
      label: 'WS 6.8–6.9',
      emoji: '🎵',
      block: {
        type: 'quiz',
        title: 'Worksheets 6.8 & 6.9 — Story & “Tell the Truth” Poem (pp. 62–63)',
        questions: [
          {id: 'w8-1', prompt: 'WS 6.8: Why did King Vidyadhara give seeds to the children?', options: ['To make a big garden', 'To test their honesty', 'To celebrate a festival', 'To give them gifts'], correctIndex: 1},
          {id: 'w8-2', prompt: 'WS 6.8: Why did the king choose Pingala as the crown prince?', options: ['He grew the biggest plant', 'He was rich', 'He was honest and truthful', 'He came early'], correctIndex: 2},
          {id: 'w9-1', prompt: 'WS 6.9: What does the poem ask us to always tell?', options: ['Stories', 'Jokes', 'The truth', 'Secrets'], correctIndex: 2},
          {id: 'w9-2', prompt: 'WS 6.9: Lies sparkle for ______.', options: ['a long time', 'a short time', 'one year', 'forever'], correctIndex: 1},
          {id: 'w9-3', prompt: 'WS 6.9: What will truth do?', options: ['Make you cry', 'Make you angry', 'Make you smile', 'Make you tired'], correctIndex: 2},
          {id: 'w9-4', prompt: 'WS 6.9: Your heart will shine with ______ light.', options: ['silver', 'golden', 'moon', 'sun'], correctIndex: 1},
        ],
      },
    },
    {
      id: 'ws6-10',
      label: 'WS 6.10',
      emoji: '🌟',
      block: {
        type: 'quiz',
        title: 'Worksheet 6.10 — Self Reflections (p. 64)',
        questions: [
          {id: 'w10-1', prompt: '1. If you break a glass at home, you should:', options: ['hide it', 'blame someone', 'say sorry and tell the truth'], correctIndex: 2},
          {id: 'w10-2', prompt: '2. If you lose your friend’s pencil, you should:', options: ['keep quiet', 'tell your friend the truth', 'blame someone else'], correctIndex: 1},
          {id: 'w10-3', prompt: '3. If you find money on the road, you should:', options: ['keep it', 'return it to the owner', 'spend it quickly'], correctIndex: 1},
          {id: 'w10-4', prompt: '4. If you do not complete homework, you should:', options: ['make an excuse', 'tell the teacher the truth', 'copy from a friend'], correctIndex: 1},
          {id: 'w10-5', prompt: '5. If you reach school late, you should:', options: ['lie about the reason', 'tell the real reason', 'blame the bus driver'], correctIndex: 1},
        ],
      },
    },
    {
      id: 'cp3',
      label: 'Check Point 3',
      emoji: '🏆',
      block: {
        type: 'quiz',
        title: 'Check Point – 3: Lessons V & VI (pp. 68–70)',
        instruction: 'Review “The Magic Fish” and “The Seed of Truth”!',
        questions: [
          {id: 'cp3-1', prompt: 'Why did other children bring beautiful plants while Pingala’s pot was empty?', options: ['They knew how to grow roasted seeds', 'They secretly used different seeds or bought plants', 'The king gave Pingala a bad seed on purpose'], correctIndex: 1},
          {id: 'cp3-2', prompt: 'Unscramble: ESUOH · NWORC · MPEYT', options: ['HOUSE · CROWN · EMPTY', 'MOUSE · CLOWN · ENTRY'], correctIndex: 0},
          {id: 'cp3-3', prompt: 'Crossing the road when the traffic light is red is ______legal.', options: ['il-', 'un-', 'in-', 'im-'], correctIndex: 0},
          {id: 'cp3-4', prompt: 'The fan is ______active when there is a power cut.', options: ['un-', 'il-', 'in-', 'im-'], correctIndex: 2},
          {id: 'cp3-5', prompt: 'Nothing is ______possible if you work hard and tell the truth.', options: ['in-', 'im-', 'un-', 'il-'], correctIndex: 1},
          {id: 'cp3-6', prompt: 'Punctuation: “Please open the window, said Mother.”', options: ['“Please open the window,” said Mother.', 'Please open “the window” said Mother.'], correctIndex: 0},
        ],
      },
    },
  ],
};
