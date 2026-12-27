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
        title: 'Sameer’s Naming Ceremony Day (సమీర్ చెల్లెలి నామకరణం — pp. 188–191)',
        image: '/images/textbook/evs/l07/l07_sameer_intro.jpg',
        imageAlt: 'Sameer’s family meeting doctors, tailor, auto driver, potter and sanitation workers',
        prompts: [
          'What is a profession? Any work involving skill done for a livelihood (income) is a profession (నైపుణ్యంతో జీవనోపాధి కోసం చేసే పనిని వృత్తి అంటారు).',
          'Think & Discuss: How many people helped Sameer’s family in ONE single day?',
        ],
        story: [
          'Hi friends! My name is Sameer. Recently my mother had a lovely baby girl. To prepare for her naming ceremony, we first went to a tailor to stitch new clothes. Then an auto driver took us to the clinic, where a doctor vaccinated my sister, and a pharmacist gave medicines.',
          'On the way to the market, a traffic police officer controlled busy traffic, and sanitation workers cleaned the area. We bought pulses from a shopkeeper and clay pots from a potter. If they were not here, our lives would be very difficult!',
          'సమీర్ కుటుంబం నామకరణ వేడుక కోసం దర్జీ, ఆటో డ్రైవర్, వైద్యుడు, ఫార్మసిస్ట్, ట్రాఫిక్ పోలీసు, పారిశుద్ధ్య కార్మికులు, దుకాణదారుడు మరియు కుమ్మరి సహాయం పొందింది. ప్రతి ఒక్కరూ మన జీవితాన్ని సౌకర్యవంతంగా మార్చడానికి కష్టపడతారు!',
        ],
        questions: [
          {
            id: 'evs7-q1',
            prompt: 'Who vaccinated Sameer’s baby sister? (సమీర్ చెల్లెలికి టీకా వేసింది ఎవరు?)',
            options: [{label: 'Tailor (దర్జీ)'}, {label: 'Doctor (వైద్యుడు)'}, {label: 'Shopkeeper (దుకాణదారుడు)'}, {label: 'Mason (తాపీ మేస్త్రీ)'}],
            correctIndex: 1,
          },
          {
            id: 'evs7-q2',
            prompt: 'Who keeps our surroundings and streets clean? (వీధులను శుభ్రంగా ఉంచేవారు ఎవరు?)',
            options: [{label: 'Sanitation workers (పారిశుద్ధ్య కార్మికులు)'}, {label: 'Pharmacist'}, {label: 'Florist'}, {label: 'Lawyer'}],
            correctIndex: 0,
          },
        ],
      },
    },
    {
      id: 'protectors-educators',
      label: 'Heroes & Educators',
      emoji: '🩺',
      card: {
        type: 'domain-map',
        title: 'Soldiers, Doctors, Teachers, Lawyers & Police (సైనికుడు, వైద్యుడు, ఉపాధ్యాయుడు, న్యాయవాది, పోలీసు — pp. 192–195)',
        image: '/images/textbook/evs/l07/l07_professions_group.jpg',
        imageCaption: 'People who help us in our daily lives (Pages 189–191)',
        rows: [
          {domain: 'Soldier (సైనికుడు)', activity: 'Guards borders day & night in cold, heat & rain. Helps during floods & earthquakes (దేశ సరిహద్దులను కాపాడతారు).'},
          {domain: 'Doctor (వైద్యుడు)', activity: 'Treats sick people in hospitals/clinics. First surgeon: Sushrutha (సుశ్రుతుడు). National Doctors’ Day: July 1 (Dr. B.C. Roy).'},
          {domain: 'Teacher (ఉపాధ్యాయుడు)', activity: 'Guides students to read, write & think. First woman teacher: Savitribai Phule. Teachers’ Day: Sept 5 (Dr. Sarvepalli Radhakrishnan).'},
          {domain: 'Lawyer (న్యాయవాది)', activity: 'Studies law and helps people get justice in courts (న్యాయస్థానాలలో న్యాయం కోసం వాదిస్తారు).'},
          {domain: 'Police (పోలీసు)', activity: 'Maintains law & order, protects people, prevents crimes & catches criminals (శాంతి భద్రతలను కాపాడతారు).'},
        ],
      },
    },
    {
      id: 'food-clothing-shelter',
      label: 'Tools & Builders',
      emoji: '🧰',
      card: {
        type: 'domain-map',
        title: 'Farmer, Greengrocer, Tailor & Mason Tools (రైతు, కూరగాయల వ్యాపారి, దర్జీ, తాపీ మేస్త్రీ — pp. 196–199)',
        image: '/images/textbook/evs/l07/l07_mason_tools.jpg',
        imageCaption: 'Tools used by a mason (Pages 198–199)',
        rows: [
          {domain: 'Farmer (రైతు — అన్నదాత)', activity: 'Grows crops like paddy & Guntur chillies. Tools: plough (నాగలి), spade (పార), pickaxe (గడ్డపార), sickle (కొడవలి), tractor.'},
          {domain: 'Greengrocer (కూరగాయల వ్యాపారి)', activity: 'Brings fresh vegetables & fruits from farms/markets. Tool: weighing machine (త్రాసు / తూకం యంత్రం).'},
          {domain: 'Tailor (దర్జీ)', activity: 'Stitches shirts, frocks & uniforms. Tools: sewing machine (కుట్టు మిషన్), scissors (కత్తెర), measuring tape, needle, bobbins, chalk & ruler.'},
          {domain: 'Mason (తాపీ మేస్త్రీ)', activity: 'Builds strong houses & schools. Tools: trowel (తాపీ), brick hammer, plumb line (గుండుసూది/లంబం), spirit level, measuring tape.'},
          {domain: 'Remember: Tool vs Material!', activity: 'Wood is a MATERIAL (పదార్థం), whereas Hammer/Saw are TOOLS (పనిముట్లు) used by a carpenter (వడ్రంగి).'},
        ],
      },
    },
    {
      id: 'handlooms-crafts',
      label: 'AP Handlooms & Toys',
      emoji: '🧵',
      card: {
        type: 'domain-map',
        title: 'Weavers, Handicrafts & Modern Professions (నేత కార్మికులు, హస్తకళలు, ఆధునిక వృత్తులు — pp. 200–201)',
        image: '/images/textbook/evs/l07/l07_weaver_loom.jpg',
        imageCaption: 'A weaver working on a handloom (Pages 198–199)',
        rows: [
          {domain: 'Weaver (నేత కార్మికుడు)', activity: 'Weaves cloth on a loom (మగ్గం). Famous AP handloom centres: Mangalagiri, Dharmavaram, Venkatagiri, Uppada, Ponduru.'},
          {domain: 'Wooden Toys (చెక్క బొమ్మలు)', activity: 'Kondapalli & Etikoppaka in AP are world-famous for handmade toys painted with natural colours (సహజ రంగులు).'},
          {domain: 'Other Artisans (ఇతర కళాకారులు)', activity: 'Potter (కుమ్మరి — clay pots on wheel), Blacksmith (కమ్మరి — iron tools), Carpenter (వడ్రంగి — furniture), Goldsmith (కంసాలి — ornaments).'},
          {domain: 'Modern Professions (ఆధునిక వృత్తులు)', activity: 'Software Engineer, Pilot, Scientist, Banker, Astronaut, Fashion Designer, Photographer.'},
        ],
      },
    },
    {
      id: 'community-support',
      label: 'Support & Dignity',
      emoji: '🤝',
      card: {
        type: 'domain-map',
        title: 'Everyday Helpers, Farmer Support & Dignity of Labour (శ్రమగౌరవం — pp. 202–205)',
        image: '/images/textbook/evs/l07/l07_modern_services.jpg',
        imageCaption: 'Electrician, plumber, florist & pharmacist (Page 202)',
        rows: [
          {domain: 'Electrician (Gopal — ఎలక్ట్రీషియన్)', activity: 'Repairs electrical appliances, lights, fans, and wiring.'},
          {domain: 'Plumber (Srinu — ప్లంబర్)', activity: 'Fits and repairs water pipes and leaking taps.'},
          {domain: 'Florist (Mounika — పూల వ్యాపారి)', activity: 'Sells fresh flowers & garlands.'},
          {domain: 'Pharmacist (John — ఫార్మసిస్ట్)', activity: 'Sells medicines prescribed by doctors at medical shops.'},
          {domain: 'Officials Who Help Farmers', activity: 'Agricultural Officer (seeds/tools) · Electrical Engineer (power) · Bank Manager (low-interest loans) · Tahsildar (land passbooks).'},
          {domain: 'Sanitation Workers & Heroes', activity: 'Protect us from diseases. Bezawada Wilson (Magsaysay Award) fought against manual scavenging. COVID-19 frontline heroes worked tirelessly!'},
          {domain: 'Dignity of Labour (శ్రమగౌరవం)', activity: 'Every job is important — no work is big or small. We must speak politely and respect all workers!'},
        ],
      },
    },
    {
      id: 'bilingual-vocab',
      label: 'Key Words',
      emoji: '📝',
      card: {
        type: 'domain-map',
        title: 'Bilingual Key Words (కీలక పదాలు — EN ↔ తెలుగు)',
        image: '/images/textbook/evs/l07/l07_tailor_tools.jpg',
        imageCaption: 'Tailor’s tools: threads, sewing machine, needle, chalk & scissors',
        rows: [
          {domain: 'Profession · Livelihood', activity: 'వృత్తి · జీవనోపాధి'},
          {domain: 'Ceremony · Vaccination', activity: 'వేడుక · టీకాలు వేయడం'},
          {domain: 'Sanitation · Hygiene', activity: 'పారిశుద్ధ్యం · పరిశుభ్రత'},
          {domain: 'Handicrafts · Artisans', activity: 'హస్తకళలు · కళాకారులు'},
          {domain: 'Dignity of Labour · Respect', activity: 'శ్రమగౌరవం · గౌరవం'},
          {domain: 'Plough · Sickle · Trowel · Loom', activity: 'నాగలి · కొడవలి · తాపీ · మగ్గం'},
        ],
      },
    },
    {
      id: 'think-discuss',
      label: 'Think & Discuss',
      emoji: '💭',
      card: {
        type: 'listen-story',
        title: 'Think & Discuss — Class Activity (ఆలోచించి చర్చించండి)',
        image: '/images/textbook/evs/l07/l07_farmer_paddy.jpg',
        imageAlt: 'Farmer working in a paddy field',
        prompts: [
          'What happens if sanitation workers stop cleaning streets for even one week?',
          'Why is it wrong to call any honest job "small" or "inferior"?',
          'Which profession do you want to choose when you grow up, and how will it help society?',
        ],
        story: [
          'Ask a farmer, tailor, or shopkeeper near your home: What tools do they use? What time do they start work? What challenges do they face? Thank them politely for their service!',
          'మీ పరిసరాల్లోని ఒక రైతు, దర్జీ లేదా దుకాణదారుడిని వారు ఏ పనిముట్లు వాడతారో అడిగి తెలుసుకోండి. వారి సేవలకు కృతజ్ఞతలు చెప్పండి!',
        ],
        questions: [
          {
            id: 'evs7-td-1',
            prompt: 'Who awards low-interest loans to help farmers buy seeds and tools?',
            options: [{label: 'Bank Manager (బ్యాంక్ మేనేజర్)'}, {label: 'Tailor'}, {label: 'Florist'}, {label: 'Pilot'}],
            correctIndex: 0,
          },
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
            kind: 'mcq',
            id: 'evs7-iyl-new',
            number: 13,
            prompt: 'Which of the following is the TOOL of a carpenter (వడ్రంగి పనిముట్టు)?',
            options: [{label: 'Wood (చెక్క)'}, {label: 'Sand (ఇసుక)'}, {label: 'Hammer (సుత్తి)'}, {label: 'Scissors (కత్తెర)'}],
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
            prompt: 'What is meant by "Dignity of Labour" (శ్రమగౌరవం)?',
            answer: 'Giving equal respect to all kinds of work — no job is big or small, and every worker helps society.',
          },
          {
            kind: 'mcq',
            id: 'evs7-iyl-img',
            number: 14,
            image: '/images/textbook/evs/l07/l07_handicrafts.jpg',
            prompt: 'These handmade wooden dolls from Andhra Pradesh are famous in:',
            options: [{label: 'Kondapalli & Etikoppaka'}, {label: 'Kurnool'}, {label: 'Nellore'}, {label: 'Vijayawada'}],
            correctIndex: 0,
          },
          {
            kind: 'mcq',
            id: 'evs7-iyl-sdoc',
            number: 15,
            image: '/images/textbook/evs/l07/l07_soldier_doctor_teacher.jpg',
            prompt: 'Who is celebrated on July 1 (National Doctors’ Day) and September 5 (Teachers’ Day)?',
            options: [{label: 'Doctors & Teachers'}, {label: 'Tailors & Weavers'}, {label: 'Lawyers & Police'}, {label: 'Drivers & Pilots'}],
            correctIndex: 0,
          },
        ],
      },
    },
  ],
};
