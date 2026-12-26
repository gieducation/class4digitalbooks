import type {TextbookLesson} from '../../types/textbook';

/**
 * Class 4 EVS — Our Wonderful World (Semester 2)
 * Lesson 7: Professions and Services / వృత్తులు మరియు సేవలు
 * Source: 4 TB Maths + EVS Parts 7 & 8 (Printed pp. 188–209) — COMPLETE
 */
export const evsC4L07Tb: TextbookLesson = {
  id: 'evs-c4-l07',
  subject: 'evs',
  number: 'Lesson 7',
  title: 'Professions and Services (వృత్తులు మరియు సేవలు)',
  subtitle: 'Helpers, tools, AP handlooms & crafts, dignity of labour (QR: H7H8Y9 · TE: K3V3S8)',
  pages: 'Pages 188–209',
  focusBadge: 'CG-1, CG-2 & CG-4 · Complete',
  lang: 'en-IN',
  partStatus: 'complete',
  steps: [
    {
      id: 'intro',
      label: 'Sameer’s Story',
      emoji: '👶',
      card: {
        type: 'listen-story',
        title: 'Sameer’s Naming Ceremony Day (Pages 188–191)',
        prompts: [
          'What is a profession? Any work involving skill done for a livelihood (income) is a profession.',
          'Observe how many people helped Sameer’s family in ONE single day!',
        ],
        story: [
          'Hi friends! My name is Sameer. Recently my mother had a lovely baby girl. To prepare for her naming ceremony, we first went to a tailor to stitch new clothes. Then an auto driver took us to the clinic, where a doctor vaccinated my sister, and a pharmacist gave medicines.',
          'On the way to the market, a traffic police officer controlled busy traffic, and sanitation workers cleaned the area. We bought pulses from a shopkeeper and clay pots from a potter. If they were not here, our lives would be very difficult!',
        ],
        questions: [
          {
            id: 'evs7-q1',
            prompt: 'Who vaccinated Sameer’s baby sister?',
            options: [{label: 'Tailor'}, {label: 'Doctor'}, {label: 'Shopkeeper'}, {label: 'Mason'}],
            correctIndex: 1,
          },
          {
            id: 'evs7-q2',
            prompt: 'Who keeps our surroundings and streets clean?',
            options: [{label: 'Sanitation workers'}, {label: 'Pharmacist'}, {label: 'Florist'}, {label: 'Lawyer'}],
            correctIndex: 0,
          },
        ],
      },
    },
    {
      id: 'professions-map',
      label: 'Professions & Facts',
      emoji: '👩‍🏫',
      card: {
        type: 'domain-map',
        title: 'Professions, Services & Do You Know! (Pages 192–201)',
        rows: [
          {domain: 'Soldier (సైనికుడు)', activity: 'Guards borders, stays alert, helps during floods & earthquakes.'},
          {domain: 'Doctor (వైద్యుడు)', activity: 'Treats sick people in hospitals/clinics. First surgeon: Sushrutha. National Doctors’ Day: July 1 (Dr. B.C. Roy).'},
          {domain: 'Teacher (ఉపాధ్యాయుడు)', activity: 'Guides students to read, write & think. First woman teacher: Savitribai Phule. Teachers’ Day: Sept 5 (Dr. Sarvepalli Radhakrishnan).'},
          {domain: 'Lawyer & Police', activity: 'Lawyers help people get justice in courts. Police maintain law & order and catch criminals.'},
          {domain: 'Farmer (రైతు — అన్నదాత)', activity: 'Grows crops (AP major crop: Paddy; famous: Guntur chillies). Tools: plough, spade, pickaxe, sickle, tractor.'},
          {domain: 'Greengrocer & Tailor', activity: 'Greengrocer sells vegetables/fruits. Tailor tools: threads, sewing machine, needle, bobbins, chalk & ruler, oil, scissors, tape.'},
          {domain: 'Mason (తాపీ మేస్త్రీ)', activity: 'Builds houses. Tools: trowel, brick hammer, plumb line, measuring tape, mason’s square, spirit level.'},
          {domain: 'Weaver (నేత కార్మికుడు)', activity: 'Weaves cloth on a loom. Famous AP handloom places: Mangalagiri, Dharmavaram, Venkatagiri, Uppada, Ponduru.'},
          {domain: 'Handicrafts (హస్తకళలు)', activity: 'Famous AP wooden toys: Kondapalli & Etikoppaka (painted with bright natural colours).'},
          {domain: 'Modern Professions', activity: 'Software Engineer, Pilot, Scientist, Banker, Astronaut, Fashion Designer, Photographer.'},
          {domain: 'Sanitation Workers', activity: 'Protect us from diseases just like soldiers guard borders. Bezawada Wilson (Magsaysay Award) fought against manual scavenging.'},
        ],
      },
    },
    {
      id: 'community-support',
      label: 'Support & Dignity',
      emoji: '🤝',
      card: {
        type: 'domain-map',
        title: 'Everyday Helpers, Farmer Support & Dignity of Labour (Pages 202–207)',
        rows: [
          {domain: 'Electrician (Gopal)', activity: 'Repairs electrical appliances, lights, and wiring.'},
          {domain: 'Plumber (Srinu)', activity: 'Fits and repairs water pipes and leaking taps.'},
          {domain: 'Florist (Mounika)', activity: 'Sells flowers.'},
          {domain: 'Pharmacist (John)', activity: 'Sells medicines at medical shops.'},
          {domain: 'Officials Who Help Farmers', activity: 'Agricultural Officer (subsidised seeds/tools) · Electrical Engineer (power) · Bank Manager (low-interest loans) · Tahsildar (land passbooks).'},
          {domain: 'Dignity of Labour (శ్రమగౌరవం)', activity: 'Every job is important — no work is big or small. We must speak politely and respect all workers!'},
          {domain: 'COVID-19 Frontline Heroes', activity: 'Sanitation workers worked day and night without fear sanitising areas to keep us safe.'},
        ],
      },
    },
    {
      id: 'improve',
      label: 'Improve Learning',
      emoji: '🏆',
      card: {
        type: 'tb-check',
        title: 'Improve Your Learning — Professions & Services (Pages 206–209)',
        subtitle: 'Guess the profession, match tools & check key AP facts!',
        items: [
          {
            kind: 'mcq',
            id: 'evs7-iyl-1',
            number: 8,
            prompt: 'Which places in Andhra Pradesh are famous for handmade wooden toys?',
            options: [{label: 'Guntur & Tirupati'}, {label: 'Kondapalli & Etikoppaka'}, {label: 'Uppada & Ponduru'}, {label: 'Nellore & Kadapa'}],
            correctIndex: 1,
          },
          {
            kind: 'mcq',
            id: 'evs7-iyl-2',
            number: 12,
            prompt: 'If the water tap in your school is broken and leaking, which professional should fix it?',
            options: [{label: 'Electrician'}, {label: 'Tailor'}, {label: 'Plumber'}, {label: 'Weaver'}],
            correctIndex: 2,
          },
          {
            kind: 'reveal-answer',
            id: 'evs7-iyl-3',
            number: 11,
            prompt: 'Match (p.208 Q11): A. Florist · B. Chemist · C. Plumber',
            answer: 'A. Florist → Sells flowers · B. Chemist → Sells medicines · C. Plumber → Fits water pipes.',
          },
          {
            kind: 'reveal-answer',
            id: 'evs7-iyl-4',
            number: 10,
            prompt: 'What is meant by "Dignity of Labour"?',
            answer: 'Giving equal respect to all kinds of work — no job is big or small, and every worker helps society.',
          },
        ],
      },
    },
  ],
};
