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
      label: '9.1 Length Units',
      emoji: '📏',
      card: {
        type: 'domain-map',
        title: '9.1 Length — Metres & Centimetres (Pages 132–138)',
        rows: [
          {domain: 'Key Rule', activity: '1 metre (m) = 100 centimetres (cm) · m → cm multiply by 100 · cm → m divide by 100.'},
          {domain: 'Choosing Units (WS 1)', activity: 'Mobile phone = 13 cm · Pen = 15 cm · Giraffe neck = 2 m · Bus = 12 m · Coconut tree = 18 m.'},
          {domain: 'Conversions', activity: '9 m = 900 cm · 108 m = 10,800 cm · 754 cm = 7 m 54 cm · 2564 cm = 25 m 64 cm.'},
          {domain: 'Compare Same Units', activity: 'Wall A (3 m = 300 cm) > Wall B (175 cm). Always convert to the same unit before comparing!'},
        ],
      },
    },
    {
      id: 'sec-9-1b-length-wp',
      label: 'Length Word Probs',
      emoji: '🧵',
      card: {
        type: 'domain-map',
        title: '9.1 Length — Addition & Subtraction Word Problems (Pages 139–143)',
        rows: [
          {domain: 'Carry Rule', activity: '100 cm = 1 m!  When cm ≥ 100, regroup 100 cm into +1 m (e.g., 113 cm = 1 m 13 cm).'},
          {domain: 'Borrow Rule', activity: 'Borrow 1 m = 100 cm before subtracting larger cm (e.g., 150 m = 149 m 100 cm).'},
          {domain: 'Water Pipes (WS 3 Q2)', activity: 'Arjun joins 25 m 50 cm + 50 m 75 cm = 76 m 25 cm.'},
          {domain: 'Electric Wire (WS 3A Q2)', activity: '150 m − 85 m 80 cm = 64 m 20 cm left in the roll.'},
          {domain: 'Cloth Left (WS 3A Q3)', activity: 'Ranga had 9 m, gave 2 m 50 cm → 6 m 50 cm left.'},
          {domain: 'Exercise-1 (p.142)', activity: '98 m 50 cm + 115 m 45 cm = 213 m 95 cm · Guna thread left: 23 m 50 cm.'},
        ],
      },
    },
    {
      id: 'sec-9-2-weight',
      label: '9.2 Weight Units',
      emoji: '⚖️',
      card: {
        type: 'domain-map',
        title: '9.2 Weight — Kilograms & Grams (Pages 144–146)',
        rows: [
          {domain: 'Key Rule', activity: '1 kilogram (kg) = 1000 grams (g) · Two 500 g weights = 1 kg · kg → g (×1000) · g → kg (÷1000).'},
          {domain: 'Choosing Units (WS 4)', activity: 'Car = 1300 kg · Big elephant = 4500 kg · Hen = 950 g · Guava = 350 g · Pencil = 6 g.'},
          {domain: 'Conversions', activity: '8 kg = 8000 g · 2864 g = 2 kg 864 g · 7 kg 250 g = 7250 g · 45 kg 660 g = 45,660 g.'},
        ],
      },
    },
    {
      id: 'sec-9-2b-weight-wp',
      label: 'Weight Word Probs',
      emoji: '🍬',
      card: {
        type: 'domain-map',
        title: '9.2 Weight — Addition & Subtraction Word Problems (Pages 147–150)',
        rows: [
          {domain: 'Regroup Rule', activity: '1000 g = 1 kg!  Add g first; if g ≥ 1000, carry +1 kg.'},
          {domain: 'Laddus (WS 6 Q2)', activity: '3 kg 500 g + 2 kg 750 g = 6 kg 250 g.'},
          {domain: 'Sugar (WS 6 Q3)', activity: 'Hari bought 20 kg + 15 kg 750 g = 35 kg 750 g.'},
          {domain: 'Rangaiah Sweets', activity: '13 kg 500 g laddu + 10 kg 750 g mysore pak = 24 kg 250 g.'},
          {domain: 'Chanti vs Sister (WS 6A Q3)', activity: '45 kg 360 g − 26 kg 880 g = 18 kg 480 g heavier.'},
        ],
      },
    },
    {
      id: 'sec-9-3-capacity',
      label: '9.3 Capacity Units',
      emoji: '🥛',
      card: {
        type: 'domain-map',
        title: '9.3 Capacity — Litres & Millilitres (Pages 150–155)',
        rows: [
          {domain: 'Key Rule', activity: '1 litre (L) = 1000 ml · 500 ml = ½ L (2 bottles) · 250 ml = ¼ L (4 bottles) · 100 ml × 10 = 1 L.'},
          {domain: 'Choosing Units (WS 7)', activity: 'Bucket = 20 L · Water tub = 200 L · Water tank = 500 L · Tea cup = 150 ml · Spoon = 15 ml.'},
          {domain: 'Conversions', activity: '12 L = 12,000 ml · 35,000 ml = 35 L · 6850 ml = 6 L 850 ml · 95 L (95,000 ml) > 9900 ml.'},
        ],
      },
    },
    {
      id: 'sec-9-3b-cap-wp',
      label: 'Capacity Probs',
      emoji: '🫙',
      card: {
        type: 'domain-map',
        title: '9.3 Capacity — Addition & Subtraction Word Problems (Pages 156–159)',
        rows: [
          {domain: 'Bucket Full (WS 9 Q2)', activity: '4 L 500 ml + 2 L 850 ml = 7 L 350 ml total capacity.'},
          {domain: 'Milk Can (WS 9 Q3)', activity: '10 L 300 ml + 8 L 500 ml = 18 L 800 ml.'},
          {domain: 'Buffalo Milk (p.158)', activity: '3 L 250 ml (AM) + 2 L 750 ml (PM) = 6 L.'},
          {domain: 'More Needed (WS 9A Q2)', activity: '10 L − 3 L 300 ml = 6 L 700 ml needed.'},
          {domain: 'Cool Drink Left (WS 9A Q3)', activity: '1 L 500 ml − 350 ml = 1 L 150 ml left.'},
        ],
      },
    },
    {
      id: 'sec-9-4-time',
      label: '9.4 Clocks & Sec',
      emoji: '⏰',
      card: {
        type: 'rhyme',
        title: '9.4 Time — Hours, Minutes & Seconds (Pages 160–169)',
        focusLetters: ['1 h = 60 min', '1 min = 60 sec', 'H : M : S'],
        outcomes: [
          'Short spans (blink, clap, snap fingers) are measured in SECONDS.',
          'The longest, thinnest RED hand shows SECONDS (1 full circle = 60 divisions = 1 minute).',
          'Each clock number counts ×5 for minutes and seconds: at 7 → 35 s · at 3 → 15 s · at 11 → 55 s.',
          'Skipping (p.160): Reeta took the MOST time (3 min); Vasantha took the LEAST (< 1 min).',
        ],
        lines: [
          'Practice reading all 8 WS 10 clocks in the interactive Clock Reader inside the Workbook!',
        ],
        image: '/images/textbook/maths/u09/u09_clocks.svg',
        imageCaption: 'Analog & Digital Clocks — Hours : Minutes : Seconds (Pages 164–168)',
      },
    },
    {
      id: 'sec-9-4b-calendar',
      label: 'Calendar 2027 & Age',
      emoji: '📅',
      card: {
        type: 'domain-map',
        title: '9.4 Calendar 2027, Date Formats & Age Problems (Pages 170–174)',
        rows: [
          {domain: 'Date Format (DD-MM-YYYY)', activity: '05-06-2027 → 5th June 2027 · Twenty six - August - 2027 → 26-08-2027 · 16th Aug 1945 → 16.08.1945.'},
          {domain: '30-Day Months (4)', activity: 'April, June, September, November — “30 days have Sept, Apr, Jun, Nov!”'},
          {domain: '31-Day Months (7)', activity: 'Jan, Mar, May, Jul, Aug, Oct, Dec (August has 31 days!).'},
          {domain: 'February', activity: '28 days (normal year like 2027) · 29 days in a Leap Year (every 4 years).'},
          {domain: 'Age Problems', activity: 'Meera 8 + 5 = 13 yrs (sister) · Son 9 + 31 = 40 yrs (father) · Pavan 14 + 23 = 37 yrs (mother).'},
        ],
      },
    },
    {
      id: 'sec-9-5-money',
      label: '9.5 Money & Bills',
      emoji: '💰',
      card: {
        type: 'domain-map',
        title: '9.5 Our Money — Currency, Deposit Slip & Profit/Loss (Pages 174–183)',
        rows: [
          {domain: 'Currency Symbol', activity: 'The money used in a country is its currency. Indian currency is Rupee (₹).'},
          {domain: 'SBI Deposit ₹2520 (WB WS 12)', activity: '₹500 × 5 (= ₹2500) + ₹20 × 1 (= ₹20) → Total ₹2520 (always write rupees in words!).'},
          {domain: 'Denominations (pp.176–178)', activity: '₹3000 = 5×₹500 + 1×₹200 + 2×₹100 + 1×₹50 + 2×₹20 + 1×₹10.'},
          {domain: 'Bhavani & Asha (WB WS 12)', activity: 'Bhavani sold ₹1550 + ₹1850 = ₹3400.  |  Asha left: ₹3500 − (₹1680 + ₹560) = ₹1260.'},
          {domain: 'Profit & Loss (pp.180–182)', activity: 'Goat profit: ₹9850 − ₹8950 = ₹900 profit · Fish loss: ₹5620 − ₹4985 = ₹635 loss.'},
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
