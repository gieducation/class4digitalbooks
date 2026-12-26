import type {UnitLesson} from '../../types/curriculum';

/**
 * Class 4 Maths Magic (Semester 2) — Unit 8: Geometry (జ్యామితి)
 * Interactive TB practice activities (TB pp. 94–131 — COMPLETE).
 * Workbook worksheets pending.
 */
export const unit08: UnitLesson = {
  id: 'ma-c4-u08',
  subject: 'maths',
  number: 'Unit 8',
  title: 'Geometry (జ్యామితి)',
  subtitle: 'TB pp. 94–131 (Parts 4–5) — COMPLETE · WB Pending',
  month: 'Jan–Feb',
  pages: 'TB pp. 94–131',
  focusBadge: '3D/2D Shapes, Perimeter & Area',
  accent: '#d97706',
  lang: 'en-IN',
  steps: [
    {
      id: 'ma-u08-s1',
      label: 'Match 3D Shapes',
      emoji: '📦',
      block: {
        type: 'match',
        title: 'Match Real Objects to 3D Shapes (TB pp. 96–106)',
        instruction: 'Connect each everyday object with its matching 3D solid shape.',
        pairs: [
          {id: 'g1', left: 'Brick / Toothpaste box', right: 'Cuboid (దీర్ఘఘనం)'},
          {id: 'g2', left: 'Die / Chalk box', right: 'Cube (ఘనం)'},
          {id: 'g3', left: 'Ice cream cone / Joker’s cap', right: 'Cone (శంఖువు)'},
          {id: 'g4', left: 'Tin can / Battery cell', right: 'Cylinder (స్థూపం)'},
          {id: 'g5', left: 'Egyptian monument', right: 'Pyramid (పిరమిడ్)'},
        ],
      },
    },
    {
      id: 'ma-u08-s2',
      label: '2D & 3D Match',
      emoji: '🧩',
      block: {
        type: 'match',
        title: 'Match Nets, Tangram & 2D Shapes (TB pp. 104–112)',
        instruction: 'Pair each flat shape or net with its matching solid or property.',
        pairs: [
          {id: 'n1', left: '6 equal square faces net', right: 'Cube'},
          {id: 'n2', left: 'Rectangle + 2 circles net', right: 'Cylinder'},
          {id: 'n3', left: 'Square + 4 triangles net', right: 'Square Pyramid'},
          {id: 'n4', left: 'Opposite sides equal', right: 'Rectangle'},
          {id: 'n5', left: '3 sides & 3 vertices', right: 'Triangle'},
        ],
      },
    },
    {
      id: 'ma-u08-s3',
      label: 'Perimeter & Area Quiz',
      emoji: '📐',
      block: {
        type: 'quiz',
        title: 'Geometry, Perimeter & Area Quiz (TB pp. 96–130)',
        questions: [
          {
            id: 'gq1',
            prompt: 'How many edges, corners and faces does a Cuboid have?',
            options: ['8 edges, 6 corners, 4 faces', '12 edges, 8 corners, 6 faces', '6 edges, 8 corners, 12 faces', '12 edges, 6 corners, 8 faces'],
            correctIndex: 1,
            explanation: 'Both cube and cuboid have 12 edges, 8 corners (vertices) and 6 faces.',
          },
          {
            id: 'gq2',
            prompt: 'A Cylinder viewed from the TOP looks like a:',
            options: ['Rectangle', 'Triangle', 'Circle', 'Square'],
            correctIndex: 2,
            explanation: 'Top/Bottom view = Circle; Front/Side view = Rectangle.',
          },
          {
            id: 'gq3',
            prompt: 'How many triangle pieces ("tans") are in a classic 7-piece Tangram?',
            options: ['3', '4', '5', '6'],
            correctIndex: 2,
            explanation: '2 large + 1 medium + 2 small = 5 triangles (plus 1 square and 1 parallelogram).',
          },
          {
            id: 'gq4',
            prompt: 'The line connecting opposite corners of a rectangle or square is called its:',
            options: ['Edge', 'Diagonal', 'Side', 'Perimeter'],
            correctIndex: 1,
            explanation: 'A diagonal (కర్ణం) joins opposite vertices.',
          },
          {
            id: 'gq5',
            prompt: 'What is the Area and Perimeter of a square with side 5 cm? (Ex-2 Q3)',
            options: ['20 sq. cm, 25 cm', '25 sq. cm, 20 cm', '10 sq. cm, 20 cm', '25 sq. cm, 10 cm'],
            correctIndex: 1,
            explanation: 'Area = 5 × 5 = 25 sq. cm; Perimeter = 5+5+5+5 = 20 cm.',
          },
          {
            id: 'gq6',
            prompt: 'What is the area of a rectangle of length 4 cm and breadth 3 cm?',
            options: ['7 sq. cm', '14 sq. cm', '12 sq. cm', '16 sq. cm'],
            correctIndex: 2,
            explanation: '4 × 3 = 12 sq. cm (12 unit grid squares).',
          },
        ],
      },
    },
  ],
};
