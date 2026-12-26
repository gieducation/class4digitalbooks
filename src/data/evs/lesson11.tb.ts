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
        title: 'Identify Directions Around You (Pages 276–277)',
        focusLetters: ['North (Top)', 'South (Bottom)', 'East (Right)', 'West (Left)'],
        outcomes: [
          'Observe the girl standing in the centre facing North:',
          '1. Mango tree — North (in front / top of the map)',
          '2. Well — East (right side)',
          '3. Bus-stop — South (behind / bottom of the map)',
          '4. School — West (left side)',
        ],
        lines: [
          'When many families live together in one place, it is called a village.',
          'Hima lives in Donubai village and learns how her village is part of our big country!',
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
        focusLetters: ['Village', 'Mandal', 'District'],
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
      id: 'ap-districts',
      label: 'AP (28 Districts)',
      emoji: '📍',
      card: {
        type: 'rhyme',
        title: 'Andhra Pradesh — Capital: Amaravati (Pages 284–286)',
        focusLetters: ['28 Districts', '7th in Area'],
        outcomes: [
          'Boundaries of AP: East — Bay of Bengal · West — Karnataka & Telangana · North — Odisha & Chhattisgarh · South — Tamil Nadu.',
          'Srikakulam (Srikakulam) · Parvathipuram Manyam (Parvathipuram) · Vizianagaram (Vizianagaram) · Visakhapatnam (Visakhapatnam) · Anakapalli (Anakapalli)',
          'Alluri Sita Rama Raju (Paderu) · Dr. B.R. Ambedkar Konaseema (Amalapuram) · East Godavari (Rajahmundry) · West Godavari (Bhimavaram) · Eluru (Eluru) · Kakinada (Kakinada)',
          'Krishna (Machilipatnam) · N.T.R (Vijayawada) · Guntur (Guntur) · Palnadu (Narasaraopeta) · Bapatla (Bapatla) · Prakasam (Ongole) · Markapuram (Markapuram) · Polavaram (Rampachodavaram)',
          'S.P.S.R. Nellore (Nellore) · Tirupati (Tirupati) · Chittoor (Chittoor) · Annamayya (Madanapalli) · YSR-Kadapa (Kadapa) · Sri Satya Sai (Puttaparthi) · Anantapuram (Anantapuram) · Kurnool (Kurnool) · Nandyala (Nandyala)',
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
        title: 'Our Country — India (Pages 286–289)',
        focusLetters: ['28 States', '8 Union Territories', 'New Delhi'],
        outcomes: [
          'India is part of Asia. It is 7th largest in area and 1st in population in the world!',
          'Boundaries: North — Himalayan Mountains · South — Indian Ocean · East — Bay of Bengal · West — Arabian Sea.',
          '28 States: AP (Amaravati), Arunachal Pradesh (Itanagar), Assam (Dispur), Bihar (Patna), Chhattisgarh (Raipur), Goa (Panaji), Gujarat (Gandhinagar), Haryana (Chandigarh), Himachal Pradesh (Shimla), Jharkhand (Ranchi), Karnataka (Bengaluru), Keralam (Thiruvananthapuram), Madhya Pradesh (Bhopal), Maharashtra (Mumbai), Manipur (Imphal), Meghalaya (Shillong), Mizoram (Aizawl), Nagaland (Kohima), Odisha (Bhubaneswar), Punjab (Chandigarh), Rajasthan (Jaipur), Sikkim (Gangtok), Tamil Nadu (Chennai), Telangana (Hyderabad), Tripura (Agartala), Uttar Pradesh (Lucknow), Uttarakhand (Dehradun), West Bengal (Kolkata).',
          '8 Union Territories: Andaman & Nicobar (Sri Vijaya Puram / Port Blair) · Chandigarh (Chandigarh) · Dadra & Nagar Haveli and Daman & Diu (Daman) · Delhi (New Delhi) · Jammu & Kashmir (Srinagar / Jammu) · Ladakh (Leh & Kargil) · Lakshadweep (Kavaratti) · Puducherry (Puducherry).',
        ],
        lines: [
          'Do You Know (p.290): Google Maps works using images taken by satellites from space!',
        ],
        image: '/images/textbook/evs/l11/l11_india_map.jpg',
        imageCaption: 'Political Map of India with States & Capitals (Page 286)',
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
