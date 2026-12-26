import type {TextbookLesson} from '../../types/textbook';

/**
 * Class 4 Maths Magic (Semester 2) — Unit 8: Geometry / జ్యామితి
 * Source: 4 TB Maths + EVS Parts 4 & 5 (Printed pp. 94–131) — COMPLETE
 */
export const maC4U08Tb: TextbookLesson = {
  id: 'ma-c4-u08',
  subject: 'maths',
  number: 'Unit 8',
  title: 'Geometry (జ్యామితి)',
  subtitle: '3D & 2D shapes, nets, tangram, open/closed, perimeter & area (QR: N9G1Z9)',
  pages: 'Pages 94–131',
  focusBadge: 'CG-2 & CG-3 · Complete',
  lang: 'en-IN',
  partStatus: 'complete',
  steps: [
    {
      id: 'intro',
      label: '8.0 Maths Day',
      emoji: '🏫',
      card: {
        type: 'rhyme',
        title: '8.0 Introduction — Maths Day Celebrations (Pages 94–95)',
        focusLetters: ['3D Shapes', 'Net Forms', 'Open & Closed', '2D Shapes', 'Perimeters'],
        outcomes: [
          'Understand 3D shapes and identify their net forms. (CG-2)',
          'Describe properties of rectangles & squares, open/closed figures. (CG-2 & CG-3)',
          'Find area & perimeter of objects using grid papers. (CG-3)',
        ],
        lines: [
          'Students of MPP School visited stalls showing 3D shapes (cube, cuboid, cone, cylinder), nets, open/closed curves, 2D shapes and perimeters.',
          'Tracing a toothpaste box (cuboid) on paper gives a 2D rectangle!',
        ],
        image: '/images/textbook/maths/u08/u08_maths_day.jpg',
        imageCaption: 'Maths Day exhibition stalls (Page 94)',
      },
    },
    {
      id: 'sec-8-1-cuboid',
      label: 'Cube & Cuboid',
      emoji: '📦',
      card: {
        type: 'rhyme',
        title: '8.1 Cube & Cuboid — Faces, Edges & Corners (Pages 96–98)',
        focusLetters: ['12 Edges', '8 Corners (Vertices)', '6 Faces'],
        outcomes: [
          'Cuboid (దీర్ఘఘనం): 12 edges, 8 corners, 6 RECTANGULAR faces (brick, toothpaste box, ointment carton).',
          'Cube (ఘనం): 12 EQUAL edges, 8 corners, 6 SQUARE faces (die, chalk box, Rubik’s cube).',
          'Flat faces SLIDE (జారతాయి): book, box, duster! Round surfaces ROLL (దొర్లుతాయి): ball, laddu, lemon!',
        ],
        lines: [
          'Do these (p.98): Brick → Cuboid  |  Die → Cube  |  Ice cream cone → Cone',
          'WB WS 1 Q6: Ointment carton box has 12 edges, 8 corners, and 6 faces.',
        ],
        image: '/images/textbook/maths/u08/u08_cuboid_parts.jpg',
        imageCaption: 'Parts of a Cuboid: Face, Edge & Corner (Page 96)',
      },
    },
    {
      id: 'sec-8-1b-curved',
      label: 'Cone/Cyl/Pyr',
      emoji: '🍦',
      card: {
        type: 'domain-map',
        title: '8.1 Cone, Cylinder, Sphere & Pyramid (Pages 98–101)',
        rows: [
          {domain: 'Cone (శంఖువు)', activity: '2 faces (1 flat circular base + 1 curved), 1 circular edge, 1 pointed corner (vertex). Ex: Joker’s cap, ice cream cone.'},
          {domain: 'Cylinder (స్థూపం)', activity: '3 faces (2 flat circles + 1 curved), 2 circular edges, 0 corners. Ex: Gas cylinder, drum, tin can, bottle.'},
          {domain: 'Sphere (గోళం)', activity: 'Only 1 curved surface · 0 edges · 0 corners! Ex: Cricket ball, football, orange, laddu.'},
          {domain: 'Square Pyramid (పిరమిడ్)', activity: '5 faces (1 square base + 4 triangles), 8 edges, 5 corners (vertices).'},
          {domain: 'Triangular Prism (WB WS 3 Q4)', activity: '6 vertices (corners) and 9 edges (2 triangular ends + 3 rectangular sides).'},
        ],
      },
    },
    {
      id: 'sec-8-2-nets',
      label: '8.2 Nets of 3D',
      emoji: '✂️',
      card: {
        type: 'rhyme',
        title: '8.2 Nets of 3D Objects (Pages 100–103)',
        focusLetters: ['Unfold Flat = Net', 'Cube = 6 Squares', 'Cone = Sector + Circle'],
        outcomes: [
          'Unfolding a 3D box flat gives its NET FORM (వల రూపం).',
          'Cube net: 6 equal squares · Cuboid net: 6 rectangles (opposite pairs equal).',
          'Cylinder net: 1 rectangle + 2 circles · Cone net: 1 sector of a circle + 1 circle.',
          'Square Pyramid net: 1 square + 4 triangles meeting around it.',
        ],
        lines: [
          'Match p.106: (a) Cube ↔ (ii) · (b) Cylinder ↔ (iii) · (c) Cone ↔ (iv) · (d) Pyramid ↔ (i).',
          'WB WS 3 Q5: A cone net is made from a circle and a sector of a circle.',
        ],
        image: '/images/textbook/maths/u08/u08_cone_net.jpg',
        imageCaption: 'Net form of a Cone (Page 102)',
      },
    },
    {
      id: 'sec-8-3d-views',
      label: 'Top/Front/Side',
      emoji: '👀',
      card: {
        type: 'rhyme',
        title: 'Views of 3D Objects — Top, Front & Side (Pages 104–106)',
        focusLetters: ['Top View (పై నుండి)', 'Front View (ముందు నుండి)', 'Side View (పక్క నుండి)'],
        outcomes: [
          'A cylinder looks like a CIRCLE from the top/bottom, and a RECTANGLE from the front/side.',
          'A cone looks like a CIRCLE from the bottom, a circle with dot from the top, and a TRIANGLE from the side.',
          'A cube looks like a SQUARE from every side — top, front, and side!',
        ],
        lines: [
          'Do these nets (p.104): (i) Cylinder · (ii) Cube · (iii) Cube · (iv) Cone.',
        ],
        image: '/images/textbook/maths/u08/u08_3d_views.jpg',
        imageCaption: 'Observing Top, Front & Side views of 3D objects (Page 104)',
      },
    },
    {
      id: 'sec-8-views',
      label: 'Tangram Puzzle',
      emoji: '🧩',
      card: {
        type: 'rhyme',
        title: 'Tangram — Classic 7-Piece Puzzle (Pages 106–107)',
        focusLetters: ['7 Tans', '5 Triangles', '1 Square', '1 Parallelogram'],
        outcomes: [
          'A Tangram is a 7-piece puzzle made of flat shapes called “tans”.',
          'It contains 5 triangles (2 large, 1 medium, 2 small), 1 square, and 1 parallelogram.',
          'Put all 7 tangram pieces together in different ways to form birds, boats, houses & animals!',
        ],
        lines: [
          'Notice: Two small triangles together can make a square or a medium triangle!',
        ],
        image: '/images/textbook/maths/u08/u08_tangram.svg',
        imageCaption: 'Classic 7-piece Tangram puzzle (Pages 106 & 130)',
      },
    },
    {
      id: 'sec-8-3-2d',
      label: '8.3–8.4 Shapes',
      emoji: '⬜',
      card: {
        type: 'domain-map',
        title: '8.3 2D Shapes & 8.4 Open vs Closed Figures (Pages 108–115)',
        rows: [
          {domain: 'Rectangle (దీర్ఘచతురస్రం)', activity: '4 sides, opposite sides equal, adjacent sides different (length & breadth), 4 corners.'},
          {domain: 'Square (చతురస్రం)', activity: 'Special rectangle with ALL 4 sides equal and 4 corners.'},
          {domain: 'Triangle (త్రిభుజం)', activity: '3 sides (edges) and 3 vertices (corners).'},
          {domain: 'Closed Figures (సంవృత పటాలు)', activity: 'Start and end points meet — no gap! Ants CANNOT enter jaggery; Cat CANNOT catch Rat in (a), (d), (f) (p.112).'},
          {domain: 'Open Figures (వివృత పటాలు)', activity: 'Gap in boundary — ants enter jaggery; Cat CAN catch Rat in (b), (c), (e) (p.112).'},
          {domain: 'Exercise-1 Q1 (p.114)', activity: '(1) Closed · (2) Open · (3) Open · (4) Closed · (5) Closed · (6) Closed.'},
        ],
      },
    },
    {
      id: 'sec-8-diagonals',
      label: 'Diagonals & Circle',
      emoji: '⭕',
      card: {
        type: 'domain-map',
        title: 'Diagonals (కర్ణాలు) & Circles (వృత్తం — §8.8)',
        rows: [
          {domain: 'Diagonal (కర్ణం)', activity: 'A straight line joining two opposite corners of a rectangle or square.'},
          {domain: 'Rectangle Check (WB WS 1 Q7)', activity: 'If opposite sides are equal AND both diagonals are equal → it is definitely a RECTANGLE!'},
          {domain: 'Splitting a Rectangle', activity: 'Drawing 1 diagonal across a rectangle splits it into 2 EQUAL triangles (WB WS 4 Q7).'},
          {domain: 'Circle (వృత్తం)', activity: 'Round shape from tracing a bangle, plate, coin, or bottle cap — 0 straight sides, 0 corners.'},
          {domain: 'Parts of a Circle', activity: 'Centre (కేంద్రం), Radius (వ్యాసార్ధం = distance from centre to edge), and Perimeter / Circumference (చుట్టుకొలత).'},
          {domain: 'No Angle Check (WB WS 7A Q5)', activity: 'A string laid out in a perfect circle does NOT form an angle because no two straight lines meet!'},
        ],
      },
    },
    {
      id: 'sec-8-5-perimeter',
      label: 'Perimeter Examples',
      emoji: '📏',
      card: {
        type: 'domain-map',
        title: '8.5 Perimeter Worked Examples (చుట్టుకొలత — Pages 116–121)',
        rows: [
          {domain: 'Formula', activity: 'Perimeter = sum of ALL outer sides!  Square = 4 × side  ·  Rectangle = 2 × (length + breadth).'},
          {domain: '4-sided shape (WB WS 5 Q1)', activity: 'Sides 5 cm, 4 cm, 7 cm, 6 cm → Perimeter = 5 + 4 + 7 + 6 = 22 cm.'},
          {domain: 'Square from Perimeter (WS 5 Q2)', activity: 'Perimeter = 64 cm → side = 64 ÷ 4 = 16 cm!'},
          {domain: 'Equal Triangle (WS 5 Q3)', activity: 'Perimeter = 27 cm → each side = 27 ÷ 3 = 9 cm.'},
          {domain: 'Find Breadth (WS 5 Q4 & SA Q3)', activity: 'P = 30 cm, l = 10 cm → b = 5 cm.  |  P = 50 cm, l = 15 cm → b = 10 cm.'},
          {domain: 'Walking 3 Rounds (SA Q7)', activity: 'Field 60 m × 40 m: 1 round = 200 m → 3 rounds = 600 m!'},
        ],
      },
    },
    {
      id: 'sec-8-5-area',
      label: 'Area on Grid',
      emoji: '📐',
      card: {
        type: 'rhyme',
        title: '8.6–8.7 Area on Grid Paper (వైశాల్యం — Pages 122–129)',
        focusLetters: ['Area = l × b', 'sq. units / sq. cm', 'Two ½ = 1 Full'],
        outcomes: [
          'Area (వైశాల్యం): space occupied inside a flat closed shape, measured in square units (sq. cm).',
          'A floor covered by 75 equal tiles has area = 75 tiles (WB WS 7 Q1).',
          'Two ½-squares join together to count as 1 full square unit (½ + 1 + ½ = 2 sq. units, p.122).',
        ],
        lines: [
          '7-unit square (WS 7 Q4) → 7 × 7 = 49 sq. units.',
          '8 × 6 rectangle (WS 7 Q5) → 8 × 6 = 48 sq. units.',
          '12 cm × 8 cm rectangle ABCD (WS 7 Q7) → 12 × 8 = 96 sq. cm (not 96 cm!).',
          '5 cm square (Ex-2 Q3, p.124) → Area = 25 sq. cm · Perimeter = 20 cm.',
        ],
        image: '/images/textbook/maths/u08/u08_grid_perimeter_area.svg',
        imageCaption: 'Measuring Perimeter & Area on 1 cm grid paper (Pages 116–128)',
      },
    },
    {
      id: 'sec-8-compare-ap',
      label: 'Area vs Perim',
      emoji: '⚖️',
      card: {
        type: 'domain-map',
        title: 'Quick Comparison — Perimeter vs Area',
        rows: [
          {domain: 'Meaning', activity: 'Perimeter = boundary length AROUND the shape (fence, lace).  Area = surface INSIDE (tiles, painting, carpet).'},
          {domain: 'Unit', activity: 'Perimeter uses m, cm, units.   Area ALWAYS uses sq. m, sq. cm, sq. units (చ. సె.మీ).'},
          {domain: 'Same Shape Check', activity: '6 cm square: P = 24 cm, A = 36 sq. cm.   8×3 rectangle: P = 22 cm, A = 24 sq. cm → Square has LARGER perimeter & area!'},
          {domain: 'Sand Houses (WB WS 6 Q6)', activity: 'Jhansi 55×35 cm (P = 180 cm) and Vani 40×50 cm (P = 180 cm) — both have the exact SAME perimeter!'},
        ],
      },
    },
    {
      id: 'improve',
      label: 'Improve Learning',
      emoji: '🏆',
      card: {
        type: 'tb-check',
        title: 'Improve Your Learning — Geometry (Pages 130–131)',
        subtitle: 'Unit 8 final check — diagonals, tangram & grid perimeter!',
        items: [
          {
            kind: 'mcq',
            id: 'u8-iyl-1',
            number: 1,
            prompt: 'The line drawn through the opposite corners of a rectangle or a square is called its:',
            options: [{label: 'A) Edge'}, {label: 'B) Diagonal (కర్ణం)'}, {label: 'C) Side'}, {label: 'D) Vertex'}],
            correctIndex: 1,
          },
          {
            kind: 'mcq',
            id: 'u8-iyl-3',
            number: 3,
            prompt: 'How many triangle "tans" can we cut from a classic 7-piece Tangram?',
            options: [{label: '3'}, {label: '4'}, {label: '5'}, {label: '6'}],
            correctIndex: 2,
          },
          {
            kind: 'reveal-answer',
            id: 'u8-iyl-p128',
            number: 5,
            prompt: 'Exercise-3 Q5 (p.128): Area & Perimeter of Fig. 1 (red plus) and Fig. 2 (blue cross):',
            answer: 'Fig. 1: Area = 5 sq. cm, Perimeter = 12 cm · Fig. 2: Area = 13 sq. cm, Perimeter = 20 cm.',
          },
          {
            kind: 'reveal-answer',
            id: 'u8-iyl-4',
            number: 4,
            prompt: 'Find the perimeter of the shaded figure on the 1 cm grid paper (p.130 Q4):',
            answer: 'Count all outer boundary segments around the shape: 18 cm (4+1+2+2+4+1+2+2 = 18 cm).',
          },
        ],
      },
    },
  ],
};
