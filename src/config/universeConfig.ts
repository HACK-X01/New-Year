export interface PhotoItem {
  id: string;
  /** Place your real photo in /public/photos/ and set e.g. "/photos/photo-1.jpg" */
  src: string;
  alt: string;
  caption: string;
  dateLabel?: string;
  rotation: number;
}

export interface TimelineChapter {
  id: string;
  chapterLabel: string;
  date: string;
  title: string;
  description: string;
  /** Optional photo path in /public/photos/ */
  photo?: string;
}

export interface ReasonCard {
  id: string;
  number: string;
  title: string;
  message: string;
}

export const universeConfig = {
  /** Names & branding */
  girlfriendName: 'Samriddhi',
  yourName: 'Himanshu',
  siteTitle: 'Our Little Universe — SamSher',

  /**
   * Exact IST Midnight Target:
   * 1 January 2027 at 12:00 AM Asia/Kolkata (+05:30)
   */
  targetIsoIST: '2027-01-01T00:00:00+05:30',

  /**
   * Music configuration (copyright-safe)
   * Place a legally obtained audio file in /public/music/our-song.mp3
   * and set audioSrc to '/music/our-song.mp3'.
   * You can also leave audioSrc empty until you add your file.
   */
  music: {
    trackTitle: 'All Too Well',
    artist: 'Taylor Swift',
    audioSrc: '', // optional local audio file e.g. '/music/our-song.mp3'
    youtubeVideoId: 'tollGa3S0o8', // Taylor Swift - All Too Well (Official YouTube)
    buttonLabel: 'Play our song ❤️',
  },

  /** Opening screen (before midnight) */
  countdown: {
    eyebrow: 'Hey, beautiful...',
    subtitle: "Before this year ends, there's something I want you to know.",
    quote: 'One more year. A thousand more memories. And still, my favourite person is you.',
    waitingNote: 'Something special is waiting for you at midnight...',
  },

  /** Midnight reveal hero */
  reveal: {
    headline: 'HAPPY NEW YEAR, MY LOVE ❤️',
    subheadline: 'Welcome to 2027, beautiful.',
    line: "And if there's one person I want beside me through all the years to come, it's you.",
  },

  /**
   * Photo Gallery ("Little Moments, Big Memories")
   * Replace `src` with your real photographs placed in `public/photos/`
   * e.g. src: '/photos/memory-1.jpg'
   */
  photos: [
    {
      id: 'p1',
      src: '/photos/memory-1.jpg',
      alt: "Babu You Don't know but you've become my life.",
      caption: "Babu, you don't know but you've become my life.",
      dateLabel: 'Samriddhi',
      rotation: -2.4,
    },
    {
      id: 'p2',
      src: '/photos/memory-2.jpg',
      alt: 'Jaan it feels like jab aap nahi mile the tab how was I even alive.',
      caption: 'Jaan, it feels like jab aap nahi mile the tab how was I even alive.',
      dateLabel: 'Babu',
      rotation: 1.8,
    },
    {
      id: 'p3',
      src: '/photos/memory-3.jpg',
      alt: 'Ek baat ka guilt humesha rahega kash hum 1st class se saath hote.',
      caption: 'Ek baat ka guilt humesha rahega, kash hum pehle mile hote — 1st class se saath hote.',
      dateLabel: 'Our Mirror Selfie',
      rotation: -1.5,
    },
    {
      id: 'p4',
      src: '/photos/memory-4.jpg',
      alt: "Love I don't wanna lose you neverrrr.",
      caption: "Love, I don't wanna lose you neverrrr.",
      dateLabel: 'Love',
      rotation: 2.2,
    },
    {
      id: 'p5',
      src: '/photos/memory-5.jpg',
      alt: 'Lovieee it feels like you are a part of myself only.',
      caption: 'Lovieee, it feels like you are a part of myself only.',
      dateLabel: 'Jaan',
      rotation: -2.0,
    },
    {
      id: 'p6',
      src: '/photos/memory-6.jpg',
      alt: 'Samriddhi you complete me. Exactly, it is SamSher.',
      caption: "Samriddhi, you complete me. Exactly — it's SamSher. ❤️",
      dateLabel: '26 Dec 2026',
      rotation: 1.4,
    },
  ] as PhotoItem[],

  /** Best photo displayed in the Grand Finale frame */
  finalePhoto: {
    src: '/photos/finale.jpg',
    alt: 'My favourite photograph of us',
    caption: 'My favourite view in the world.',
  },

  /** Interactive Timeline ("Every Little Chapter of Us") */
  timeline: [
    {
      id: 't1',
      chapterLabel: 'Chapter 01',
      date: 'The Beginning',
      title: 'The Day We First Met',
      description:
        'Babu, yaad toh nahi lekin haan aisa laga tha ki koi rude si ladki aayi hai theek hai... Pata nahi tha yahi rude si ladki meri jaan ban jayegi. ❤️',
      photo: '',
    },
    {
      id: 't2',
      chapterLabel: 'Chapter 02',
      date: 'Janmashtami Special',
      title: 'Our First Conversation',
      description:
        "Yeh toh Good Morning se start hui thi, but that Janmashtami wali baatein were the game changer. I'll always thank Govind for it.",
      photo: '',
    },
    {
      id: 't3',
      chapterLabel: 'Chapter 03',
      date: 'Jan 2024',
      title: 'First Quality Time Together',
      description:
        'Baby, it was when we first met in Jan 2024. Bahut ghabrahat thi, but bahut achha laga — usi din aapka achha nature aur pyari aankhein pata lagi, jaan.',
      photo: '',
    },
    {
      id: 't4',
      chapterLabel: 'Chapter 04',
      date: 'Unforgettable',
      title: 'Our Funniest Memory',
      description:
        'Toh jab papa ne uss din peeche se pakda tha bhaii, bahut phat rahi thi... lekin aapne himmat dikhayi aur ab soch-soch ke hasi aati hai, love!',
      photo: '',
    },
    {
      id: 't5',
      chapterLabel: 'Chapter 05',
      date: '1st BNB Time',
      title: 'Our Favourite Photograph',
      description:
        'Jab pehli baar BNB gaye the and I was hugging you from back, love — that mirror selfie is forever my favourite.',
      photo: '/photos/memory-3.jpg',
    },
    {
      id: 't6',
      chapterLabel: 'Chapter 06',
      date: 'Core Memory',
      title: 'A Moment I Never Want to Forget',
      description:
        "The day when I hugged you on the road aur aapne mujhe dhakka maar diya tha hehe!",
      photo: '',
    },
    {
      id: 't7',
      chapterLabel: 'Chapter 07',
      date: 'January 1, 2027',
      title: 'Our Journey Into 2027 — SamSher',
      description:
        'A brand new chapter, Samriddhi. And I am so grateful to walk into 2027 with you, jaan.',
      photo: '',
    },
  ] as TimelineChapter[],

  /** Love Letter */
  loveLetter: {
    heading: "Something I've Been Wanting To Tell You...",
    envelopeHint: 'Tap to open your letter',
    paragraphs: [
      'My love,',
      'As another year comes to an end, I just want to remind you how special you are to me.',
      "I don't know what 2027 has planned for us. I don't know what every day will look like, or what challenges we might face.",
      'But I do know that having you in my life makes so many things more beautiful.',
      'Thank you for the smiles, the little moments, the conversations, the laughter, and even the silly things that somehow become my favourite memories.',
      'I hope this year brings you everything your heart has been wishing for.',
      'I hope you smile more, worry less, achieve everything you dream of, and never forget how incredibly special you are.',
      'And whenever life gets difficult, I hope you remember that you have someone who genuinely wants to see you happy.',
      "I don't need a perfect year.",
      'I just hope we make beautiful memories in this one.',
      'Happy New Year, meri jaan.',
      "Here's to us, to our little universe, and to all the beautiful moments waiting for us.",
      'With all my love. ❤️',
    ],
  },

  /** 12 Editable Reasons Why You're Special */
  reasons: [
    { id: 'r1', number: '01', title: 'Your smile', message: 'Your smile makes ordinary days special.' },
    { id: 'r2', number: '02', title: 'Your voice', message: 'Your voice can make a bad day better.' },
    { id: 'r3', number: '03', title: 'Your laugh', message: 'I love the way you laugh when something genuinely catches you off guard.' },
    { id: 'r4', number: '04', title: 'The little things', message: 'Even the smallest moments with you matter more than you know.' },
    { id: 'r5', number: '05', title: 'Your presence', message: "You're someone I never want to take for granted." },
    { id: 'r6', number: '06', title: 'Your light', message: 'You make my world a little brighter just by being in it.' },
    { id: 'r7', number: '07', title: 'Your kindness', message: 'The way you care about people is rare and genuinely beautiful.' },
    { id: 'r8', number: '08', title: 'Our talks', message: 'I can talk to you about everything and nothing, and it always feels right.' },
    { id: 'r9', number: '09', title: 'Your strength', message: 'I admire how gracefully you keep going even on difficult days.' },
    { id: 'r10', number: '10', title: 'Your honesty', message: 'Being myself around you feels completely safe and easy.' },
    { id: 'r11', number: '11', title: 'Our inside jokes', message: 'Nobody else gets the silly little language we have built together.' },
    { id: 'r12', number: '12', title: 'Simply you', message: "I don't need a reason. You are just my favourite person." },
  ] as ReasonCard[],

  /** 2027 Wishes */
  wishes: [
    "May you achieve every dream you've been working towards.",
    'May you find happiness in the smallest things.',
    'May you always feel loved and appreciated.',
    'May this year bring you beautiful opportunities.',
    'May you never lose that beautiful smile.',
    'May we create countless new memories together.',
  ],

  /** Grand Finale */
  finale: {
    eyebrow: 'One Last Thing...',
    lead: 'If I could choose one beautiful thing to carry from 2026 into every year of my life...',
    highlight: 'It would be YOU.',
    wish: 'Happy New Year, My Favourite Human. ❤️',
    closing: '2026 was a chapter. 2027 is another one. And I hope our story keeps getting more beautiful.',
    signatureLine1: 'Forever cheering for you,',
    signatureLine2: 'Your favourite person ❤️',
  },

  /** Secret Surprise Modal */
  secretSurprise: {
    buttonLabel: 'One more little surprise?',
    title: 'Just between us...',
    message:
      "If you ever wonder how much you mean to me on an ordinary Tuesday in 2027, come back to this little corner of the internet and remember: I'm always rooting for you, always proud of you, and always grateful it's you. ❤️",
    footer: 'Happy New Year, my love.',
  },
};
