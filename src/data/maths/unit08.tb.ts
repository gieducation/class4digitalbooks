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
      label: '8.1 3D Shapes',
      emoji: '📦',
      card: {
        type: 'rhyme',
        title: '8.1 Cuboid, Cube, Cone, Cylinder & Pyramid (Pages 96–101)',
        focusLetters: ['12 Edges', '8 Corners (Vertices)', '6 Faces'],
        outcomes: [
          'Cuboid (దీర్ఘఘనం): 12 edges, 8 corners, 6 rectangular faces (brick, toothpaste box).',
          'Cube (ఘనం): 12 EQUAL edges, 8 corners, 6 square faces (die, chalk box).',
          'Cone (శంఖువు): 1 circular base, 1 curved surface, 1 pointed top (joker’s cap, ice cream cone).',
          'Cylinder (స్థూపం): 2 parallel circular bases + 1 curved surface (gas cylinder, bottle, battery, tin can).',
          'Pyramid (పిరమిడ్): 1 flat base + 4 triangular sides meeting at 1 top vertex.',
        ],
        lines: [
          'Do these (p.98): Brick → Cuboid  |  Die → Cube  |  Ice cream cone → Cone',
        ],
        image: '/images/textbook/maths/u08/u08_cuboid_parts.jpg',
        imageCaption: 'Parts of a Cuboid: Face, Edge & Corner (Page 96)',
      },
    },
    {
      id: 'sec-8-2-nets',
      label: '8.2 Nets of 3D',
      emoji: '✂️',
      card: {
        type: 'rhyme',
        title: '8.2 Nets of 3D Objects & Views (Pages 100–107)',
        focusLetters: ['Top View', 'Front View', 'Side View', 'Tangram'],
        outcomes: [
          'Unfolding a 3D box flat gives its NET FORM (వల రూపం).',
          'Cube net: 6 equal squares · Cylinder net: rectangle + 2 circles · Cone net: sector/triangle + circle · Square Pyramid net: square + 4 triangles.',
          'Views (p.104): Cylinder Top/Bottom = Circle; Front/Side = Rectangle.',
          'Match p.106: (a) Cube ↔ (ii) · (b) Cylinder ↔ (iii) · (c) Cone ↔ (iv) · (d) Pyramid ↔ (i).',
        ],
        lines: [
          'A hollow cylinder (without top & bottom) unfolds flat into a rectangle.',
          'Table p.106: Cube/Cuboid (6 faces, 12 edges, 8 vertices) · Cone (2 faces, 1 edge, 1 vertex) · Cylinder (3 faces, 2 edges, 0 vertices).',
        ],
        image: '/images/textbook/maths/u08/u08_cone_net.jpg',
        imageCaption: 'Net form of a Cone (Page 102)',
      },
    },
    {
      id: 'sec-8-views',
      label: 'Views & Tangram',
      emoji: '🧩',
      card: {
        type: 'rhyme',
        title: 'Views of 3D Shapes & Tangram Puzzle (Pages 104–107)',
        focusLetters: ['7 Tans', '5 Triangles', '1 Square', '1 Parallelogram'],
        outcomes: [
          'A Tangram is a 7-piece puzzle made of flat shapes called "tans".',
          'It contains 5 triangles (2 large, 1 medium, 2 small), 1 square, and 1 parallelogram.',
          'Do these nets (p.104): (i) Cylinder · (ii) Cube · (iii) Cube · (iv) Cone.',
        ],
        lines: [
          'Put all 7 tangram pieces together in different ways to form birds, boats, houses & animals!',
        ],
        image: '/images/textbook/maths/u08/u08_tangram.svg',
        imageCaption: 'Classic 7-piece Tangram puzzle (Pages 106 & 130)',
      },
    },
    {
      id: 'sec-8-3-2d',
      label: '8.3 & 8.4 Shapes',
      emoji: '⬜',
      card: {
        type: 'domain-map',
        title: '8.3 2D Shapes & 8.4 Open vs Closed Figures (Pages 108–115)',
        rows: [
          {domain: 'Rectangle (దీర్ఘచతురస్రం)', activity: 'Face of a brick/cuboid · 4 sides, opposite sides equal, adjacent sides different (length & breadth).'},
          {domain: 'Square (చతురస్రం)', activity: 'Face of a die/cube · Special rectangle with ALL 4 sides equal.'},
          {domain: 'Triangle (త్రిభుజం)', activity: 'Face of a pyramid · 3 sides (edges) and 3 vertices (corners).'},
          {domain: 'Circle (వృత్తం — §8.8)', activity: 'Round shape from tracing wheels, bangles & coins (no straight sides/corners).'},
          {domain: 'Closed Figures (సంవృత పటాలు)', activity: 'Boundaries completely joined — ants CANNOT enter jaggery; Cat CANNOT catch Rat in (a), (d), (f) (p.112).'},
          {domain: 'Open Figures (వివృత పటాలు)', activity: 'Gap in boundary — ants enter jaggery; Cat CAN catch Rat in (b), (c), (e) (p.112).'},
          {domain: 'Exercise-1 Q1 (p.114)', activity: '(1) Closed · (2) Open · (3) Open · (4) Closed · (5) Closed · (6) Closed.'},
        ],
      },
    },
    {
      id: 'sec-8-5-area',
      label: '8.5–8.7 Area/Perim',
      emoji: '📐',
      card: {
        type: 'rhyme',
        title: '8.5 Perimeter & 8.6–8.7 Area on Grid Paper (Pages 116–129)',
        focusLetters: ['Perimeter = All Sides Sum', 'Area = Square Units', '1 sq. cm'],
        outcomes: [
          'Perimeter (చుట్టుకొలత): total length around all sides of a closed shape.',
          'Area (వైశాల్యం): space occupied inside a shape, measured in square centimetres (sq. cm).',
          'Two ½-squares join together to count as 1 full square unit (½ + 1 + ½ = 2 sq. units, p.122).',
        ],
        lines: [
          '2×1 rectangle → Perimeter = 6 cm · Area = 2 sq. cm.',
          '3×2 rectangle → Perimeter = 10 cm · Area = 6 sq. cm.',
          '5 cm square (Ex-2 Q3, p.124) → Area = 25 sq. cm · Perimeter = 20 cm.',
          '4×3 rectangle (Ex-2 Q2, p.124) → Area = 12 sq. cm.',
        ],
        image: '/images/textbook/maths/u08/u08_grid_perimeter_area.svg',
        imageCaption: 'Measuring Perimeter & Area on 1 cm grid paper (Pages 116–128)',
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
