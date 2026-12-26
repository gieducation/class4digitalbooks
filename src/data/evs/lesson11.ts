import type {UnitLesson} from '../../types/curriculum';

/**
 * Class 4 EVS — Our Wonderful World (Semester 2)
 * Lesson 11: Where Are We? (మనం ఎక్కడ ఉన్నాం?) — TB COMPLETE (pp. 276–293)
 */
export const evsLesson11: UnitLesson = {
  id: 'evs-c4-l11',
  subject: 'evs',
  number: 'Lesson 11',
  title: 'Where Are We? (మనం ఎక్కడ ఉన్నాం?)',
  subtitle: 'TB pp. 276–293 (Complete) · WB Pending',
  month: 'March',
  pages: 'TB pp. 276–293',
  focusBadge: 'Directions, AP & India Maps',
  accent: '#0d9488',
  lang: 'en-IN',
  steps: [
    {
      id: 'evs-l11-s1',
      label: 'Match Units',
      emoji: '🧭',
      block: {
        type: 'match',
        title: 'Match the Administrative Hierarchy (TB p. 290)',
        instruction: 'Match each unit with its meaning.',
        pairs: [
          {id: 'u1', left: 'Village', right: 'A small place where people live'},
          {id: 'u2', left: 'Mandal', right: 'A group of villages'},
          {id: 'u3', left: 'District', right: 'A group of mandals'},
          {id: 'u4', left: 'State', right: 'A group of districts'},
          {id: 'u5', left: 'Country', right: 'A group of states together'},
        ],
      },
    },
    {
      id: 'evs-l11-s2',
      label: 'AP vs India',
      emoji: '🗺️',
      block: {
        type: 'sort',
        title: 'Sort: Boundaries of AP vs India (TB pp. 286–287)',
        instruction: 'Sort each landmark into a boundary of Andhra Pradesh or a boundary of India.',
        buckets: [
          {id: 'ap', label: 'AP Boundary', color: '#0d9488'},
          {id: 'india', label: 'India Boundary', color: '#2563eb'},
        ],
        items: [
          {id: 'b1', label: 'Odisha & Chhattisgarh (North)', bucketId: 'ap'},
          {id: 'b2', label: 'Telangana & Karnataka (West)', bucketId: 'ap'},
          {id: 'b3', label: 'Tamil Nadu (South)', bucketId: 'ap'},
          {id: 'b4', label: 'Himalayan Mountains (North)', bucketId: 'india'},
          {id: 'b5', label: 'Indian Ocean (South)', bucketId: 'india'},
          {id: 'b6', label: 'Arabian Sea (West)', bucketId: 'india'},
        ],
      },
    },
    {
      id: 'evs-l11-s3',
      label: 'Maps Quiz',
      emoji: '🇮🇳',
      block: {
        type: 'quiz',
        title: 'Directions, AP & India Quiz (TB pp. 276–293)',
        questions: [
          {
            id: 'e11q1',
            prompt: 'Which direction is always shown at the top of a map?',
            options: ['North', 'South', 'East', 'West'],
            correctIndex: 0,
            explanation: 'The top of a map always points North (Q1, p.292).',
          },
          {
            id: 'e11q2',
            prompt: 'If you are standing facing North, which direction is behind you?',
            options: ['East', 'West', 'South', 'North'],
            correctIndex: 2,
            explanation: 'South is directly opposite North (Q6, p.292).',
          },
          {
            id: 'e11q3',
            prompt: 'How many districts are listed for Andhra Pradesh in this textbook (pp. 284–286)?',
            options: ['13', '26', '28', '30'],
            correctIndex: 2,
            explanation: 'The textbook lists 28 districts (including Markapuram and Polavaram).',
          },
          {
            id: 'e11q4',
            prompt: 'How many States and Union Territories does India have?',
            options: ['26 States & 6 UTs', '28 States & 8 UTs', '29 States & 7 UTs', '28 States & 9 UTs'],
            correctIndex: 1,
            explanation: 'India has 28 States and 8 Union Territories (p.286).',
          },
          {
            id: 'e11q5',
            prompt: 'What is the capital of Andaman and Nicobar Islands (p.288)?',
            options: ['Kavaratti', 'Sri Vijaya Puram (Port Blair)', 'Daman', 'Puducherry'],
            correctIndex: 1,
            explanation: 'Andaman and Nicobar Islands capital: Sri Vijaya Puram (Port Blair).',
          },
          {
            id: 'e11q6',
            prompt: 'What is the largest unit made up of many states?',
            options: ['Mandal', 'District', 'State', 'Country'],
            correctIndex: 3,
            explanation: 'Village → Mandal → District → State → Country (Q10, p.292).',
          },
        ],
      },
    },
  ],
};
