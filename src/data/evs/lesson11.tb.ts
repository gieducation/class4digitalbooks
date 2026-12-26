import type {TextbookLesson} from '../../types/textbook';

/**
 * Class 4 EVS — Our Wonderful World (Semester 2)
 * Lesson 11: Where Are We? / మనం ఎక్కడ ఉన్నాం?
 * Source: 4 TB Maths + EVS Part 11 (Printed pp. 276–293)
 * Status: COMPLETE
 */
export const evsC4L11Tb: TextbookLesson = {
  id: 'evs-c4-l11',
  subject: 'evs',
  number: 'Lesson 11',
  title: 'Where Are We? (మనం ఎక్కడ ఉన్నాం?)',
  subtitle: 'Directions, Village → Mandal → District → AP (28) → India (28+8) (QR: T9B9M5 · TE: W5P4G4)',
  pages: 'Pages 276–293',
  focusBadge: 'CG-5 · Maps & Directions',
  lang: 'en-IN',
  partStatus: 'complete',
  steps: [
    {
      id: 'directions',
      label: 'Directions',
      emoji: '🧭',
      card: {
        type: 'rhyme',
        title: 'Identify Directions Around You (దిక్కులను గుర్తించండి — pp. 276–277)',
        focusLetters: ['North (ఉత్తరం)', 'South (దక్షిణం)', 'East (తూర్పు)', 'West (పడమర)'],
        outcomes: [
          'Observe the girl standing in the centre facing North:',
          '1. Mango tree — North (in front / top of the map)',
          '2. Well — East (right side)',
          '3. Bus-stop — South (behind / bottom of the map)',
          '4. School — West (left side)',
        ],
        lines: [
          'Always remember: The Sun rises in the East (తూర్పు) and sets in the West (పడమర).',
          'On every map, TOP = North · BOTTOM = South · RIGHT = East · LEFT = West.',
        ],
        image: '/images/textbook/evs/l11/l11_directions.jpg',
        imageCaption: 'Girl facing North surrounded by Mango tree, Well, Bus-stop & School (Page 276)',
      },
    },
    {
      id: 'village-mandal-district',
      label: 'Village to District',
      emoji: '🗺️',
      card: {
        type: 'rhyme',
        title: 'Donubai Village, Seethampeta Mandal & Parvathipuram Manyam (Pages 278–283)',
        focusLetters: ['Village (గ్రామం)', 'Mandal (మండలం)', 'District (జిల్లా)'],
        outcomes: [
          'Donubai Village boundaries (p.278): North — Muthyalu Village · West — Malli Village · South — Sumbhum Village · East — Pineapple Gardens.',
          'Seethampeta Mandal boundaries (p.280): East — Kothuru · West — Palakonda · North — Bhamini · South — Burja.',
          'Parvathipuram Manyam District boundaries (p.282): East — Srikakulam · North & West — Odisha state · South — Vizianagaram & Alluri Sitarama Raju.',
        ],
        lines: [
          'A direction board at road junctions helps travellers choose the right road.',
          'A Mandal is a group of villages. A District is a group of mandals.',
        ],
        image: '/images/textbook/evs/l11/l11_donubai_map.jpg',
        imageCaption: 'Donubai Village Boundary Map (Page 278)',
      },
    },
    {
      id: 'ap-history',
      label: 'AP Story & Borders',
      emoji: '🏛️',
      card: {
        type: 'domain-map',
        title: 'Andhra Pradesh — Evolution & Boundaries (ఆంధ్రప్రదేశ్ చరిత్ర & సరిహద్దులు — pp. 284–285)',
        rows: [
          {domain: 'Before 2014', activity: 'Andhra Pradesh & Telangana were one state with 23 districts and Hyderabad as capital.'},
          {domain: '2014 Separation', activity: 'Telangana became a separate state; Andhra Pradesh had 13 districts.'},
          {domain: 'Today (28 Districts)', activity: 'For easy administration, districts were reorganized into 28 districts. Capital: Amaravati (అమరావతి).'},
          {domain: 'Boundaries of AP', activity: 'East: Bay of Bengal (బంగాళాఖాతం) · West: Karnataka & Telangana · North: Odisha & Chhattisgarh · South: Tamil Nadu.'},
          {domain: 'Area Rank', activity: 'Andhra Pradesh is the 7th largest state in India by area.'},
        ],
      },
    },
    {
      id: 'ap-districts',
      label: 'AP (28 Districts)',
      emoji: '📍',
      card: {
        type: 'rhyme',
        title: 'Andhra Pradesh — All 28 Districts & Headquarters (Pages 284–286)',
        focusLetters: ['28 Districts', 'Capital: Amaravati'],
        outcomes: [
          'North & Coastal: Srikakulam (Srikakulam) · Parvathipuram Manyam (Parvathipuram) · Vizianagaram (Vizianagaram) · Visakhapatnam (Visakhapatnam) · Anakapalli (Anakapalli)',
          'Alluri Sita Rama Raju (Paderu) · Dr. B.R. Ambedkar Konaseema (Amalapuram) · East Godavari (Rajahmundry) · West Godavari (Bhimavaram) · Eluru (Eluru) · Kakinada (Kakinada)',
          'Central: Krishna (Machilipatnam) · N.T.R (Vijayawada) · Guntur (Guntur) · Palnadu (Narasaraopeta) · Bapatla (Bapatla) · Prakasam (Ongole) · Markapuram (Markapuram) · Polavaram (Rampachodavaram)',
          'South & Rayalaseema: S.P.S.R. Nellore (Nellore) · Tirupati (Tirupati) · Chittoor (Chittoor) · Annamayya (Madanapalli) · YSR-Kadapa (Kadapa) · Sri Satya Sai (Puttaparthi) · Anantapuram (Anantapuram) · Kurnool (Kurnool) · Nandyala (Nandyala)',
        ],
        lines: [
          'Textbook Note (p.284): “The official map of Andhra Pradesh with 28 districts will be released soon.”',
        ],
        image: '/images/textbook/evs/l11/l11_ap_districts.jpg',
        imageCaption: 'Andhra Pradesh Source Map (Page 295)',
      },
    },
    {
      id: 'india-map',
      label: 'India (28 + 8)',
      emoji: '🇮🇳',
      card: {
        type: 'rhyme',
        title: 'Our Country — India (భారతదేశం — pp. 286–289)',
        focusLetters: ['28 States', '8 UTs', 'New Delhi'],
        outcomes: [
          'India is part of Asia (ఆసియా ఖండం). It is 7th largest in area and 1st in population in the world!',
          'Boundaries: North — Himalayan Mountains · South — Indian Ocean · East — Bay of Bengal · West — Arabian Sea.',
          '28 States: AP (Amaravati), Arunachal Pradesh (Itanagar), Assam (Dispur), Bihar (Patna), Chhattisgarh (Raipur), Goa (Panaji), Gujarat (Gandhinagar), Haryana (Chandigarh), Himachal Pradesh (Shimla), Jharkhand (Ranchi), Karnataka (Bengaluru), Keralam (Thiruvananthapuram), Madhya Pradesh (Bhopal), Maharashtra (Mumbai), Manipur (Imphal), Meghalaya (Shillong), Mizoram (Aizawl), Nagaland (Kohima), Odisha (Bhubaneswar), Punjab (Chandigarh), Rajasthan (Jaipur), Sikkim (Gangtok), Tamil Nadu (Chennai), Telangana (Hyderabad), Tripura (Agartala), Uttar Pradesh (Lucknow), Uttarakhand (Dehradun), West Bengal (Kolkata).',
          '8 Union Territories: Andaman & Nicobar (Sri Vijaya Puram / Port Blair) · Chandigarh (Chandigarh) · Dadra & Nagar Haveli and Daman & Diu (Daman) · Delhi (New Delhi) · Jammu & Kashmir (Srinagar / Jammu) · Ladakh (Leh & Kargil) · Lakshadweep (Kavaratti) · Puducherry (Puducherry).',
        ],
        lines: [
          'Do You Know (p.290): Google Maps works using images taken by satellites from space (ఉపగ్రహ చిత్రాలు)!',
        ],
        image: '/images/textbook/evs/l11/l11_india_map.jpg',
        imageCaption: 'Political Map of India with States & Capitals (Page 286)',
      },
    },
    {
      id: 'neighbours-ladder',
      label: 'Size Ladder',
      emoji: '🪜',
      card: {
        type: 'domain-map',
        title: 'From Smallest to Largest (చిన్న నుండి పెద్ద వరుసక్రమం)',
        rows: [
          {domain: '1. Village (గ్రామం)', activity: 'Many families living together in one place (e.g., Donubai).'},
          {domain: '2. Mandal (మండలం)', activity: 'A group of villages (e.g., Seethampeta, Tuni, Kotananduru).'},
          {domain: '3. District (జిల్లా)', activity: 'A group of mandals (e.g., Kakinada, Parvathipuram Manyam).'},
          {domain: '4. State (రాష్ట్రం)', activity: 'A group of districts (e.g., Andhra Pradesh — 28 districts).'},
          {domain: '5. Country (దేశం)', activity: 'A group of states & UTs (India — 28 States + 8 UTs).'},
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
        rows: [
          {domain: 'Direction · Boundary · Map', activity: 'దిక్కు / దిశ · సరిహద్దు · పటం'},
          {domain: 'Headquarters · Signboard', activity: 'కేంద్ర స్థానం · దిశా సూచిక బోర్డు'},
          {domain: 'State · Capital · Union Territory', activity: 'రాష్ట్రం · రాజధాని · కేంద్రపాలిత ప్రాంతం'},
          {domain: 'Continent · Ocean · Satellite', activity: 'ఖండం · మహాసముద్రం · ఉపగ్రహం'},
        ],
      },
    },
    {
      id: 'hierarchy',
      label: 'Order & Quiz',
      emoji: '✅',
      card: {
        type: 'tb-check',
        title: 'Remember the Order & Improve your Learning (Pages 290–293)',
        subtitle: 'Village → Mandal → District → State → Country',
        items: [
          {
            kind: 'mcq',
            id: 'e11-tb-q1',
            number: 1,
            prompt: 'Which direction does the top of a map always show?',
            options: [{label: 'A) North'}, {label: 'B) South'}, {label: 'C) East'}, {label: 'D) West'}],
            correctIndex: 0,
          },
          {
            kind: 'mcq',
            id: 'e11-tb-q2',
            number: 2,
            prompt: 'Which is the capital of Andhra Pradesh?',
            options: [{label: 'A) Visakhapatnam'}, {label: 'B) Amaravati'}, {label: 'C) Kurnool'}, {label: 'D) Tirupati'}],
            correctIndex: 1,
          },
          {
            kind: 'mcq',
            id: 'e11-tb-q3',
            number: 3,
            prompt: 'A group of many Mandals is called a:',
            options: [{label: 'A) State'}, {label: 'B) Country'}, {label: 'C) District'}, {label: 'D) Village'}],
            correctIndex: 2,
          },
          {
            kind: 'mcq',
            id: 'e11-tb-q8',
            number: 8,
            prompt: 'Which is bigger than one Village but smaller than a whole District?',
            options: [{label: 'A) State'}, {label: 'B) Mandal'}, {label: 'C) Country'}, {label: 'D) Street'}],
            correctIndex: 1,
          },
          {
            kind: 'mcq',
            id: 'e11-tb-q9',
            number: 9,
            prompt: 'To find out which Mandal your village belongs to, which map should you look at?',
            options: [{label: 'A) State map'}, {label: 'B) Mandal map'}, {label: 'C) World map'}, {label: 'D) Country map'}],
            correctIndex: 1,
          },
          {
            kind: 'reveal-answer',
            id: 'e11-tb-q15',
            number: 15,
            prompt: 'Order from smallest area to largest area: Mandal, Village, Country, State, District.',
            answer: 'Village → Mandal → District → State → Country (Smallest to Largest).',
          },
        ],
      },
    },
  ],
};
