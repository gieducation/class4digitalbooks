import type {TextbookLesson} from '../../types/textbook';

/**
 * Class 4 Maths Magic (Semester 2) — Unit 9: Measurements / కొలతలు
 * Source: 4 TB Maths + EVS Parts 5, 6 & 7 (Printed pp. 132–185) — COMPLETE
 */
export const maC4U09Tb: TextbookLesson = {
  id: 'ma-c4-u09',
  subject: 'maths',
  number: 'Unit 9',
  title: 'Measurements (కొలతలు)',
  subtitle: 'Length, Weight, Capacity, Time & Money (QR: I6Q3T9 · TE: U4Z3Z7)',
  pages: 'Pages 132–185',
  focusBadge: 'CG-3 & CG-4 · Complete',
  lang: 'en-IN',
  partStatus: 'complete',
  steps: [
    {
      id: 'sec-9-1-length',
      label: '9.1 Length',
      emoji: '📏',
      card: {
        type: 'domain-map',
        title: '9.1 Length — Metres & Centimetres (Pages 132–143)',
        rows: [
          {domain: 'Key Rule', activity: '1 metre (m) = 100 centimetres (cm) · m → cm multiply by 100 · cm → m divide by 100.'},
          {domain: 'Conversions', activity: '9 m = 900 cm · 50 m = 5000 cm · 700 cm = 7 m · 754 cm = 7 m 54 cm · 17 m 25 cm = 1725 cm.'},
          {domain: 'Compare Same Units', activity: 'Wall A (3 m = 300 cm) > Wall B (175 cm). Always convert to the same unit before comparing!'},
          {domain: 'Worked Examples', activity: 'Mastan’s wall: 2 m 20 cm + 1 m 90 cm = 4 m 10 cm · Remaining: 10 m − 4 m 10 cm = 5 m 90 cm.'},
          {domain: 'Exercise-1 (p.142)', activity: '98 m 50 cm + 115 m 45 cm = 213 m 95 cm · Savithri yarn: 1570 m 80 cm · Guna thread left: 23 m 50 cm.'},
        ],
      },
    },
    {
      id: 'sec-9-2-weight',
      label: '9.2 Weight',
      emoji: '⚖️',
      card: {
        type: 'domain-map',
        title: '9.2 Weight — Kilograms & Grams (Pages 144–150)',
        rows: [
          {domain: 'Key Rule', activity: '1 kilogram (kg) = 1000 grams (g) · Two 500 g weights = 1 kg · kg → g (×1000) · g → kg (÷1000).'},
          {domain: 'Conversions', activity: '8 kg = 8000 g · 2864 g = 2 kg 864 g · 7 kg 250 g = 7250 g · 5 kg = 5000 g > 500 g.'},
          {domain: 'Worked Examples', activity: 'Rangaiah sweets: 13 kg 500 g + 10 kg 750 g = 24 kg 250 g · Rice left: 30 kg − 18 kg 500 g = 11 kg 500 g.'},
          {domain: 'Exercise-2 (pp.148–150)', activity: 'Sweet mix: 31 kg 450 g · Baby weight gain: 5 kg 500 g · Butter left: 6 kg 500 g.'},
        ],
      },
    },
    {
      id: 'sec-9-3-capacity',
      label: '9.3 Capacity',
      emoji: '🥛',
      card: {
        type: 'domain-map',
        title: '9.3 Capacity — Litres & Millilitres (Pages 150–159)',
        rows: [
          {domain: 'Key Rule', activity: '1 litre (L) = 1000 ml · 500 ml = ½ L (2 bottles) · 250 ml = ¼ L (4 bottles) · 100 ml × 10 = 1 L.'},
          {domain: 'Conversions', activity: '12 L = 12000 ml · 15 L 500 ml = 15500 ml · 6850 ml = 6 L 850 ml · 5 L (5000 ml) > 500 ml.'},
          {domain: 'Worked Examples', activity: 'Petrol: 2 L 500 ml + 3 L 750 ml = 6 L 250 ml · Leftover oil: 18 L 500 ml − 13 L 750 ml = 4 L 750 ml.'},
          {domain: 'Exercise-3 (p.158)', activity: 'Buffalo milk/day: 3 L 250 ml + 2 L 750 ml = 6 L · Petrol used: 200 L − 18 L 750 ml = 181 L 250 ml.'},
        ],
      },
    },
    {
      id: 'sec-9-4-time',
      label: '9.4 Time & Calendar',
      emoji: '⏰',
      card: {
        type: 'rhyme',
        title: '9.4 Time — Seconds, Clocks & Calendar 2027 (Pages 160–174)',
        focusLetters: ['1 min = 60 sec', 'Hour · Minute · Second', 'DD/MM/YYYY'],
        outcomes: [
          'Short spans (blink, clap, snap fingers) are measured in SECONDS.',
          'The longest, thinnest hand shows SECONDS (1 full circle = 60 divisions = 1 minute).',
          'Seconds hand at 7 → 7 × 5 = 35 seconds · At 3 → 15 seconds · At 6 → 30 seconds.',
          'Calendar 2027 format: 10th March 2027 = 10-03-2027 · 16th Aug 1945 = 16.08.1945.',
        ],
        lines: [
          'Skipping (p.160): Reeta took the MOST time (3 min); Vasantha took the LEAST (< 1 min).',
          'Age problems: Pavan 14 + 23 = 37 yrs (mother) · Amrutha 9 + 3 = 12 yrs (Lavanya) · Suman 9 + 25 = 34 yrs (father).',
        ],
        image: '/images/textbook/maths/u09/u09_clocks.svg',
        imageCaption: 'Analog & Digital Clocks — Hours : Minutes : Seconds (Pages 164–168)',
      },
    },
    {
      id: 'sec-9-5-money',
      label: '9.5 Our Money',
      emoji: '💰',
      card: {
        type: 'domain-map',
        title: '9.5 Our Money — Indian Currency ₹ (Pages 174–183)',
        rows: [
          {domain: 'Currency Symbol', activity: 'The money used in a country is its currency. Indian currency is Rupee (₹).'},
          {domain: 'Denominations (pp.176–178)', activity: '₹3000 = 5×₹500 + 1×₹200 + 2×₹100 + 1×₹50 + 2×₹20 + 1×₹10 · ₹2000 = 2×₹500 + 4×₹200 + 2×₹100.'},
          {domain: 'Worked Examples (p.180)', activity: 'Shirt + T-shirt: ₹1250 + ₹980 = ₹2230 · Change: ₹2000 − ₹1685 = ₹315.'},
          {domain: 'Do these (p.180)', activity: 'Govind total: ₹2585 + ₹4850 = ₹7435 · Goat profit: ₹9850 − ₹8950 = ₹900 · Ratnalu needs: ₹5885.'},
          {domain: 'Exercise-5 (p.182)', activity: 'Fish loss: ₹5620 − ₹4985 = ₹635 · Padmaja & mom left: (₹6450 + ₹2530) − ₹5645 = ₹3335.'},
        ],
      },
    },
    {
      id: 'improve',
      label: 'Improve Learning',
      emoji: '🏆',
      card: {
        type: 'tb-check',
        title: 'Improve Your Learning — Measurements (Pages 184–185)',
        subtitle: 'Unit 9 final check across Capacity, Time, Recipe & Weight!',
        items: [
          {
            kind: 'mcq',
            id: 'u9-iyl-1',
            number: 1,
            prompt: 'A vessel holds 5 L. It has 2 L 150 ml of water. How much more water is needed to fill it?',
            options: [{label: 'A) 2 L 85 ml'}, {label: 'B) 2 L 850 ml'}, {label: 'C) 3 L 850 ml'}, {label: 'D) 7 L 150 ml'}],
            correctIndex: 1,
          },
          {
            kind: 'reveal-answer',
            id: 'u9-iyl-2',
            number: 2,
            prompt: 'What is the time shown on the clock in Q2 (p.184)?',
            answer: 'Short hand (hour) is at 5 and long hand (minute) is at 2 → 5:10 (10 minutes past 5).',
          },
          {
            kind: 'reveal-answer',
            id: 'u9-iyl-3',
            number: 3,
            prompt: 'Recipe for 6 people needs 4 eggs, 600 g flour, 2 L milk. Quantities for 3 people?',
            answer: 'Halve everything: 2 eggs, 300 g flour, and 1 L milk.',
          },
          {
            kind: 'reveal-answer',
            id: 'u9-iyl-4',
            number: 4,
            prompt: 'Check the two weighing scales on p.184 Q4 — how do you find the orange’s weight?',
            answer: 'Subtract the apple’s weight on Scale 1 from (apple + orange) weight on Scale 2.',
          },
        ],
      },
    },
  ],
};
