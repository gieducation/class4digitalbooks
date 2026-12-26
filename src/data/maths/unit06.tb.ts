import type {TextbookLesson} from '../../types/textbook';

/**
 * Class 4 Maths Magic (Semester 2) — Unit 6: Fractions / భిన్నాలు
 * Source: 4 TB Maths + EVS Parts 2 & 3 (Printed pp. 30–73) — COMPLETE
 */
export const maC4U06Tb: TextbookLesson = {
  id: 'ma-c4-u06',
  subject: 'maths',
  number: 'Unit 6',
  title: 'Fractions (భిన్నాలు)',
  subtitle: 'Unit, like & equivalent fractions, +/- & puzzles (QR: I4M1F3 · TE: R2Y6A4)',
  pages: 'Pages 30–73',
  focusBadge: 'CG-1 · Complete',
  lang: 'en-IN',
  partStatus: 'complete',
  steps: [
    {
      id: 'intro',
      label: '6.0 Intro',
      emoji: '🎨',
      card: {
        type: 'tb-check',
        title: '6.0 Introduction — Painting Competition (Pages 30–31)',
        subtitle:
          'Write fractions for shaded/unshaded parts, shade shapes, compare unit & like fractions, add/subtract like fractions & find equivalent fractions. (CG-1)',
        items: [
          {
            kind: 'reveal-answer',
            id: 'ma-u06-intro-1',
            number: 1,
            prompt: 'Look at Kishore, Naseema, Balu, Gopika, Aditya & Mary. Who coloured HALF (½)?',
            answer: 'Yes (½): Kishore (circle), Balu (rectangle), Mary (8 of 16 squares).  Not half: Naseema (whole triangle), Gopika (whole pot), Aditya (only bottom band of bucket).',
          },
          {
            kind: 'reveal-answer',
            id: 'ma-u06-intro-2',
            number: 2,
            prompt: 'Answers to (a)–(f): Kishore ½? · Aditya complete? · Balu ½? · Gopika whole? · Mary ½? · Naseema ½?',
            answer: '(a) Yes   (b) No   (c) Yes   (d) Yes   (e) Yes   (f) No',
          },
        ],
      },
    },
    {
      id: 'intro-pic',
      label: 'Painting Scene',
      emoji: '🖼️',
      card: {
        type: 'rhyme',
        title: 'Painting Competition — Whole vs Half (Page 30)',
        focusLetters: ['Whole (1)', 'Half (½)', 'Equal parts'],
        outcomes: [
          'Kishore, Balu and Mary coloured exactly half of their pictures.',
          'Gopika and Naseema coloured the whole picture; Aditya coloured only a small strip.',
        ],
        lines: [
          'When a shape is divided into two EQUAL parts, each part is called ONE HALF (½).',
          'Telugu: ఒక వస్తువును రెండు సమాన భాగాలు చేసినప్పుడు, ప్రతి భాగాన్ని సగం (½) అంటారు.',
        ],
        image: '/images/textbook/maths/u06/u06_painting_comp.jpg',
        imageCaption: 'Children in the painting competition (Page 30)',
      },
    },
    {
      id: 'sec-6-1',
      label: '6.1 Half & Quarter',
      emoji: '🍎',
      card: {
        type: 'rhyme',
        title: '6.1 Half (½) and Quarter (¼) (Pages 32–35)',
        focusLetters: ['W = Whole', 'H = Half (½)', 'Q = Quarter (¼)'],
        outcomes: [
          'Apples box (p.32): 4 apples · 2 apples · 1 apple · Half apple (½) · Quarter apple (¼)',
          'Fruits (p.32): Mango (W), Coconut (H), Banana (W), Orange (H), Watermelon (W), Tomato (H)',
          'Matching the other half (p.32): Sunflower, Butterfly, Potato — pick the mirror-image half!',
        ],
        lines: [
          'Dividing a whole into 2 equal parts gives Half (½ · సగం).',
          'Dividing a whole into 4 equal parts gives Quarter (¼ · పావు).',
          'Two halves make 1 whole (½ + ½ = 1); four quarters make 1 whole (¼ + ¼ + ¼ + ¼ = 1).',
        ],
        image: '/images/textbook/maths/u06/u06_fruits_whq.jpg',
        imageCaption: 'Label Whole (W), Half (H) or Quarter (Q) (Page 32)',
      },
    },
    {
      id: 'sec-6-2',
      label: '6.2 Write Fraction',
      emoji: '☂️',
      card: {
        type: 'rhyme',
        title: '6.2 Part of a Whole & Part of a Group (Pages 36–41)',
        focusLetters: ['Numerator (లవము)', 'Denominator (హారము)'],
        outcomes: [
          'Fraction = (Number of coloured parts) ÷ (Total number of equal parts)',
          'Umbrellas (p.38): 3 coloured out of 4 = 3/4  |  Bats: 2 coloured out of 5 = 2/5',
          'Do these (p.38): Hats = 7/8  ·  Balloons = 3/5  ·  Leaves = 5/7',
          'Collection table (p.40): Balls 3/4 · Pencils 3/5 · Ducks 2/4 · Leaves 5/7 · Balloons 3/5 · Sunflowers 3/4 · Butterfly 1/1',
        ],
        lines: [
          'The top number is the NUMERATOR (parts taken/shaded — లవము).',
          'The bottom number is the DENOMINATOR (total equal parts — హారము).',
          'Check p.40: In 3/11 → total parts = 11, parts taken = 3.  In 3/8 → total = 8, taken = 3.',
        ],
        image: '/images/textbook/maths/u06/u06_umbrellas.jpg',
        imageCaption: '3 out of 4 umbrellas are coloured = 3/4 (Page 38)',
      },
    },
    {
      id: 'sec-6-3',
      label: '6.3 Read & Equal Parts',
      emoji: '💬',
      card: {
        type: 'rhyme',
        title: '6.3 Reading a Fraction & Equal Parts Check (Pages 42–43)',
        focusLetters: ['2/3 = “2 by 3”', '“2 over 3”', '“2 out of 3”'],
        outcomes: [
          '1/2 (Half), 3/4 (Three fourths), 6/7 (Six sevenths), 2/7 (Two sevenths), 2/3 (Two thirds), 4/11 (Four elevenths), 5/17 (Five seventeenths).',
          'Think & Discuss Q1: Rahul wrote 3/5 for the square — WRONG! There are 8 equal triangles, so it is 3/8.',
          '(a) Pink strip has 4 EQUAL rectangles → YES, 2/4!   (b) Slanted strip parts are NOT equal → NO, cannot be written as 2/4!',
        ],
        lines: [
          'A fraction is only valid when ALL parts of the whole are EXACTLY EQUAL in size!',
        ],
        image: '/images/textbook/maths/u06/u06_think_discuss.jpg',
        imageCaption: 'Equal parts vs unequal parts — Think & Discuss (Page 42)',
      },
    },
    {
      id: 'sec-6-4',
      label: '6.4 Unit Fractions',
      emoji: '🧁',
      card: {
        type: 'rhyme',
        title: '6.4 Unit Fractions — Numerator = 1 (Pages 44–45)',
        focusLetters: ['1/4', '1/3', '1/7', '1/8', '1/5'],
        outcomes: [
          'Fractions with numerator 1 are called UNIT FRACTIONS (లవము 1 గా గల భిన్నాలను ఏకాంక భిన్నాలు అంటారు).',
          'Examples: Horses 1/4 · Elephants 1/3 · Rabbits 1/7 · Cupcakes 1/8 · Lollipops 1/5 · Square 1/4 · Circle 1/3',
        ],
        lines: [
          'Every unit fraction stands for exactly ONE equal part of a whole or collection.',
          'Do these (p.46): With denominators 2, 6, 9, 3 → 1/2, 1/6, 1/9, 1/3.',
        ],
        image: '/images/textbook/maths/u06/u06_unit_fractions.jpg',
        imageCaption: 'Unit fractions chart (Page 44)',
      },
    },
    {
      id: 'sec-6-5a',
      label: '6.5 Cake ½ vs ⅓',
      emoji: '🎂',
      card: {
        type: 'rhyme',
        title: '6.5 Comparing Unit Fractions — Sharing with 2 & 3 (Pages 46–47)',
        focusLetters: ['½ + ½ = 1', '⅓ + ⅓ + ⅓ = 1', '½ > ⅓'],
        outcomes: [
          'Between 2 kids (Padmaja & Guna): each gets 1/2 of the cake.',
          'When Parthu knocks (3 kids total): each gets 1/3 of the cake — smaller than 1/2!',
        ],
        lines: [
          'The same whole cake cut into MORE equal pieces gives SMALLER slices.',
        ],
        image: '/images/textbook/maths/u06/u06_cake_half_third.jpg',
        imageCaption: 'Padmaja sharing cake into 2 halves and 3 thirds (Page 46)',
      },
    },
    {
      id: 'sec-6-5b',
      label: '6.5 Cake ¼ vs ⅕',
      emoji: '🍰',
      card: {
        type: 'rhyme',
        title: '6.5 Sharing with 4 & 5 — Let Us Discuss (Page 48)',
        focusLetters: ['½ > ⅓ > ¼ > ⅕', 'Smaller denominator = Larger fraction'],
        outcomes: [
          '1. As each friend arrives, Padmaja’s slice gets smaller and smaller.',
          '2. She gets MORE cake when shared among 9 people (1/9 > 1/11).',
          '3. 6 pieces of 1/6 make a complete cake.',
          '4. Padmaja + Myra + Guna = 1/5 + 1/5 + 1/5 = 3/5 of the cake!',
        ],
        lines: [
          'With 4 kids (Janu joins) each gets 1/4; with 5 kids (Myra joins) each gets 1/5!',
        ],
        image: '/images/textbook/maths/u06/u06_cake_fourth_fifth.jpg',
        imageCaption: 'Padmaja sharing cake into 4 fourths and 5 fifths (Pages 48–49)',
      },
    },
    {
      id: 'sec-6-5-order',
      label: 'Order Unit Frac',
      emoji: '📶',
      card: {
        type: 'tb-check',
        title: 'Ordering Unit Fractions — Do These & Try These (Pages 50–51)',
        subtitle:
          'When numerators are equal, the SMALLER denominator is the GREATER fraction: ½ > ⅓ > ¼ > ⅕ > ⅙',
        items: [
          {
            kind: 'reveal-answer',
            id: 'ma-u06-uf-1',
            number: 1,
            prompt: 'Smaller of 1/3 or 1/5?   |   Greater of 1/12 or 1/10?',
            answer: 'Smaller: 1/5 (since 5 > 3).   |   Greater: 1/10 (since 10 < 12).',
          },
          {
            kind: 'reveal-answer',
            id: 'ma-u06-uf-2',
            number: 2,
            prompt: 'Smallest of 1/7, 1/3, 1/9, 1/2, 1/6?   |   Greatest of 1/2, 1/8, 1/15, 1/6, 1/10, 1/13?',
            answer: 'Smallest: 1/9.   |   Greatest: 1/2.',
          },
          {
            kind: 'reveal-answer',
            id: 'ma-u06-uf-3',
            number: 3,
            prompt: 'Try these: Arrange 1/9, 1/2, 1/6, 1/8, 1/4, 1/15, 1/3 in ascending & descending order',
            answer: 'Ascending: 1/15 < 1/9 < 1/8 < 1/6 < 1/4 < 1/3 < 1/2.   Descending: reverse order.',
          },
        ],
      },
    },
    {
      id: 'sec-6-6-7',
      label: '6.6–6.7 Like Frac',
      emoji: '🍬',
      card: {
        type: 'rhyme',
        title: '6.6 Like Fractions & 6.7 Comparison — Padmaja’s Laddus (Pages 52–57)',
        focusLetters: ['Same Denominator', '4/9 > 2/9 > 1/9', '1/4 < 2/4 < 3/4'],
        outcomes: [
          'Fractions with the SAME denominators are called LIKE FRACTIONS (సజాతి భిన్నాలు).',
          'Examples: Marks out of 10 (3/10, 8/10, 7/10, 9/10, 4/10, 6/10) · Days of week (/7) · Months (/12).',
          'Padmaja’s 9 laddus: Guna 1/9, Parthu 2/9, Venkat 4/9 → Venkat got the most (4 > 2 > 1)!',
        ],
        lines: [
          'To compare like fractions, simply compare their NUMERATORS (లవాలను పోల్చండి).',
        ],
        image: '/images/textbook/maths/u06/u06_laddus_compare.jpg',
        imageCaption: 'Comparing 1/9, 2/9 and 4/9 using Padmaja’s 9 laddus (Page 56)',
      },
    },
    {
      id: 'sec-6-7-laddus-scene',
      label: 'Laddus Story',
      emoji: '🍮',
      card: {
        type: 'rhyme',
        title: 'Padmaja’s 9 Laddus — Who Got the Biggest Share? (Page 55)',
        focusLetters: ['1/9 < 2/9 < 4/9', '4 + 2 + 1 = 7/9'],
        outcomes: [
          'Total laddus on the plate: 9 (so each laddu is 1/9 of the box).',
          'Guna got 1 laddu (1/9), Parthu got 2 laddus (2/9), Venkat got 4 laddus (4/9).',
          'Together they received 7/9; remaining on the plate = 9/9 − 7/9 = 2/9 (2 laddus)!',
        ],
        lines: [
          'Visual check: When the denominator stays 9, the larger numerator gives the greater share.',
        ],
        image: '/images/textbook/maths/u06/u06_laddus_scene.jpg',
        imageCaption: 'Padmaja sharing laddus with Guna, Parthu & Venkat (Page 55)',
      },
    },
    {
      id: 'ex-1',
      label: 'Exercise-1',
      emoji: '✏️',
      card: {
        type: 'tb-check',
        title: 'Like Fractions & EXERCISE–1 (Pages 54–59)',
        subtitle: 'Check Do these (p.54, p.58) and all Exercise-1 answers',
        items: [
          {
            kind: 'reveal-answer',
            id: 'ma-u06-dt54',
            number: 1,
            prompt: 'p.54: Like fractions in 2/6, 3/8, 1/5, 4/6, 2/7, 5/6, 3/6?  |  Not like in 2/5, 4/7, 3/5, 6/9, 1/5, 4/5, 5/8?',
            answer: 'Like (/6): 2/6, 4/6, 5/6, 3/6.   |   Not like (/5): 4/7, 6/9, 5/8.',
          },
          {
            kind: 'reveal-answer',
            id: 'ma-u06-ex1-1',
            number: 2,
            prompt: 'Q1 Symbols (> or <): 2/8 □ 4/8   and   23/25 □ 21/25',
            answer: '2/8 < 4/8   |   23/25 > 21/25',
          },
          {
            kind: 'reveal-answer',
            id: 'ma-u06-ex1-23',
            number: 3,
            prompt: 'Q2 Smallest: (a) /8 set  (b) 1/8, 1/12, 1/6, 1/4, 1/9  |  Q3 Greatest: (a) /5 set  (b) unit set',
            answer: 'Smallest: (a) 1/8, (b) 1/12.   |   Greatest: (a) 5/5, (b) 1/2.',
          },
          {
            kind: 'reveal-answer',
            id: 'ma-u06-ex1-45',
            number: 4,
            prompt: 'Q4 Ascending & Q5 Descending (p.58)',
            answer: 'Q4a: 1/9 < 2/9 < 4/9 < 5/9 < 7/9  |  Q4b: 1/13 < 1/12 < 1/9 < 1/8 < 1/4  |  Q5a: 21/27 > 15/27 > 14/27 > 4/27 > 2/27  |  Q5b: 1/2 > 1/3 > 1/6 > 1/7 > 1/14',
          },
        ],
      },
    },
    {
      id: 'sec-6-8',
      label: '6.8 + & − Like',
      emoji: '🎂',
      card: {
        type: 'rhyme',
        title: '6.8 Addition & Subtraction of Like Fractions (Pages 60–63)',
        focusLetters: ['2/10 + 5/10 = 7/10', '10/10 − 2/10 = 8/10'],
        outcomes: [
          'Birthday cake cut into 10 pieces: Guna (2/10) + Parthu (5/10) = 7/10; Padmaja kept 3/10.',
          'Together: 2/10 + 5/10 + 3/10 = 10/10 = 1 whole cake!',
          'Do these (+): 1/7+2/7=3/7 · 2/5+2/5=4/5 · 3/4+1/4=4/4=1',
          'Do these (−): 7/12−5/12=2/12 · 9/10−3/10=6/10 · 18/20−11/20=7/20',
        ],
        lines: [
          'When adding or subtracting LIKE fractions, add or subtract ONLY the numerators and keep the denominator the same!',
        ],
        image: '/images/textbook/maths/u06/u06_bday_cake.jpg',
        imageCaption: 'Padmaja’s birthday cake cut into 10 equal slices (Page 60)',
      },
    },
    {
      id: 'ex-2-3',
      label: 'Ex-2 & Ex-3',
      emoji: '📝',
      card: {
        type: 'tb-check',
        title: 'EXERCISE–2 & EXERCISE–3 — Daily Life Fractions (Pages 62–67)',
        subtitle: 'Sums, differences & word problems from pp. 62–66',
        items: [
          {
            kind: 'reveal-answer',
            id: 'ma-u06-ex2-1',
            number: 1,
            prompt: 'Ex-2 Q1: Fill identical fractions to make 1: (c) 4 circles   (d) 5 circles',
            answer: '(c) 1/4 + 1/4 + 1/4 + 1/4 = 1   |   (d) 1/5 + 1/5 + 1/5 + 1/5 + 1/5 = 1',
          },
          {
            kind: 'reveal-answer',
            id: 'ma-u06-ex2-345',
            number: 2,
            prompt: 'Ex-2 Q3–Q5: 2/7+1/7 · 5/11+4/11 · 2/13+1/13+5/13 · 1/3+5/3 · 7/12−5/12 · 5/9−1/9 · 8/19−7/19',
            answer: 'Q3: 3/7, 9/11, 8/13  |  Q4: 6/3 (= 2)  |  Q5: 2/12, 4/9, 1/19',
          },
          {
            kind: 'reveal-answer',
            id: 'ma-u06-ex3-12',
            number: 3,
            prompt: 'Ex-3 Q1 (Arya fruit punch: 4/7 L + 2/7 L) · Q2 (Ribbon: 5/9 − 2/9)',
            answer: 'Q1: 6/7 litres of fruit punch.   |   Q2: 3/9 units of ribbon remaining.',
          },
          {
            kind: 'reveal-answer',
            id: 'ma-u06-ex3-34',
            number: 4,
            prompt: 'Ex-3 Q3 (Raman 9/10 − Jagan 6/10 pizza) · Q4 (Prasad petrol: 2/3 − 1/3)',
            answer: 'Q3: 3/10 more pizza.   |   Q4: 1/3 litre of petrol used.',
          },
        ],
      },
    },
    {
      id: 'sec-6-10',
      label: '6.10 Equivalence',
      emoji: '📄',
      card: {
        type: 'rhyme',
        title: '6.10 Equivalent Fractions — Harika & Latha (Pages 66–67)',
        focusLetters: ['1/2 = 2/4', 'Same Size!'],
        outcomes: [
          'Latha thought “two quarters” sounded bigger than “one half”, so she chose two quarters.',
          'Harika knew they are EQUAL: ½ of a drawing sheet = ²⁄₄ of the same sheet!',
        ],
        lines: [
          'Different-looking fractions that cover the SAME amount of a whole are called EQUIVALENT FRACTIONS (సమాన భిన్నాలు).',
        ],
        image: '/images/textbook/maths/u06/u06_equiv_harika.jpg',
        imageCaption: 'One half equals two quarters! (Page 66)',
      },
    },
    {
      id: 'paper-fold',
      label: 'Paper Folding',
      emoji: '🗂️',
      card: {
        type: 'rhyme',
        title: 'Let Us Do — Paper Folding Equivalent Fractions (Pages 68–69)',
        focusLetters: ['1/3 = 2/6 = 4/12 = 8/24', '1/2 = 2/4 = 4/8 = 8/16'],
        outcomes: [
          'Starting from 1/3 and folding in half each time: 1/3 = 2/6 = 4/12 = 8/24 = 16/48',
          'Starting from 1/2 and folding in half each time: 1/2 = 2/4 = 4/8 = 8/16 = 16/32',
        ],
        lines: [
          'Each time you fold the strip in half, both the numerator and denominator DOUBLE — the coloured part stays the exact same size!',
        ],
        image: '/images/textbook/maths/u06/u06_paper_fold.jpg',
        imageCaption: 'Folding 1/3 into 2/6, 4/12 and more (Page 68)',
      },
    },
    {
      id: 'fun-triangles',
      label: 'Magic Triangles',
      emoji: '🔺',
      card: {
        type: 'rhyme',
        title: 'Fun Activity — Magic Fraction Triangles (Pages 70–71)',
        focusLetters: ['Side sum = 9/10', 'Side sum = 15/15 (1)'],
        outcomes: [
          'Triangle (b) /10: Right side 3/10 + 5/10 + 1/10 = 9/10 → Left blank = 4/10, Bottom blank = 6/10!',
          'Triangle (a) /15: Aim for side sum 15/15 (= 1): Left blank = 4/15, Right blank = 11/15, Bottom blanks sum to 13/15 (e.g. 3/15, 4/15, 6/15).',
        ],
        lines: [
          'Every side of the triangle adds up to the SAME fraction!',
        ],
        image: '/images/textbook/maths/u06/u06_magic_triangles.jpg',
        imageCaption: 'Magic fraction triangles puzzle (Page 70)',
      },
    },
    {
      id: 'improve-learning',
      label: 'Improve Learning',
      emoji: '🏆',
      card: {
        type: 'tb-check',
        title: 'Improve Your Learning — Unit 6 Review (Pages 72–73)',
        subtitle: 'Check all 6 review questions (అభ్యసనాన్ని మెరుగుపరచుకోండి)',
        items: [
          {
            kind: 'mcq',
            id: 'ma-u06-il-2',
            number: 1,
            prompt: 'Q2: Which of these fractions is closest to “1”?',
            options: [{label: '1/6'}, {label: '2/6'}, {label: '3/6'}, {label: '5/6'}],
            correctIndex: 3,
          },
          {
            kind: 'reveal-answer',
            id: 'ma-u06-il-134',
            number: 2,
            prompt: 'Q1 (8-part octagon, 1 shaded — how many more for half?) · Q3 (2/10+5/10+3/10) · Q4 (fraction of circles)',
            answer: 'Q1: 3 more triangles (4/8 = 1/2).   |   Q3: 10/10 = 1.   |   Q4: 2 circles out of 8 shapes = 2/8 (= 1/4).',
          },
          {
            kind: 'reveal-answer',
            id: 'ma-u06-il-5',
            number: 3,
            prompt: 'Q5: Madhulatha used 3/10 m lace (apron) and 5/10 m (dress). Used & left?',
            answer: 'Used: 3/10 + 5/10 = 8/10 m.   |   Left: 10/10 − 8/10 = 2/10 m.',
          },
          {
            kind: 'reveal-answer',
            id: 'ma-u06-il-6',
            number: 4,
            prompt: 'Q6: School is 7/8 km away. Usha walks 3/8 km to Priya’s house. How far is Priya’s house from school?',
            answer: '7/8 − 3/8 = 4/8 km (= 1/2 km).',
          },
        ],
      },
    },
  ],
};
