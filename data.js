/**
 * ============================================================================
 *  MISTEEY'S BIRTHDAY UNIVERSE — PERSONAL CONFIGURATION (data.js)
 * ============================================================================
 *  Edit ANYTHING in this file to update the website!
 *  - Replace `yourName` with your name.
 *  - Drop your 2 songs into `assets/music-intro.mp3` and `assets/music-earth.mp3`.
 *  - Drop as many photos as you want into `assets/photos/` and add them to `memories`.
 *  - Your personal memories & dates are kept exclusively inside `letter` below.
 * ============================================================================
 */

window.UNIVERSE_DATA = {
  herName: "Misteey",
  herNickname: "Baby",
  yourName: "Karan", // <-- Replace with your name!

  // Two background music tracks:
  // 1) intro: Plays when she enters the website
  // 2) earth: Plays when she clicks the "My World" Earth photo loop
  music: {
    intro: {
      src: "assets/music-intro.m4a",
      label: "Starlight Intro",
    },
    earth: {
      src: "assets/music-earth.m4a",
      label: "My World Theme",
    },
  },

  // Hero & Entrance copy
  entrance: {
    eyebrow: "A PRIVATE UNIVERSE, BUILT FOR MY BABY",
    title: "For My Baby",
    subtitle: "Before the candles, before the wishes — take my hand and step inside your sky, baby.",
  },

  earthSection: {
    badge: "MY WORLD",
    heading: "Tap the Earth to see what my world looks like, baby",
    subtext:
      "People look up at the sky searching for whole galaxies, without realizing mine has always been right in front of me, baby.",
    loopTitle: "Everything inside My World",
    loopSubtitle: "Every smile, every frame, every version of you, baby — on an endless loop in my heart.",
  },

  // Celestial chapters (general romantic themes — no private dates/details here)
  timeline: [
    {
      date: "Chapter 01",
      icon: "✨",
      title: "The Light You Carry, Baby",
      description:
        "You have a rare kind of warmth that turns ordinary days into memories worth keeping forever.",
    },
    {
      date: "Chapter 02",
      icon: "🌸",
      title: "The Way You Smile",
      description:
        "Effortless, bright, and somehow capable of fixing even the heaviest days in a single second, baby.",
    },
    {
      date: "Chapter 03",
      icon: "🌙",
      title: "Peace in Your Presence",
      description:
        "Being near you makes the whole noisy world slow down until everything feels calm and right.",
    },
    {
      date: "Chapter 04",
      icon: "💫",
      title: "Little Everyday Magic",
      description:
        "From your tiny expressions to the way you care deeply, every little detail about you is unforgettable, baby.",
    },
    {
      date: "Chapter 05",
      icon: "🪐",
      title: "Today, Your Birthday",
      description:
        "A whole universe made just to celebrate the day you arrived and made my life so much brighter.",
    },
    {
      date: "Chapter 06",
      icon: "🎂",
      title: "Every Chapter Ahead",
      description:
        "So many unlived adventures, shared laughs, and beautiful tomorrows still waiting for us, baby.",
    },
  ],

  // Interactive Constellation Stars — pure romantic reasons she is loved
  constellationReasons: [
    {
      id: 1,
      x: 16,
      y: 34,
      label: "Your Smile, Baby",
      message: "Because one genuine smile from you can brighten an entire room and turn my whole day around.",
    },
    {
      id: 2,
      x: 28,
      y: 18,
      label: "Your Kind Heart",
      message: "Because you care so deeply and gently, baby, in ways you don't even realize.",
    },
    {
      id: 3,
      x: 42,
      y: 28,
      label: "Your Laugh",
      message: "Because hearing you laugh is easily my favorite sound in the entire universe.",
    },
    {
      id: 4,
      x: 50,
      y: 44,
      label: "Your Warmth",
      message: "Because just being around you feels effortless, comforting, and completely like home, baby.",
    },
    {
      id: 5,
      x: 58,
      y: 28,
      label: "Your Eyes",
      message: "Because there is a whole galaxy of beauty and honesty in the way you look at me.",
    },
    {
      id: 6,
      x: 72,
      y: 18,
      label: "Your Strength",
      message: "Because even on tiring days, you keep going with grace, courage, and quiet resilience, baby.",
    },
    {
      id: 7,
      x: 84,
      y: 34,
      label: "Your Cute Little Habits",
      message: "Because every silly mood, expression, and tiny habit that makes you 'you' is impossible not to adore.",
    },
    {
      id: 8,
      x: 75,
      y: 62,
      label: "Your Peace",
      message: "Because when everything gets loud, your presence brings a quiet calm I never want to lose, baby.",
    },
    {
      id: 9,
      x: 50,
      y: 84,
      label: "Simply Being You",
      message: "Because you don't ever have to pretend or try hard, baby. Just being yourself is extraordinary.",
    },
    {
      id: 10,
      x: 25,
      y: 62,
      label: "Our Future",
      message: "Because as wonderful as today is, the best memories with you are still ahead of us, baby.",
    },
  ],

  // Playful Troll Challenges — Wrong button runs away / refuses to be clicked!
  trollChallenges: [
    {
      id: "love-more",
      tag: "TEST 01 / 05",
      question: "Quick truth check, baby: Who loves who more?",
      rightText: "Obviously you love me more, baby ♥",
      wrongText: "Me more 🙄",
      teases: [
        "Nice try, buddhu 😜",
        "Wrong button! Catch me if you can!",
        "Nope, that option is broken today 😂",
        "Just tap the right one already, baby!",
      ],
      winText: "Correct answer, baby! Now you're officially allowed to smile. ✨",
    },
    {
      id: "cute-check",
      tag: "TEST 02 / 05",
      question: "Be honest right now — how cute are you, baby?",
      rightText: "Ridiculously cute, 1000/10 ✨",
      wrongText: "Not that cute 🙈",
      teases: [
        "Error 404: Lying is blocked on your birthday! 😌",
        "Excuse me?! Try again, buddhu!",
        "That button refuses to be clicked 😂",
        "Tap the truth, baby!",
      ],
      winText: "Good girl! Never doubt it even for a second, baby. 💖",
    },
    {
      id: "boss-check",
      tag: "TEST 03 / 05",
      question: "Who is the real boss in this relationship, baby?",
      rightText: "Me, obviously 👑",
      wrongText: "Not me 😇",
      teases: [
        "Haha don't lie, we both know who runs the show 😏",
        "Oops, wrong button ran away, buddhu!",
        "Nice try! Accept your crown, baby 👑",
      ],
      winText: "Exactly! Forever the boss of my heart, baby. 👑♥",
    },
    {
      id: "grumpy-rule",
      tag: "TEST 04 / 05",
      question: "What happens if my baby gets mad at me for 5 minutes?",
      rightText: "Unlimited hugs until I smile 🫂",
      wrongText: "Stay grumpy forever 😤",
      teases: [
        "Illegal! Grumpiness expires after 3 hugs 😌",
        "Nope! That button is allergic to attitude 😂",
        "Come on buddhu, tap the hugs option!",
      ],
      winText: "Deal! I'll hug you until you forget why you were mad, baby. 🤍",
    },
    {
      id: "smile-promise",
      tag: "TEST 05 / 05",
      question: "Final rule before your letter: Will you smile all day today?",
      rightText: "I promise, baby ♥",
      wrongText: "Let me think... 🤔",
      teases: [
        "No thinking allowed! Only smiling today!",
        "Haha, you literally can't pick that one 😏",
        "Come on buddhu, tap 'I promise'! ✨",
        "Still chasing it? Just tap the pink one! 💕",
      ],
      winText: "Locked in! You owe me your brightest smile all day, baby! 🎂",
    },
  ],

  // Funny + Loving Emergency Cute-Baby Alerts
  emergencyNotes: [
    "🚨 BREAKING NEWS: Local girl Misteey officially declared too cute to handle! Boyfriend's heart still hasn't recovered.",
    "💘 SYSTEM ALERT: Your boyfriend is currently smiling at nothing just thinking about you, baby.",
    "⚠️ WARNING: High risk of sudden forehead kisses, tight hugs, and endless pampering today!",
    "📡 FACT CHECK: Scientists confirmed you are 100% my favorite human on this planet, buddhu.",
    "✨ REMINDER: Even if you're having a tiny bad day, you are still deeply, ridiculously loved, baby.",
    "🏆 AWARD NOTICE: Winner of 'Best Smile, Best Heart, & My Whole World' — Misteey, every single year.",
  ],

  // Deeply Romantic Promises
  promises: [
    {
      icon: "🤍",
      title: "Always Your Safe Place",
      text: "No matter how chaotic life gets, baby, you'll always have my arms, my patience, and my full attention.",
    },
    {
      icon: "👂",
      title: "Every Story, Every Rant",
      text: "Tell me about your tiny wins, random thoughts, or tiring days — I never get tired of listening to you.",
    },
    {
      icon: "😂",
      title: "Chief Laugh-Maker",
      text: "I'll keep doing silly things, teasing you, and calling you buddhu just to hear that laugh of yours.",
    },
    {
      icon: "🌟",
      title: "Your Loudest Supporter",
      text: "I'll cheer for every dream you chase and remind you how capable and brilliant you are whenever you forget.",
    },
    {
      icon: "🫂",
      title: "Never Letting Go",
      text: "Even on quiet days or moody days, I'm not going anywhere. You are stuck with me loving you, baby.",
    },
    {
      icon: "♾️",
      title: "Choosing You Every Day",
      text: "Not just on your birthday, baby — in every ordinary morning and every tomorrow, I choose you.",
    },
  ],

  // Funny Girlfriend Birthday Agreement
  contractClauses: [
    "I accept unlimited hugs, forehead kisses, and random 'I love you, baby' messages.",
    "Whenever I say 'I'm not cute', my boyfriend has full permission to argue with me until I stop.",
    "I promise to drink water, rest well, and smile like a buddhu today because I am loved so much.",
    "I acknowledge that I am officially someone's whole world — forever and with zero refunds.",
  ],

  // =========================================================================
  //  MEMORIES & PHOTOS (Add as many photos as you want — 20, 50, 200+!)
  //  EASIEST WAY FOR LOTS OF PHOTOS:
  //    1. Drop all your photos inside `assets/photos/` (any filename works!)
  //    2. Run `sync-photos.ps1` — it auto-loads every single photo!
  //
  //  OR list filenames quickly below (e.g. ["assets/photos/1.jpg", ...]):
  // =========================================================================
  quickPhotoFiles: [],

  memories: [
    {
      src: "assets/photos/photo-01.jpg",
      title: "The Girl Who Is My World",
      date: "My Baby",
      category: "misteey",
      note: "My favorite picture of the girl who owns my whole heart.",
    },
    {
      src: "assets/photos/photo-02.jpg",
      title: "My Favorite Smile",
      date: "Golden Moment",
      category: "misteey",
      note: "A smile that deserves its own constellation, baby.",
    },
    {
      src: "assets/photos/photo-03.jpg",
      title: "Pure Magic",
      date: "Special Day",
      category: "favorites",
      note: "One of those frames I never get tired of looking at.",
    },
    {
      src: "assets/photos/photo-04.jpg",
      title: "Unforgettable Glow",
      date: "Captured",
      category: "misteey",
      note: "Some people just carry starlight wherever they go, baby.",
    },
    {
      src: "assets/photos/photo-05.jpg",
      title: "Two Hearts, One Frame",
      date: "Together",
      category: "us",
      note: "My favorite place to be is right next to you, baby.",
    },
    {
      src: "assets/photos/photo-06.jpg",
      title: "Little Moments",
      date: "Worth Keeping",
      category: "us",
      note: "Even the simplest days turn into treasures with you.",
    },
    {
      src: "assets/photos/photo-07.jpg",
      title: "Radiant as Always",
      date: "Favourite",
      category: "favorites",
      note: "Every version of you is my favorite, baby.",
    },
    {
      src: "assets/photos/photo-08.jpg",
      title: "Forever Bright",
      date: "Birthday Star",
      category: "misteey",
      note: "Every smile of yours deserves its own little sky, baby.",
    },
  ],

  // =========================================================================
  //  WAX-SEALED LOVE LETTER (All your personal story details live here!)
  // =========================================================================
  letter: {
    salutation: "My dearest baby, Misteey,",
    dateLabel: "Written for your Birthday",
    paragraphs: [
      "Happiest Birthday to the girl who didn't just walk into my life, but quietly became my whole world..",
      "I still remember every single piece of how we began, baby — how brave you were to confess first on August 26th, how my heart raced when I confessed back to you on August 27th, and how on August 28th we officially became 'us'.",
      "Every moment with you since then feels like magic I never want to wake up from: your sweet first kiss on my cheek on September 14th, our first real kiss on September 24th, 2026, and even sharing the exact same dream of kissing each other on October 3rd — as if even in sleep, my heart still looks for yours. Then came our first hug on October 9th, and suddenly I knew what home felt like.",
      "And yet, buddhu, if someone asks me what moment means the entire world to me, I will always think of October 30th — coming home together on the same bus while you fell asleep holding my hand. And when that exact same quiet magic happened again on the last day of our 3rd semester, it felt like time paused just for us. Holding your hand while you slept peacefully beside me wasn't just a bus ride — I was holding my entire world.",
      "Thank you for trusting me, for loving me, and for being my favorite little buddhu and my whole heart. Happiest Birthday once again, baby — may today bring you every bit of joy you bring into my life every single day. i love you 3000 buddhu baby . i will never leave you alone in any phase of life .. i love you soo much bacchu.",
    ],
    signoff: "Forever yours,"
    
  },

  // "Open When..." Mood Capsules
  capsules: [
    {
      id: "miss",
      tag: "OPEN WHEN",
      title: "You Miss Me, Baby",
      icon: "🌙",
      message:
        "Close your eyes for three seconds, take a slow breath, and remember how loved you are, baby. Message me right now — I'm probably already thinking about you anyway.",
    },
    {
      id: "tired",
      tag: "OPEN WHEN",
      title: "Life Feels Exhausting",
      icon: "☕",
      message:
        "Be gentle with yourself today, baby. You are stronger and braver than you give yourself credit for, and whenever a day feels heavy, I am always right here in your corner.",
    },
    {
      id: "sleep",
      tag: "OPEN WHEN",
      title: "You Can't Fall Asleep",
      icon: "✨",
      message:
        "Put your phone down right after reading this, get cozy, and let all your worries wait until tomorrow, baby. Wishing you the softest, sweetest dreams tonight.",
    },
    {
      id: "smile",
      tag: "OPEN WHEN",
      title: "You Need an Instant Smile",
      icon: "🌸",
      message:
        "Just a quick reminder that you are my favorite person in the entire universe, baby — and you look ridiculously cute when you smile reading this.",
    },
  ],

  // Redeemable Birthday Coupons (saved in her browser when she claims them!)
  coupons: [
    {
      id: "hugs-pass",
      code: "NO. 01",
      title: "Unlimited Warm Hugs Pass",
      desc: "Valid whenever you need comfort, warmth, or no reason at all, baby — never expires.",
    },
    {
      id: "date-night",
      code: "NO. 02",
      title: "Dream Date of Your Choice",
      desc: "You pick the food, the place, and the vibe, baby. I handle everything else.",
    },
    {
      id: "forehead",
      code: "NO. 03",
      title: "100 Forehead Kisses",
      desc: "Redeemable all at once or saved up for whenever my baby wants extra love.",
    },
    {
      id: "cravings",
      code: "NO. 04",
      title: "Surprise Sweet-Craving Rescue",
      desc: "Ice cream, chocolate, or your favorite snack whenever you say the word, baby.",
    },
    {
      id: "movie",
      code: "NO. 05",
      title: "Cozy Movie Marathon",
      desc: "You pick every movie, get all the snacks, and total control of the remote.",
    },
    {
      id: "yes-day",
      code: "NO. 06",
      title: "One Official 'Yes' Wish",
      desc: "Good for one surprise wish I'll do everything in my power to make happen for you, baby.",
    },
  ],

  // Final Surprise Message
  finalSurprise: {
    heading: "Happiest Birthday, My Baby.",
    body:
      "No website could ever hold everything I feel for you, Misteey. Thank you for bringing so much light, laughter, and love into my life, baby. Here's to countless more birthdays and memories together.",
    ps: "Look up at the night sky tonight, baby — every bright star has your name on it.",
  },

  // Hidden Secret Easter Egg Vault
  secretVault: {
    title: "Shhh... You Found the Secret Room, Buddhu! 🤫💖",
    body:
      "I hid this tiny vault in the stars just to see if my curious baby would explore everywhere. Reward: 100 bonus kisses + infinite cuddles whenever we meet next — no sharing, all yours!",
  },
};
