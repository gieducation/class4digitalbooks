import type {TextbookLesson} from '../../types/textbook';

/**
 * Class 4 Maths Magic (Semester 2) — Unit 7: Data Handling / దత్తాంశ నిర్వహణ
 * Source: 4 TB Maths + EVS Parts 3 & 4 (Printed pp. 74–93) — COMPLETE
 */
export const maC4U07Tb: TextbookLesson = {
  id: 'ma-c4-u07',
  subject: 'maths',
  number: 'Unit 7',
  title: 'Data Handling (దత్తాంశ నిర్వహణ)',
  subtitle: 'Tally marks, pictographs & bar graphs (QR: L3S8L2 · TE: B9J2U3)',
  pages: 'Pages 74–93',
  focusBadge: 'CG-4 & CG-5 · Complete',
  lang: 'en-IN',
  partStatus: 'complete',
  steps: [
    {
      id: 'intro',
      label: '7.0 Intro',
      emoji: '🌳',
      card: {
        type: 'rhyme',
        title: '7.0 Introduction — Counting Orchard Trees with Tally Marks (Pages 74–75)',
        focusLetters: ['| = 1', '|| = 2', '||| = 3', '|||| = 4', '𝍸 = 5'],
        outcomes: [
          'Sort, identify tally marks and classify data. (CG-5)',
          'Represent & interpret data in tabular form, pictographs, and bar graphs. (CG-4)',
          'Orchard table: Orange || (2) · Mango ||| (3) · Guava |||| (4) · Pomegranate ||| (3) · Papaya || (2) · Coconut | (1)',
        ],
        lines: [
          'Instead of walking around the garden 6 separate times, tally marks let you count all trees in ONE round!',
          'Telugu: గణన చిహ్నాల (Tally marks) సహాయంతో దత్తాంశాన్ని సులభంగా లెక్కించి పట్టికలో రాయవచ్చు.',
        ],
        image: '/images/textbook/maths/u07/u07_orchard_trees.jpg',
        imageCaption: 'Count the orchard trees using tally marks (Page 74)',
      },
    },
    {
      id: 'sec-7-1',
      label: '7.1 Fancy Dress',
      emoji: '📊',
      card: {
        type: 'tb-check',
        title: '7.1 Data Collection & Analysis — Fancy Dress Colours (Page 76)',
        subtitle:
          'Total students = 40  |  Red: 6 · Green: 8 · Pink: 10 · Black: 4 · Brown: 3 · White: 5 · Blue: 4',
        items: [
          {
            kind: 'mcq',
            id: 'ma-u07-fd-1',
            number: 1,
            prompt: 'Which is the MOST commonly worn colour in the class?',
            options: [{label: 'Red (6)'}, {label: 'Green (8)'}, {label: 'Pink (10)'}, {label: 'White (5)'}],
            correctIndex: 2,
          },
          {
            kind: 'mcq',
            id: 'ma-u07-fd-2',
            number: 2,
            prompt: 'Which is the LEAST worn colour in the class?',
            options: [{label: 'Black (4)'}, {label: 'Brown (3)'}, {label: 'Blue (4)'}, {label: 'White (5)'}],
            correctIndex: 1,
          },
          {
            kind: 'reveal-answer',
            id: 'ma-u07-fd-3',
            number: 3,
            prompt: 'How do you write 10 (Pink) and 8 (Green) in tally marks?',
            answer: '10 = two groups of 5 (𝍸 𝍸).   |   8 = one group of 5 + 3 strokes (𝍸 |||).',
          },
        ],
      },
    },
    {
      id: 'sec-7-2-fruits',
      label: '7.2 Fruits Chart',
      emoji: '🍌',
      card: {
        type: 'rhyme',
        title: '7.2 Pictograph — Favourite Fruits of 50 Students (Pages 78–79)',
        focusLetters: ['Most: Banana (9)', 'Least: Pomegranate (2)', 'Same: Mango & Guava (6)'],
        outcomes: [
          'Apple 4 · Mango 6 · Grapes 3 · Banana 9 · Custard Apple 7 · Pineapple 5 · Pomegranate 2 · Papaya 8 · Guava 6 (Total = 50).',
          'When numbers are large, we use a SCALE (1 picture = 5 or 10 items) to keep pictographs compact!',
        ],
        lines: [
          'A pictograph (బొమ్మల చిత్రం) uses pictures/symbols to show data clearly at a glance.',
        ],
        image: '/images/textbook/maths/u07/u07_fruits_pictograph.jpg',
        imageCaption: 'Favourite fruit pictograph (Page 78)',
      },
    },
    {
      id: 'sec-7-2-ice',
      label: 'Ice Cream Scale',
      emoji: '🍦',
      card: {
        type: 'rhyme',
        title: '7.2 Scaled Pictograph — Ice Cream Bars & Paddy Bags (Pages 80–81)',
        focusLetters: ['Scale: 1 icon = 10 bars', 'Scale: 1 bag = 5 bags'],
        outcomes: [
          'Ice cream bars (1 icon = 10): Mon 50 · Tue 40 · Wed 60 · Thu 80 · Fri 50 · Sat 30 → Total = 310 bars! (Max: Thu, Min: Sat)',
          'Do this — Paddy yield (1 icon = 5 bags): John 15 · Basha 10 · Varun 15 · Swamy 25 · Subba Rao 5.',
          'Most: Swamy (25) · Least: Subba Rao (5) · Equal: John & Varun (15 each).',
        ],
        lines: [
          'Always read the SCALE key first before counting pictures in a pictograph!',
        ],
        image: '/images/textbook/maths/u07/u07_icecream_pictograph.jpg',
        imageCaption: 'Ice cream pictograph with Scale = 10 bars (Page 80)',
      },
    },
    {
      id: 'sec-7-3-bar',
      label: '7.3 Bar Graph',
      emoji: '📈',
      card: {
        type: 'rhyme',
        title: '7.3 Bar Graphs — Vertical & Horizontal (Pages 82–85)',
        focusLetters: ['Red 3 · Green 4 · Pink 5', 'Scale: 1 box = 3 plants'],
        outcomes: [
          'Dress colours (20 students): Red 3 · Green 4 · Pink 5 (most!) · Black 2 · Brown 1 (least!) · White 3 · Blue 2.',
          'Flowering plants (p.84, Scale = 3 plants/box): Marigold 24 · Hibiscus 18 · Rose 15 · Chrysanthemum 27 (most!) · Jasmine 6 · Lily 9.',
        ],
        lines: [
          'Bar graphs (కమ్మీ రేఖాచిత్రం) can be drawn vertically OR horizontally with uniform bar widths and gaps.',
        ],
        image: '/images/textbook/maths/u07/u07_colours_bargraph.jpg',
        imageCaption: 'Vertical and horizontal bar graphs (Page 82)',
      },
    },
    {
      id: 'sec-7-3-pavani',
      label: 'Pavani’s Day',
      emoji: '⏰',
      card: {
        type: 'rhyme',
        title: 'Do This — Pavani’s Daily Routine Bar Graph (Pages 86–87)',
        focusLetters: ['Scale: 1 unit = 1 hour', 'Total = 24 hours'],
        outcomes: [
          'Study 4 · At School 6 · Watching TV 1 · Playing 2 · Sleeping 8 · Other 3.',
          'Maximum hours: Sleeping (8 hrs) · Sleeping + School = 8 + 6 = 14 hrs.',
          'Least hours: Watching TV (1 hr) · Difference (Sleeping − School) = 8 − 6 = 2 hrs.',
        ],
        lines: [
          'Every day has 24 hours — check the sum: 4 + 6 + 1 + 2 + 8 + 3 = 24!',
        ],
        image: '/images/textbook/maths/u07/u07_pavani_bargraph.jpg',
        imageCaption: 'Pavani’s daily activities bar graph (Page 86)',
      },
    },
    {
      id: 'ex-1',
      label: 'Exercise-1',
      emoji: '✏️',
      card: {
        type: 'tb-check',
        title: 'EXERCISE–1 — Pets, Homes & Flower Vendor (Pages 88–91)',
        subtitle: 'Verified answers for Q1, Q2 & Q3',
        items: [
          {
            kind: 'reveal-answer',
            id: 'ma-u07-ex1-1',
            number: 1,
            prompt: 'Q1 Pets of 30 children: Cat · Dog · Hen · Goat',
            answer: 'Cat: 8 · Dog: 8 · Hen: 8 · Goat: 6 (Total = 30). Most favourite: Cat, Dog & Hen (tie at 8 each). Hen = 8, Dog = 8.',
          },
          {
            kind: 'reveal-answer',
            id: 'ma-u07-ex1-2',
            number: 2,
            prompt: 'Q2 Creatures’ Homes (Scale: 1 star = 5): Nests(5), Holes(3), Anthills(4), Webs(3)',
            answer: 'Nests = 25 · Tree holes = 15 · Anthills = 20 · Spider webs = 15. Total = 75 homes. Equal: Tree holes & Spider webs. Most: Birds nest.',
          },
          {
            kind: 'reveal-answer',
            id: 'ma-u07-ex1-3',
            number: 3,
            prompt: 'Q3 Flower Vendor Bar Graph (Scale: 1 unit = 10 flowers)',
            answer: 'Rose = 30 (least!) · Jasmine = 40 · Lily = 60 · Marigold = 90 (most!). Total = 30 + 40 + 60 + 90 = 220 flowers.',
          },
        ],
      },
    },
    {
      id: 'ex-1-flower-pic',
      label: 'Flower Graph',
      emoji: '🌹',
      card: {
        type: 'rhyme',
        title: 'Flower Vendor Bar Graph (Page 90)',
        focusLetters: ['Rose 30', 'Jasmine 40', 'Lily 60', 'Marigold 90'],
        outcomes: [
          'Read each bar height and multiply by the scale (1 unit = 10 flowers).',
          'Total flowers used in a day: 30 + 40 + 60 + 90 = 220.',
        ],
        lines: [
          'Notice how multiplying the bar units by the scale gives the real-life count!',
        ],
        image: '/images/textbook/maths/u07/u07_flowers_bargraph.jpg',
        imageCaption: 'Flower vendor bar graph — Scale: 1 unit = 10 flowers (Page 90)',
      },
    },
    {
      id: 'improve-learning',
      label: 'Improve Learning',
      emoji: '🏆',
      card: {
        type: 'tb-check',
        title: 'Improve Your Learning — Unit 7 Review (Pages 92–93)',
        subtitle: 'Check all 4 review questions (మీ అభ్యసనాన్ని మెరుగుపరచుకోండి)',
        items: [
          {
            kind: 'mcq',
            id: 'ma-u07-il-1',
            number: 1,
            prompt: 'Q1 Math test results: 50–69 (10 students), 0–49 (15 students). How many scored below 70?',
            options: [{label: '10'}, {label: '15'}, {label: '25'}, {label: '45'}],
            correctIndex: 2,
          },
          {
            kind: 'reveal-answer',
            id: 'ma-u07-il-2',
            number: 2,
            prompt: 'Q2 Stamp Collection: Ali(10), John(20), Devi(30), Hari(15), Kavita(25)',
            answer: '(a) Devi = 30 stamps.   |   (b) Kavita − Ali = 25 − 10 = 15 more.   |   (c) Total = 10 + 20 + 30 + 15 + 25 = 100 stamps!',
          },
          {
            kind: 'mcq',
            id: 'ma-u07-il-3',
            number: 3,
            prompt: 'Q3 If 1 ball picture = 5 balls, how many ball pictures represent 65 balls?',
            options: [{label: '5'}, {label: '11'}, {label: '13'}, {label: '65'}],
            correctIndex: 2,
          },
          {
            kind: 'reveal-answer',
            id: 'ma-u07-il-4',
            number: 4,
            prompt: 'Q4 How do we represent 9 with tally marks?',
            answer: 'Option C: one bundle of 5 + 4 single strokes (𝍸 ||||).',
          },
        ],
      },
    },
    {
      id: 'stamps-pic',
      label: 'Stamps Graph',
      emoji: '✉️',
      card: {
        type: 'rhyme',
        title: 'Stamp Collection Bar Graph (Page 92)',
        focusLetters: ['Ali 10 · John 20', 'Devi 30 · Hari 15 · Kavita 25'],
        outcomes: [
          'Devi collected the most (30 stamps); Ali collected the fewest (10 stamps).',
          'All five students together collected 10 + 20 + 30 + 15 + 25 = 100 stamps!',
        ],
        lines: [
          'Trace each horizontal bar straight down to the number axis to read its exact value.',
        ],
        image: '/images/textbook/maths/u07/u07_stamps_bargraph.jpg',
        imageCaption: 'Stamp collection horizontal bar graph (Page 92)',
      },
    },
  ],
};
