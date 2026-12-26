import type {TextbookLesson} from '../../types/textbook';

/**
 * Class 4 EVS — Our Wonderful World (Semester 2)
 * Lesson 10: Festivals, Heritage and Tourist Places
 * Source: 4 TB Maths + EVS Parts 10–11 (Printed pp. 254–275)
 * Status: COMPLETE
 */
export const evsC4L10Tb: TextbookLesson = {
  id: 'evs-c4-l10',
  subject: 'evs',
  number: 'Lesson 10',
  title: 'Festivals, Heritage and Tourist Places (పండుగలు, వారసత్వం మరియు పర్యాటక ప్రదేశాలు)',
  subtitle: 'National & Religious Festivals, Jataras, Moon Phases & AP Places (QR: Z6U1U5 · TE: G9X2K9)',
  pages: 'Pages 254–275',
  focusBadge: 'CG-1, CG-2 & CG-4',
  lang: 'en-IN',
  partStatus: 'complete',
  steps: [
    {
      id: 'festivals-jataras',
      label: 'Festivals & Jataras',
      emoji: '🎉',
      card: {
        type: 'domain-map',
        title: 'National Festivals, Religious Festivals & Local Jataras (Pages 254–260)',
        rows: [
          {domain: 'National Festivals', activity: 'Independence Day (15 Aug) · Republic Day (26 Jan) · Gandhi Jayanthi (2 Oct) — unite all citizens.'},
          {domain: 'Religious Festivals', activity: 'Hindus: Sankranti, Deepavali, Dussehra · Muslims: Ramzan, Bakrid · Christians: Christmas, Good Friday · Buddhists: Buddha Jayanthi · Sikhs: Guru Nanak Jayanthi.'},
          {domain: 'Pydithalli Ammavari Jatara', activity: 'Vizianagaram (after Dussehra). Main event: Sirimanotsavam (tall decorated tamarind pole — Sirimanu).'},
          {domain: 'Yellamma Thalli Jatara', activity: 'Kurnool dist. (Kosigi, Venkayapalle, Velpanuru villages) — Renuka Yellamma festival in summer.'},
          {domain: 'Medaram Jatara (Do You Know)', activity: 'Sammakka–Saralamma Jatara in Telangana — Asia’s largest tribal festival, celebrated once every 2 years!'},
        ],
      },
    },
    {
      id: 'moon-phases',
      label: 'Moon & Festivals',
      emoji: '🌙',
      card: {
        type: 'rhyme',
        title: 'Festivals Connected to Phases of the Moon (Pages 260–262)',
        focusLetters: ['Full Moon (Pournami)', 'Crescent Moon', 'New Moon (Amavasya)'],
        outcomes: [
          'The Moon is Earth’s natural satellite; its changing shapes are called phases of the Moon.',
          'Diwali — New Moon Day (Amavasya): festival of lights, victory of good over evil.',
          'Ramzan — Crescent Moon Day: celebrated after sighting the crescent moon.',
          'Buddha Poornima — Full Moon Day (Pournami): peace and kindness.',
          'Karthika Pournami — Full Moon Day: lighting diyas near temples and river banks.',
        ],
        lines: [
          'Activity: Observe the Moon for a fortnight (15 days) and draw its changing shape each night.',
        ],
        image: '/images/textbook/evs/l10/l10_moon_phases.jpg',
        imageCaption: 'Phases of the Moon — from Full Moon to Crescent (Page 260)',
      },
    },
    {
      id: 'heritage-places',
      label: 'AP Heritage',
      emoji: '🏛️',
      card: {
        type: 'domain-map',
        title: 'Historical & Cultural Places of Andhra Pradesh (Pages 262–266)',
        rows: [
          {domain: 'Lepakshi Temple (Sri Sathya Sai)', activity: '16th century Vijayanagara Empire; tall pillars, paintings & giant Nandi statue.'},
          {domain: 'Amaravathi Stupa (Palnadu)', activity: 'Ancient Buddhist site built by Sathavahana kings with carved stone stories.'},
          {domain: 'Kondapalli Fort (N.T.R)', activity: 'Hill fort near Vijayawada; nearby village famous for toys made from soft wood Tella Poniki.'},
          {domain: 'Satish Dhawan Space Centre (Tirupati)', activity: 'ISRO space centre at Sriharikota — launches rockets into space.'},
          {domain: 'Bobbili Fort (Vizianagaram)', activity: '17th century Bobbili War site; town famous for the Bobbili Veena.'},
          {domain: 'Chandragiri Fort (Tirupati)', activity: 'Vijayanagara capital on a rocky hill; Raja Mahal museum with old weapons & sculptures.'},
          {domain: 'Siddavatam Fort (YSR Kadapa)', activity: 'Banks of river Penna, built 1303 AD in 30 acres; gateway to Dakshina Kasi.'},
          {domain: 'ASI Protection (p.266)', activity: 'Historical & cultural places are protected by the Archaeological Survey of India (ASI).'},
        ],
      },
    },
    {
      id: 'heritage-gallery',
      label: 'Lepakshi & ISRO',
      emoji: '🚀',
      card: {
        type: 'picture-words',
        title: 'Famous Heritage & Science Landmarks of AP (Pages 262–264)',
        instruction: 'Tap each landmark card to hear its name and district.',
        targetLetters: ['AP Heritage'],
        items: [
          {word: 'Lepakshi Nandi (Sri Sathya Sai)', image: '/images/textbook/evs/l10/l10_lepakshi.jpg'},
          {word: 'Amaravathi Stupa (Palnadu)', image: '/images/textbook/evs/l10/l10_amaravathi_stupa.jpg'},
          {word: 'ISRO Sriharikota (Tirupati)', image: '/images/textbook/evs/l10/l10_isro.jpg'},
        ],
      },
    },
    {
      id: 'tourist-places',
      label: 'Tourist Places',
      emoji: '🦚',
      card: {
        type: 'picture-words',
        title: 'Natural Tourist Places & Sanctuaries of AP (Pages 266–270)',
        instruction: 'Also remember: Kolleru Lake (Eluru — freshwater pelicans & cranes) and Coringa Mangroves (Kakinada — protects coast from cyclones).',
        targetLetters: ['AP Tourism'],
        items: [
          {word: 'Rollapadu Great Indian Bustard (Nandyala)', image: '/images/textbook/evs/l10/l10_rollapadu.jpg'},
          {word: 'Borra Caves, Araku (Alluri Sitarama Raju)', image: '/images/textbook/evs/l10/l10_borra_caves.jpg'},
          {word: 'Belum Caves — Patalganga (Nandyal)', image: '/images/textbook/evs/l10/l10_belum_caves.jpg'},
          {word: 'Telineelapuram Birds from Siberia (Srikakulam)', image: '/images/textbook/evs/l10/l10_telineelapuram.jpg'},
        ],
      },
    },
    {
      id: 'improve-learning',
      label: 'Improve Learning',
      emoji: '✅',
      card: {
        type: 'tb-check',
        title: 'Key Words & Improve your Learning (Pages 270–275)',
        subtitle: 'festival · jatara · full moon · new moon · fort · tourist place · bird sanctuary · unity',
        items: [
          {
            kind: 'mcq',
            id: 'e10-tb-q1',
            number: 1,
            prompt: 'To show how all Indians celebrate love and respect for our nation, which day should your friend visit?',
            options: [{label: 'A) Ramzan'}, {label: 'B) Republic Day'}, {label: 'C) Sankranti'}, {label: 'D) Christmas'}],
            correctIndex: 1,
          },
          {
            kind: 'mcq',
            id: 'e10-tb-q2',
            number: 2,
            prompt: 'What kind of festival is Gandhi Jayanti?',
            options: [{label: 'A) Religious festival'}, {label: 'B) National festival'}, {label: 'C) Local fair (Jatara)'}, {label: 'D) Just entertainment'}],
            correctIndex: 1,
          },
          {
            kind: 'mcq',
            id: 'e10-tb-q4',
            number: 4,
            prompt: 'Why is Sriharikota a very proud place for all of India?',
            options: [
              {label: 'A) Many kings lived there'},
              {label: 'B) Big waterfalls'},
              {label: 'C) ISRO launches rockets into space from this center'},
              {label: 'D) Handmade wooden toys'},
            ],
            correctIndex: 2,
          },
          {
            kind: 'mcq',
            id: 'e10-tb-q11',
            number: 11,
            prompt: 'Why is the sign “Do not touch historical monuments” important?',
            options: [
              {label: 'A) The stones are very hot'},
              {label: 'B) Touching them can damage these old treasures'},
              {label: 'C) Buildings are too high'},
              {label: 'D) Just been painted'},
            ],
            correctIndex: 1,
          },
          {
            kind: 'reveal-answer',
            id: 'e10-tb-q16',
            number: 16,
            prompt: 'Match (i) Lepakshi, (ii) Amaravathi, (iii) Kondapalli, (iv) Bobbili, (v) Chandragiri.',
            answer: '(i) Lepakshi → (c) Nandi statue · (ii) Amaravathi → (d) Buddhist site · (iii) Kondapalli → (a) Wooden toys · (iv) Bobbili → (e) Veena · (v) Chandragiri → (b) Raja Mahal.',
          },
        ],
      },
    },
  ],
};
