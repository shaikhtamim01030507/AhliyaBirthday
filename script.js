/**
 * ===================================================================
 *  ACROSS THE MILES — Ultra-Cute Long-Distance Birthday Website
 *  Dedicated with all love from Tamim to Hanuu 💕
 * ===================================================================
 *  
 *  EASY CUSTOMIZATION:
 *  Simply edit the values in the CONFIG object below!
 * ===================================================================
 */

const CONFIG = {
  // --- Personal Info ---
  recipientName: "Hanuu, My Ahliya",      // Her nickname & cherished title
  senderName: "Tamim",                    // Your name
  myCity: "Mumbai 🇮🇳",                   // Your city
  herCity: "Hyderabad 🇮🇳",                // Her city
  distance: "710 km (441 Miles)",         // Real distance between Mumbai & Hyderabad
  myTimezoneOffset: 5.5,                  // IST (UTC+5:30)
  herTimezoneOffset: 5.5,                 // IST (UTC+5:30)

  // --- Hero Section ---
  heroTagline: "A Love Letter Across The Miles • Dedicated To Hanuu, My Ahliya 👑",
  heroTitle: "Happy Birthday to My Ahliya, My Entire World, Hanuu! ❤️",
  birthdayDate: "3 December",             // Her actual birthday
  heroSubtitle: "From late-night calls in Dubai to holding your hand at Charminar—Mumbai and Hyderabad may be 710 km apart, par aisa lagta hai shayad aapka hi intezaar tha. ❤️🎂",

  // --- Section 2: Video Call & Moments Scrapbook ---
  calls: [
    {
      id: 1,
      image: "./media/call-1.jpg",
      fallback: "./media/call-1.svg",
      title: "That Radiant Laugh That Stops Time ✨",
      duration: "Pure Joy",
      date: "October 13 • 06:15 PM",
      shortCaption: "'Candid hai msttttt' — Look at that pure happiness!",
      fullStory: "When you sent me this candid picture of you smiling with your hand by your lips, I couldn't stop staring at it for hours. Your smile is the most genuine, radiant, infectious thing in this world. It has the power to erase every worry from my mind."
    },
    {
      id: 2,
      image: "./media/call-2.jpg",
      fallback: "./media/call-2.svg",
      title: "12:42 AM: Testing Your Camera Stabilizer 🎥",
      duration: "01:14:28",
      date: "October 25 • 12:42 AM",
      shortCaption: "Giggling on call while you showed me your new gimbal!",
      fullStory: "Past midnight on FaceTime, you showing me your camera gimbal and laughing uncontrollably. Seeing both of our smiles on the screen together is proof that no distance across the sea or miles could ever stop our happiness."
    },
    {
      id: 3,
      image: "./media/call-3.jpg",
      fallback: "./media/call-3.svg",
      title: "Late Night Noodle Cravings 🍜",
      duration: "Foodie Queen",
      date: "October 13 • 06:13 PM",
      shortCaption: "Glasses on your head, enjoying your favorite noodles!",
      fullStory: "Look at how cute you look here with your glasses perched on top of your head, savoring your food. You make every ordinary moment look so charming and adorable. I can't wait for our first real dinner date together!"
    },
    {
      id: 4,
      image: "./media/call-4.jpg",
      fallback: "./media/call-4.svg",
      title: "03:03 AM: Sleeping Under The Pink Blanket 😴",
      duration: "08:14:22",
      date: "October 25 • 03:03 AM",
      shortCaption: "Falling asleep on call, knowing you're safe and close.",
      fullStory: "One of my absolute favorite memories—03:03 AM in Dubai, you drifting into deep sleep under your cozy pink blanket with your phone propped by your pillow. Staying connected on Botim for 8+ hours from Dubai back then just to hear you breathe peacefully is the sweetest comfort in the world."
    },
    {
      id: 5,
      image: "./media/call-5.jpg",
      fallback: "./media/couple-1.jpg",
      title: "12:51 AM: Uncontrollable Giggles 😂",
      duration: "02:45:10",
      date: "October 25 • 12:51 AM",
      shortCaption: "When we laughed so hard both of our eyes squeezed shut!",
      fullStory: "The exact moment we cracked up at something silly and couldn't even keep our eyes open from laughing so hard. When we're on call together, time just completely vanishes."
    },
    {
      id: 6,
      image: "./media/call-6.jpg",
      fallback: "./media/couple-2.jpg",
      title: "09:27 PM: That Sweet Look Across The Screen 💕",
      duration: "03:18:40",
      date: "October 20 • 09:27 PM",
      shortCaption: "Chin on your hand, melting my heart with just one glance.",
      fullStory: "You leaning your chin on your hand in Dubai, looking softly into the camera with that Hyderabadi charm while I was out in the Mumbai night air talking to you. It's looks like this that remind me every day how deeply blessed I am to have you in my life."
    }
  ],

    // --- Section 3: "Little Notes Across the Screen" ---
  letters: [
    {
      id: 1,
      badge: "Open When You Need To Remember How Deeply You Are Loved",
      colorClass: "bg-pastelRose",
      sealColor: "#FF758F",
      title: "For the quiet moments when the world feels too heavy...",
      text: `Meri sabse pyaari Hanuu, my Ahliya,\n\nWhenever you feel tired, overwhelmed, or whenever life feels a little too loud, I want you to stop, take a slow breath, and remember this truth: you are deeply, unconditionally, and fiercely loved.\n\nI love everything that makes you YOU. I love your sweet voice saying "suniye na", I love how you get feisty and scold me in your adorable Hyderabadi accent, I love your sudden bursts of laughter, and I love how safe I feel just hearing you breathe on call.\n\nYou don't ever have to pretend with me. You don't have to be strong, you don't have to be cheerful all the time. When you are sad, I will listen. When you are tired, I will remind you to rest. You are not just someone in my life—you are the peace in my chaos, my favorite notification, and my heart's permanent address.\n\nNever doubt how precious and irreplaceable you are to me.\n\nAlways right here, one ring away, loving you through it all.`
    },
    {
      id: 2,
      badge: "Open Late At Night When You Miss My Voice",
      colorClass: "bg-lavenderSoft",
      sealColor: "#B392F0",
      title: "When the clock says 3 AM and the distance hurts...",
      text: `Meri jaan,\n\nIf you are reading this late at night in Hyderabad, wishing I was still sitting right beside you in that rickshaw—close your eyes for just one second. Can you feel that? That warmth in your chest is me holding your hand across all 710 km.\n\nFirst, some of my happiest nights were spent falling asleep with you on Botim while you were in Dubai—watching the timer tick past 03:03 AM under your pink blanket, just listening to you breathe. And then came 26th, 27th, and 28th November when screens finally disappeared and I got to kiss you in our first rickshaw ride, watch you at Charminar, and feel that 1.5-hour ride end in seconds.\n\nEven when distance puts miles between Mumbai and Hyderabad again, know that every single heartbeat of mine still lives next to yours. Look out of your window at the moon—it's the exact same moon shining down on me. Sleep peacefully, meri Hanuu, mera bachaa, my Ahliya. I am loving you in my dreams too.`
    },
    {
      id: 3,
      badge: "Open When You Feel Insecure Or Overwhelmed",
      colorClass: "bg-softPeach",
      sealColor: "#FF8FAB",
      title: "To the purest, most breathtaking girl I know...",
      text: `Hanuu — my Ahliya, listen to me very carefully.\n\nIf there's ever a day when doubt creeps into your mind, or when you feel like you aren't enough—I want to look you in the eyes and silence every single one of those thoughts.\n\nTo me, you are perfection. Not because you never make mistakes, but because your heart is so incredibly pure and gentle. I see how much warmth you carry inside you. I see the tenderness in your soul, the innocence in your smile, and the genuine way you care for people.\n\nWhen I look at you—whether it's on a 2 AM call with zero sleep, or with your hair tied up eating noodles with glasses on your head—my heart melts every single time. You don't need filters, you don't need fancy outfits, and you never have to impress me. You stole my heart just by being your authentic, wonderful, goofy self.\n\nYou are the greatest blessing Allah has brought into my life. Walk with your head held high today, because you are cherished beyond words.`
    },
    {
      id: 4,
      badge: "Open When You Remember The Night We Proposed",
      colorClass: "bg-[#F3E8FF]",
      sealColor: "#9333EA",
      title: "11 October 2026 • The night my world stood still...",
      text: `Aapko yaad hai na woh raat? 11th October 2026.\n\nAt 10:51 PM, when you typed those words:\n"Warna mujhe aapki mohabbat qubool hai. 🤍 Main bhi aapse bohot zyada mohabbat karti hu... Aapki mohabbat mujhe qubool hai, aapka saath qubool hai... Mere na mei haan thi, hai.. aur shayad humesha ek khubsurat Sapna rahega..."\n\nMy hands were literally trembling holding the phone. I read your message over and over, my heart beating so fast I couldn't breathe. I never felt so honored, so humbled, and so genuinely happy in my entire life.\n\nAnd then at 11:53 PM, when I replied:\n"Mujhe na aap kitna pasand ho woh mai bayan nhi krskta... Mai izhaar utna ache se kr nhi paaata... Pr aapke saamne sbh bravery hwaa hojaati ekdm bacche jaisa reh skta woh feel aata... I reserved those 3 hearts only for u, koi aur uski jagah nhi lega..."\n\nEvery single syllable came from the deepest corner of my soul. Hanuu, I meant every word that night, and I mean it even more today. You have that permanent place in my heart that nobody else could ever touch.\n\nAb yeh sirf ek Sapna nahi hai, Hanuu... yeh meri zindagi ki sabse khoobsurat haqeeqat hai. 🤍`
    },
    {
      id: 5,
      badge: "Open When You're Smiling At Your Screen",
      colorClass: "bg-blush",
      sealColor: "#FB7185",
      title: "Look at that gorgeous smile right now!",
      text: `Hey meri pyari cutuu,\n\nIf you are opening this right now, I bet you have that soft, radiant smile on your face that completely pauses my day every time I see it.\n\nI love how your eyes crinkle when you laugh at my silly jokes. I love how you burst into laughter and cover your face with your hands or hide behind your blanket. I love how you can brighten even the dullest, most exhausting day with just a two-minute voice note or a quick Botim ring.\n\nSeeing you happy is my absolute priority. Seeing your name pop up on my notification bar is the best part of every 24 hours. Keep that smile guarded, Hanuu, because it is literally the light of my life.\n\nNow do me a favor: pause reading this, snap a cute selfie with that exact smile, and send it to me right now! You know I'm waiting for it. 💕`
    },
    {
      id: 6,
      badge: "Open On Your Birthday (3rd Dec), My Ahliya Hanuu",
      colorClass: "bg-buttercup",
      sealColor: "#F59E0B",
      title: "HAPPY BIRTHDAY TO MY ENTIRE UNIVERSE! 🎂✨",
      text: `HAPPY BIRTHDAY HANUU, MY AHLIYA! 🎉✨🤍\n\nToday is 3rd December—the day the most precious human being in my entire world was born.\n\nOur talks started on Instagram on 16th September, and then came October 11th when both of our hearts confessed everything. And then came those magical three days—26th, 27th, and 28th November! From being a little awkward when we met for the first time, to our first rickshaw ride and our very first kiss, to staring at you more than Charminar and clicking unforgettable photos at the end, to kismat bringing us back together on the 28th when I thought goodbye was final...\n\nMeri toh aapke saath muskurahat hi nahi jaati! Aisa lagta hai shayad aapka hi intezaar tha. Boht zyaadaaa pyaaaaaaaar hogya haiiiiiiiiii, mera bachaa, mera kuchupuchu, meri cutuuu, meri jaanu, meri Hanuu, my Ahliya!\n\nMay Allah fill your life with endless happiness, protect that radiant smile forever, grant every dua you whisper in secret, and bless us with a lifetime of rides together where time never runs out. Happy Birthday, my forever person, my Ahliya, my Hanuu! ❤️`
    }
  ],

  // --- Section 5: The Grand Finale Video & Closing ---
  grandFinale: {
    videoSrc: "./media/finalhappybirthdayvideo.mp4",
    videoPoster: "./media/final-video-poster.jpg",
    theaterTitle: "PRIVATE SCREENING: Dedicated to My Ahliya, Hanuu 🎬",
    sweetHeader: "A Special Message Just For Hanuu, My Ahliya...",
    finalNoteTitle: "From My Heart Across The Miles",
    finalNote: `Mujhe na aap kitna pasand ho woh mai shabdon mai bayan nahi kar sakta... Even aapka Hyderabadi mai daatna, aapka suniye naa bolke bas yuh hi keh dena, aapka neend ko chhodke baatein karna, aur humare woh 26th, 27th, and 28th November—shuru ki awkwardness se leke our first rickshaw kiss, Charminar se zyada sirf aapko dekhna, woh end ke unforgettable photos, aur 28th ko kismat ka hume wapas milaana!\n\nMeri toh aapke saath muskurahat hi nahi jaati. Aisa lagta hai shayad aapka hi intezaar tha... Boht zyaadaaa pyaaaaaaaar hogya haiiiiiiiiii, mera bachaa, mera kuchupuchu, meri cutuuu, meri jaanu, meri Hanuu, my Ahliya!\n\nFrom 16th September on Instagram, to 11th October's confession ("Warna mujhe aapki mohabbat qubool hai 🤍"), to 3rd December celebrating YOU—Mumbai and Hyderabad ke 710 km sirf ek number hai, because I reserved those 3 hearts only for you. Happy Birthday, my beautiful Hanuu, my Ahliya! 🎂✨❤️`,

    stats: [
      { label: "Talks Started", value: "16 Sep 💌" },
      { label: "Night We Proposed", value: "11 Oct 🤍" },
      { label: "First Meet & Charminar", value: "26–28 Nov 🛺" },
      { label: "WhatsApp Texts", value: "13,220+ 💬" },
      { label: "Mumbai ↔ Hyd", value: "710 km ❤️" },
      { label: "My Ahliya Hanuu", value: "3 Dec 🎂" }
    ]
  }
};

/* ===================================================================
   SYSTEM STATE & AUDIO ENGINE
   =================================================================== */

let audioCtx = null;
let musicBoxInterval = null;
let isMusicPlaying = false;
let isMuted = false;
let isCandleBlown = false;
let micStream = null;
let micAudioContext = null;
let micAnalyser = null;
let micAnimationId = null;

const bgAudio = document.getElementById("bg-audio");
const vinylRecord = document.getElementById("vinyl-record");
const musicNoteContainer = document.getElementById("vinyl-notes");
const vinylStatusTooltip = document.getElementById("vinyl-tooltip");

/* --- Audio Setup & Romantic Music-Box Synthesizer Fallback --- */

function initAudioEngine() {
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass();
    }
  }
}

// Gentle romantic lullaby notes (C - G - Am - F progression in Hz)
const musicBoxChords = [
  [523.25, 659.25, 783.99, 1046.50], // C major
  [392.00, 493.88, 587.33, 783.99],  // G major
  [440.00, 523.25, 659.25, 880.00],  // A minor
  [349.23, 440.00, 523.25, 698.46]   // F major
];

function playSynthesizedNote(freq, delay = 0, duration = 1.2) {
  if (!audioCtx) return;
  try {
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, audioCtx.currentTime + delay);

    gain.gain.setValueAtTime(0.0001, audioCtx.currentTime + delay);
    gain.gain.exponentialRampToValueAtTime(0.08, audioCtx.currentTime + delay + 0.05);
    gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + delay + duration);

    osc.connect(gain);
    gain.connect(audioCtx.destination);

    osc.start(audioCtx.currentTime + delay);
    osc.stop(audioCtx.currentTime + delay + duration);
  } catch (e) {
    console.warn("Synthesizer note error:", e);
  }
}

function startMusicBoxLullaby() {
  if (musicBoxInterval) return;
  initAudioEngine();
  let chordIdx = 0;
  let noteStep = 0;

  musicBoxInterval = setInterval(() => {
    if (isMuted || !isMusicPlaying) return;
    const currentChord = musicBoxChords[chordIdx];
    const note = currentChord[noteStep % currentChord.length];
    playSynthesizedNote(note);

    noteStep++;
    if (noteStep % 4 === 0) {
      chordIdx = (chordIdx + 1) % musicBoxChords.length;
    }
  }, 480);
}

function stopMusicBoxLullaby() {
  if (musicBoxInterval) {
    clearInterval(musicBoxInterval);
    musicBoxInterval = null;
  }
}

// Sparkle Chime Fanfare for Candle Blowout
function playSparkleFanfare() {
  initAudioEngine();
  if (!audioCtx) return;
  const arpeggio = [523.25, 659.25, 783.99, 1046.50, 1318.51, 1567.98];
  arpeggio.forEach((freq, idx) => {
    playSynthesizedNote(freq, idx * 0.12, 1.8);
  });
}

function playBGM() {
  initAudioEngine();
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume();
  }

  isMusicPlaying = true;
  vinylRecord.classList.add("vinyl-spinning");
  spawnMusicNotes();

  if (bgAudio) {
    bgAudio.volume = 0.55;
    const playPromise = bgAudio.play();
    if (playPromise !== undefined) {
      playPromise.catch((err) => {
        console.log("bg-music.mp3 playback note:", err.message);
        startMusicBoxLullaby();
      });
    }
  } else {
    startMusicBoxLullaby();
  }
}

function pauseBGM() {
  isMusicPlaying = false;
  vinylRecord.classList.remove("vinyl-spinning");
  stopMusicNotes();

  if (bgAudio && !bgAudio.paused) {
    bgAudio.pause();
  }
  stopMusicBoxLullaby();
}

function toggleBGM() {
  if (isMusicPlaying) {
    pauseBGM();
    vinylStatusTooltip.innerText = "Music Paused (Click to play 💕)";
  } else {
    playBGM();
    vinylStatusTooltip.innerText = "Playing Our Song (Click to pause 🎶)";
  }
}

/* Floating Music Notes Animation around Vinyl */
let notesInterval = null;
function spawnMusicNotes() {
  if (notesInterval) return;
  const symbols = ["♪", "♫", "💖", "✨", "🎵"];
  notesInterval = setInterval(() => {
    if (!isMusicPlaying) return;
    const note = document.createElement("span");
    note.className = "note-bubble";
    note.innerText = symbols[Math.floor(Math.random() * symbols.length)];
    note.style.left = `${Math.random() * 40 - 20}px`;
    note.style.top = `${Math.random() * 20 - 10}px`;
    musicNoteContainer.appendChild(note);

    setTimeout(() => {
      note.remove();
    }, 2500);
  }, 750);
}

function stopMusicNotes() {
  if (notesInterval) {
    clearInterval(notesInterval);
    notesInterval = null;
  }
}

/* ===================================================================
   AMBIENT BACKGROUND PARTICLES
   =================================================================== */

function initAmbientBackground() {
  const container = document.getElementById("ambient-particles-container");
  if (!container) return;

  const particleIcons = ["💕", "✨", "🌸", "💌", "✈️", "💖", "⭐", "👑"];
  const particleCount = 22;

  for (let i = 0; i < particleCount; i++) {
    const el = document.createElement("div");
    el.className = "floating-particle";
    el.innerText = particleIcons[Math.floor(Math.random() * particleIcons.length)];
    el.style.left = `${Math.random() * 100}%`;
    el.style.fontSize = `${Math.random() * 14 + 14}px`;
    el.style.animationDuration = `${Math.random() * 12 + 10}s`;
    el.style.animationDelay = `${Math.random() * 10}s`;
    container.appendChild(el);
  }
}

/* ===================================================================
   SECTION 1: FACETIME ENTRY OVERLAY & HERO INITIALIZATION
   =================================================================== */

function populateConfigUI() {
  // Update Call Overlay
  document.getElementById("incoming-caller-name").innerText = `Incoming Birthday Call for ${CONFIG.recipientName} 💕`;
  document.getElementById("incoming-call-status").innerText = `Connecting across the miles (${CONFIG.myCity} ✈️ ${CONFIG.herCity})...`;
  
  // Hero Section
  document.getElementById("hero-tagline").innerText = CONFIG.heroTagline;
  document.getElementById("hero-title").innerText = CONFIG.heroTitle;
  document.getElementById("hero-subtitle").innerText = CONFIG.heroSubtitle;

  // Bridge Card
  document.getElementById("bridge-my-city").innerText = CONFIG.myCity;
  document.getElementById("bridge-her-city").innerText = CONFIG.herCity;
  document.getElementById("bridge-distance").innerText = CONFIG.distance;
  
  // Live Clocks
  updateBridgeClocks();
  setInterval(updateBridgeClocks, 1000);

  // Gallery
  renderGalleryCards();

  // Envelopes
  renderEnvelopes();

  // Grand Finale
  initGrandFinale();
}

function updateBridgeClocks() {
  const now = new Date();
  const utc = now.getTime() + (now.getTimezoneOffset() * 60000);

  const getCityTime = (offsetHours) => {
    const cityDate = new Date(utc + (3600000 * offsetHours));
    let hours = cityDate.getHours();
    const mins = cityDate.getMinutes();
    const ampm = hours >= 12 ? 'PM' : 'AM';
    hours = hours % 12;
    hours = hours ? hours : 12;
    const formattedMins = mins < 10 ? '0' + mins : mins;
    return `${hours}:${formattedMins} ${ampm}`;
  };

  const myTimeEl = document.getElementById("my-city-time");
  const herTimeEl = document.getElementById("her-city-time");
  if (myTimeEl) myTimeEl.innerText = getCityTime(CONFIG.myTimezoneOffset); // Mumbai (IST, UTC+5.5)
  if (herTimeEl) herTimeEl.innerText = getCityTime(CONFIG.herTimezoneOffset); // Hyderabad (IST, UTC+5.5)
}

// Accept Call Handler
const acceptCallBtn = document.getElementById("accept-call-btn");
const declineCallBtn = document.getElementById("decline-call-btn");
const callOverlay = document.getElementById("incoming-call-overlay");

if (acceptCallBtn) {
  acceptCallBtn.addEventListener("click", () => {
    // Confetti burst
    if (typeof confetti === "function") {
      confetti({
        particleCount: 90,
        spread: 80,
        origin: { y: 0.6 },
        colors: ["#FF758F", "#FFB3C6", "#FFE5EC", "#FFF3B0", "#E8D7F1"]
      });
    }

    // Play BGM
    playBGM();

    // Smoothly dissolve overlay
    callOverlay.style.transition = "opacity 0.8s ease, transform 0.8s ease";
    callOverlay.style.opacity = "0";
    callOverlay.style.transform = "scale(0.95)";

    setTimeout(() => {
      callOverlay.style.display = "none";
      // Show floating vinyl
      const vinylWrapper = document.getElementById("vinyl-player-widget");
      if (vinylWrapper) {
        vinylWrapper.classList.remove("hidden");
        vinylWrapper.style.opacity = "1";
      }
    }, 800);
  });
}

// Playful Decline Call Button (dodges or shows cute alert)
if (declineCallBtn) {
  const playfulPhrases = [
    "No declining on your birthday, Hanuu! 😜",
    "Hey! That button is disabled today 💕",
    "Nope! You can't escape my love 🥰",
    "Nice try cutie! Accept the call 📞"
  ];
  let phraseIdx = 0;

  declineCallBtn.addEventListener("mouseenter", () => {
    const x = (Math.random() - 0.5) * 80;
    const y = (Math.random() - 0.5) * 40;
    declineCallBtn.style.transform = `translate(${x}px, ${y}px)`;
  });

  declineCallBtn.addEventListener("click", () => {
    alert(playfulPhrases[phraseIdx % playfulPhrases.length]);
    phraseIdx++;
  });
}

// Send Paper Plane Hug Button in Bridge Card
const sendHugBtn = document.getElementById("send-hug-btn");
if (sendHugBtn) {
  sendHugBtn.addEventListener("click", () => {
    const plane = document.getElementById("bridge-airplane");
    if (plane) {
      plane.style.transition = "transform 1.8s cubic-bezier(0.2, 0.8, 0.2, 1)";
      plane.style.transform = "translate(240px, -40px) rotate(15deg) scale(1.3)";
      
      if (typeof confetti === "function") {
        confetti({
          particleCount: 40,
          spread: 60,
          origin: { x: 0.5, y: 0.4 },
          colors: ["#FF758F", "#FFB3C6", "#FFF0F3"]
        });
      }

      setTimeout(() => {
        plane.style.transition = "transform 1s ease";
        plane.style.transform = "translate(0, 0) scale(1)";
      }, 2000);
    }
  });
}

/* ===================================================================
   SECTION 2: VIDEO CALL & MOMENTS SCRAPBOOK
   =================================================================== */

function renderGalleryCards() {
  const grid = document.getElementById("gallery-grid");
  if (!grid) return;
  grid.innerHTML = "";

  const rotations = ["-rotate-1", "rotate-2", "-rotate-2", "rotate-1", "-rotate-1", "rotate-2"];
  const washiTapes = ["washi-tape-mint", "washi-tape-buttercup", "washi-tape-lavender", "", "washi-tape-mint", "washi-tape-buttercup"];

  CONFIG.calls.forEach((item, index) => {
    const rot = rotations[index % rotations.length];
    const tapeClass = washiTapes[index % washiTapes.length];

    const card = document.createElement("div");
    card.className = `facetime-card p-4 relative cursor-pointer transform ${rot}`;
    card.onclick = () => openPhotoModal(item);

    card.innerHTML = `
      <!-- Washi tape at top -->
      <div class="washi-tape ${tapeClass}" style="top: -10px; left: 50%; transform: translateX(-50%) rotate(${index % 2 === 0 ? '-3deg' : '4deg'});"></div>

      <!-- FaceTime window header -->
      <div class="flex items-center justify-between pb-3 px-1 text-xs text-cocoa-light font-semibold">
        <div class="flex items-center space-x-1.5">
          <div class="w-3 h-3 rounded-full bg-red-400"></div>
          <div class="w-3 h-3 rounded-full bg-amber-400"></div>
          <div class="w-3 h-3 rounded-full bg-green-400"></div>
          <span class="ml-2 font-mono text-[11px] text-green-600 flex items-center">
            <span class="w-2 h-2 rounded-full bg-green-500 animate-ping mr-1"></span> LIVE
          </span>
        </div>
        <div class="bg-blush px-2.5 py-0.5 rounded-full text-[11px] font-mono border border-pastelRose/40">
          ⏱️ ${item.duration}
        </div>
        <div class="text-[11px] text-gray-400">1080p HD</div>
      </div>

      <!-- Screenshot container -->
      <div class="relative rounded-xl overflow-hidden bg-cream aspect-[4/3] group shadow-inner">
        <img 
          src="${item.image}" 
          alt="${item.title}" 
          class="w-full h-full object-cover transition duration-500 group-hover:scale-105"
          onerror="this.onerror=null; this.src='${item.fallback}';"
        />

        <!-- Mini call buttons overlay -->
        <div class="absolute bottom-2 inset-x-0 flex justify-center space-x-3 pointer-events-none opacity-80 group-hover:opacity-100 transition">
          <div class="w-7 h-7 rounded-full bg-black/40 backdrop-blur-sm flex items-center justify-center text-xs text-white">🎤</div>
          <div class="w-7 h-7 rounded-full bg-black/40 backdrop-blur-sm flex items-center justify-center text-xs text-white">📹</div>
          <div class="w-7 h-7 rounded-full bg-strawberry backdrop-blur-sm flex items-center justify-center text-xs text-white">❤️</div>
        </div>
      </div>

      <!-- Handwritten memo note underneath -->
      <div class="pt-3 px-1 text-center">
        <h4 class="font-bold text-cocoa text-base leading-snug">${item.title}</h4>
        <p class="font-handwritten text-lg text-strawberry pt-1">${item.shortCaption}</p>
        <span class="inline-block mt-1 text-[11px] text-cocoa-light font-medium bg-softPeach/60 px-2 py-0.5 rounded-full">
          📅 ${item.date}
        </span>
      </div>
    `;

    grid.appendChild(card);
  });
}

// Lightbox Modal
const photoModal = document.getElementById("photo-modal");
let currentHeartCount = 100;

function openPhotoModal(item) {
  if (!photoModal) return;
  document.getElementById("modal-photo-img").src = item.image;
  document.getElementById("modal-photo-img").onerror = function() {
    this.onerror = null;
    this.src = item.fallback;
  };

  document.getElementById("modal-photo-title").innerText = item.title;
  document.getElementById("modal-photo-time").innerText = `${item.duration} • ${item.date}`;
  document.getElementById("modal-photo-story").innerText = item.fullStory;
  document.getElementById("modal-heart-count").innerText = `${currentHeartCount} Hugs Sent`;

  photoModal.classList.remove("hidden");
  photoModal.classList.add("flex");
}

function closePhotoModal() {
  if (!photoModal) return;
  photoModal.classList.add("hidden");
  photoModal.classList.remove("flex");
}

function sendModalHeart() {
  currentHeartCount += 5;
  const countEl = document.getElementById("modal-heart-count");
  if (countEl) {
    countEl.innerText = `${currentHeartCount} Hugs Sent`;
    countEl.classList.add("heart-pop");
    setTimeout(() => countEl.classList.remove("heart-pop"), 300);
  }
  if (typeof confetti === "function") {
    confetti({
      particleCount: 20,
      spread: 45,
      origin: { y: 0.7 },
      colors: ["#FF758F", "#FFB3C6"]
    });
  }
}

/* ===================================================================
   SECTION 3: "LITTLE NOTES ACROSS THE SCREEN" (ENVELOPES)
   =================================================================== */

function renderEnvelopes() {
  const container = document.getElementById("envelopes-grid");
  if (!container) return;
  container.innerHTML = "";

  CONFIG.letters.forEach((letter) => {
    const card = document.createElement("div");
    card.className = "envelope-card";
    card.onclick = () => openLetterModal(letter);

    card.innerHTML = `
      <div class="envelope-wrapper p-6 pt-14 text-center cursor-pointer">
        <div class="envelope-flap"></div>
        <div class="wax-seal" style="background: ${letter.sealColor};">
          <span class="text-xl">💌</span>
        </div>
        
        <div class="bg-white/80 rounded-xl p-4 shadow-sm border border-pastelRose/30">
          <span class="text-xs font-bold uppercase tracking-wider text-strawberry">Airmail Note</span>
          <h3 class="font-handwritten text-2xl font-bold text-cocoa mt-1 leading-snug">
            "${letter.badge}"
          </h3>
          <p class="text-xs text-cocoa-light mt-2 font-medium">Click to unseal & read ✉️</p>
        </div>
      </div>
    `;

    container.appendChild(card);
  });
}

// Letter Modal
const letterModal = document.getElementById("letter-modal");

function openLetterModal(letter) {
  if (!letterModal) return;
  document.getElementById("letter-modal-badge").innerText = letter.badge;
  document.getElementById("letter-modal-title").innerText = letter.title;
  document.getElementById("letter-modal-text").innerText = letter.text;

  letterModal.classList.remove("hidden");
  letterModal.classList.add("flex");

  if (typeof confetti === "function") {
    confetti({
      particleCount: 25,
      spread: 50,
      origin: { y: 0.5 },
      colors: ["#FFCCD5", "#FFF3B0", "#E8D7F1"]
    });
  }
}

function closeLetterModal() {
  if (!letterModal) return;
  letterModal.classList.add("hidden");
  letterModal.classList.remove("flex");
}

/* ===================================================================
   SECTION 4: INTERACTIVE BIRTHDAY CAKE & CANDLE BLOWOUT
   =================================================================== */

const blowButton = document.getElementById("blow-candles-btn");
const micBlowButton = document.getElementById("mic-blow-btn");
const micMeterContainer = document.getElementById("mic-meter-container");
const micMeterFill = document.getElementById("mic-meter-fill");
const micStatusText = document.getElementById("mic-status-text");

function extinguishCandles() {
  if (isCandleBlown) return;
  isCandleBlown = true;

  // Stop mic if running
  stopMicListening();

  // Hide candle flames with animation
  const flames = document.querySelectorAll(".cake-flame");
  flames.forEach((flame) => {
    flame.classList.add("flame-extinguished");

    // Spawn smoke puff
    const rect = flame.getBoundingClientRect();
    const puff = document.createElement("div");
    puff.className = "smoke-puff text-2xl";
    puff.innerText = "💨";
    puff.style.left = `${rect.left + rect.width / 2}px`;
    puff.style.top = `${rect.top}px`;
    document.body.appendChild(puff);
    setTimeout(() => puff.remove(), 2000);
  });

  // Massive celebration confetti cannons
  if (typeof confetti === "function") {
    // Cannon Left
    confetti({
      particleCount: 100,
      angle: 60,
      spread: 75,
      origin: { x: 0, y: 0.65 },
      colors: ["#FF758F", "#FFB3C6", "#FFE5EC", "#FFF3B0", "#D8F3DC"]
    });
    // Cannon Right
    confetti({
      particleCount: 100,
      angle: 120,
      spread: 75,
      origin: { x: 1, y: 0.65 },
      colors: ["#FF758F", "#FFB3C6", "#FFE5EC", "#FFF3B0", "#D8F3DC"]
    });
    // Center heart shower
    setTimeout(() => {
      confetti({
        particleCount: 120,
        spread: 100,
        origin: { y: 0.4 },
        colors: ["#FF758F", "#FFB3C6", "#E8D7F1"]
      });
    }, 400);
  }

  // Play sparkle sound fanfare
  playSparkleFanfare();

  // Update cake section prompt
  const promptEl = document.getElementById("cake-prompt");
  if (promptEl) {
    promptEl.innerHTML = `
      <div class="text-2xl font-bold text-strawberry animate-bounce">
        ✨ Wish Made! Candles Blown Out! ✨
      </div>
      <p class="text-cocoa font-medium mt-1">Scroll down to see your unlocked Grand Birthday Gift, my Ahliya Hanuu! 👇</p>
    `;
  }

  // Unlock Grand Finale section
  unlockGrandFinale();

  // Smooth scroll down to Grand Finale after celebratory pause
  setTimeout(() => {
    const finaleSection = document.getElementById("finale-section");
    if (finaleSection) {
      finaleSection.scrollIntoView({ behavior: "smooth" });
    }
  }, 1200);
}

// Button Blow Handler
if (blowButton) {
  blowButton.addEventListener("click", () => {
    extinguishCandles();
  });
}

// Web Audio API Microphone Blow Detection
if (micBlowButton) {
  micBlowButton.addEventListener("click", async () => {
    if (micStream) {
      stopMicListening();
      return;
    }

    try {
      micStream = await navigator.mediaDevices.getUserMedia({ audio: true, video: false });
      const AudioCtxClass = window.AudioContext || window.webkitAudioContext;
      micAudioContext = new AudioCtxClass();
      const micSource = micAudioContext.createMediaStreamSource(micStream);
      micAnalyser = micAudioContext.createAnalyser();
      micAnalyser.fftSize = 512;
      micSource.connect(micAnalyser);

      micMeterContainer.classList.remove("hidden");
      micBlowButton.innerText = "Listening... Blow into Mic! 💨";
      micBlowButton.classList.add("bg-strawberry", "text-white");

      monitorMicVolume();
    } catch (err) {
      console.warn("Microphone access denied or error:", err);
      alert("Microphone permission was not granted. No worries, you can use the 'Blow Out Candles 🎂' button directly!");
    }
  });
}

function monitorMicVolume() {
  if (!micAnalyser) return;
  const dataArray = new Uint8Array(micAnalyser.frequencyBinCount);

  const check = () => {
    micAnalyser.getByteFrequencyData(dataArray);

    let sum = 0;
    for (let i = 0; i < dataArray.length; i++) {
      sum += dataArray[i];
    }
    const average = sum / dataArray.length;

    // Update live volume meter
    const percentage = Math.min(100, Math.round((average / 80) * 100));
    if (micMeterFill) {
      micMeterFill.style.width = `${percentage}%`;
    }

    // Threshold for blowing sound
    if (average > 55) {
      extinguishCandles();
      return;
    }

    micAnimationId = requestAnimationFrame(check);
  };

  micAnimationId = requestAnimationFrame(check);
}

function stopMicListening() {
  if (micAnimationId) {
    cancelAnimationFrame(micAnimationId);
    micAnimationId = null;
  }
  if (micStream) {
    micStream.getTracks().forEach((track) => track.stop());
    micStream = null;
  }
  if (micAudioContext) {
    micAudioContext.close();
    micAudioContext = null;
  }
  if (micMeterContainer) {
    micMeterContainer.classList.add("hidden");
  }
  if (micBlowButton) {
    micBlowButton.innerText = "Blow with Microphone 🎙️";
    micBlowButton.classList.remove("bg-strawberry", "text-white");
  }
}

/* ===================================================================
   SECTION 5: THE GRAND FINALE — SPECIAL BIRTHDAY VIDEO
   =================================================================== */

function initGrandFinale() {
  const videoEl = document.getElementById("special-birthday-video");
  const videoTheaterTitle = document.getElementById("video-theater-title");
  const finaleHeader = document.getElementById("finale-sweet-header");
  const finalNoteTitle = document.getElementById("final-note-title");
  const finalNoteText = document.getElementById("final-note-text");
  const statsContainer = document.getElementById("finale-stats-grid");

  if (videoTheaterTitle) videoTheaterTitle.innerText = CONFIG.grandFinale.theaterTitle;
  if (finaleHeader) finaleHeader.innerText = CONFIG.grandFinale.sweetHeader;
  if (finalNoteTitle) finalNoteTitle.innerText = CONFIG.grandFinale.finalNoteTitle;
  if (finalNoteText) finalNoteText.innerText = CONFIG.grandFinale.finalNote;

  // Video setup, poster, fallback and coordination with BGM
  if (videoEl) {
    if (CONFIG.grandFinale.videoPoster) {
      videoEl.poster = CONFIG.grandFinale.videoPoster;
    }
    const existingSource = videoEl.querySelector("source");
    if (!existingSource || existingSource.getAttribute("src") !== CONFIG.grandFinale.videoSrc) {
      videoEl.src = CONFIG.grandFinale.videoSrc;
    }

    // Pause BGM when video plays to prevent overlapping audio
    videoEl.addEventListener("play", () => {
      if (isMusicPlaying) {
        pauseBGM();
      }
      const voiceAudio = document.getElementById("voice-note-audio");
      if (voiceAudio && !voiceAudio.paused) {
        voiceAudio.pause();
        const playIcon = document.getElementById("voice-play-icon");
        if (playIcon) playIcon.innerText = "▶";
        const card = document.getElementById("voice-note-container");
        if (card) card.classList.remove("voice-note-playing");
      }
    });

    // Resume BGM when video pauses or finishes
    videoEl.addEventListener("pause", () => {
      if (!videoEl.seeking && !isMusicPlaying) {
        playBGM();
      }
    });

    videoEl.addEventListener("ended", () => {
      if (!isMusicPlaying) {
        playBGM();
      }
    });

    // Graceful fallback only on actual media error (ignore harmless aborts)
    videoEl.addEventListener("error", () => {
      if (videoEl.error && videoEl.error.code === 1) return;
      console.warn("Video load error:", videoEl.error);
      showVideoFallbackPlaceholder();
    });
  }

  // Render Relationship Milestone Badges
  if (statsContainer) {
    statsContainer.innerHTML = "";
    CONFIG.grandFinale.stats.forEach((st) => {
      const pill = document.createElement("div");
      pill.className = "bg-white/80 rounded-2xl p-4 border border-pastelRose/40 shadow-sm text-center";
      pill.innerHTML = `
        <div class="text-2xl font-bold text-strawberry">${st.value}</div>
        <div class="text-xs font-semibold text-cocoa-light uppercase tracking-wider mt-1">${st.label}</div>
      `;
      statsContainer.appendChild(pill);
    });
  }
}

function showVideoFallbackPlaceholder() {
  const container = document.getElementById("video-wrapper");
  if (!container) return;
  container.innerHTML = `
    <div class="p-8 text-center bg-cocoa text-creamy rounded-xl flex flex-col items-center justify-center min-h-[340px]">
      <div class="text-5xl animate-bounce mb-3">🎬💕</div>
      <h3 class="text-xl font-bold text-pastelRose mb-2">Your Special Birthday Video Goes Here!</h3>
      <p class="text-sm text-gray-300 max-w-md mb-4">
        Your browser couldn't stream the video inline right away. Tap below to open or download it directly!
      </p>
      <a href="./media/finalhappybirthdayvideo.mp4" target="_blank" rel="noopener" class="mb-4 bg-strawberry hover:opacity-90 text-white font-bold px-5 py-2 rounded-full text-xs shadow-md transition">
        Open Video Directly 🎬
      </a>
      <div class="flex items-center space-x-2 bg-strawberry/20 text-pastelRose px-4 py-2 rounded-full text-xs border border-strawberry/40">
        <span>✨ Audio coordinates automatically when you play it!</span>
      </div>
    </div>
  `;
}

function unlockGrandFinale() {
  const lockOverlay = document.getElementById("video-lock-overlay");
  if (lockOverlay) {
    lockOverlay.style.transition = "opacity 0.8s ease, transform 0.8s ease";
    lockOverlay.style.opacity = "0";
    lockOverlay.style.transform = "scale(0.95)";
    setTimeout(() => {
      lockOverlay.style.display = "none";
    }, 800);
  }
}

// Discrete "Unlock Anyway" Link Handler
const unlockAnywayBtn = document.getElementById("unlock-anyway-btn");
if (unlockAnywayBtn) {
  unlockAnywayBtn.addEventListener("click", (e) => {
    e.preventDefault();
    extinguishCandles();
  });
}

// Interactive "Send Endless Birthday Hugs" button in finale
const endlessLoveBtn = document.getElementById("send-endless-love-btn");
if (endlessLoveBtn) {
  endlessLoveBtn.addEventListener("click", () => {
    if (typeof confetti === "function") {
      confetti({
        particleCount: 100,
        spread: 100,
        origin: { y: 0.6 },
        colors: ["#FF758F", "#FFB3C6", "#FFE5EC", "#FFF3B0", "#D8F3DC"]
      });
    }

    // Floating heart shower
    for (let i = 0; i < 20; i++) {
      const heart = document.createElement("div");
      heart.className = "floating-particle";
      heart.innerText = "💖";
      heart.style.left = `${Math.random() * 100}%`;
      heart.style.fontSize = `${Math.random() * 24 + 18}px`;
      heart.style.animationDuration = `${Math.random() * 4 + 3}s`;
      document.body.appendChild(heart);
      setTimeout(() => heart.remove(), 4000);
    }
  });
}

/* ===================================================================
   ON WINDOW LOAD
   =================================================================== */


/* ===================================================================
   FEATURE 5: "TAMIM'S VOICE NOTE" (AUDIO PLAYER ENGINE)
   =================================================================== */

function initVoiceNotePlayer() {
  const audio = document.getElementById("voice-note-audio");
  const playBtn = document.getElementById("voice-play-btn");
  const playIcon = document.getElementById("voice-play-icon");
  const timeCurrent = document.getElementById("voice-time-current");
  const timeDuration = document.getElementById("voice-time-duration");
  const waveformContainer = document.getElementById("voice-waveform");
  const card = document.getElementById("voice-note-container");

  if (!audio || !playBtn) return;

  const formatTime = (secs) => {
    if (isNaN(secs) || secs < 0) return "0:00";
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60);
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  // 28 animated waveform bars
  const heights = [14, 22, 35, 18, 28, 42, 26, 16, 32, 45, 38, 20, 24, 40, 48, 30, 18, 36, 42, 28, 15, 32, 44, 25, 18, 30, 22, 16];
  if (waveformContainer && waveformContainer.children.length === 0) {
    heights.forEach((h, index) => {
      const bar = document.createElement("div");
      bar.className = "wave-bar";
      bar.style.height = `${h}px`;
      bar.style.animationDelay = `${(index % 6) * 0.1}s`;
      bar.addEventListener("click", (e) => {
        e.stopPropagation();
        if (audio.duration && !isNaN(audio.duration)) {
          audio.currentTime = (index / heights.length) * audio.duration;
        }
      });
      waveformContainer.appendChild(bar);
    });
  }

  // Update duration on loaded metadata
  audio.addEventListener("loadedmetadata", () => {
    if (timeDuration && !isNaN(audio.duration) && audio.duration > 0) {
      timeDuration.innerText = formatTime(audio.duration);
    }
  });

  // Toggle Play / Pause
  playBtn.addEventListener("click", () => {
    if (audio.paused) {
      // Lower BGM volume smoothly while voice note is playing
      if (bgAudio && !bgAudio.paused) {
        bgAudio.volume = 0.15;
      }
      audio.play().then(() => {
        if (playIcon) playIcon.innerText = "⏸";
        if (card) card.classList.add("voice-note-playing");
      }).catch(err => {
        console.warn("Voice note play error:", err);
      });
    } else {
      audio.pause();
      if (playIcon) playIcon.innerText = "▶";
      if (card) card.classList.remove("voice-note-playing");
      // Restore BGM volume
      if (bgAudio && !bgAudio.paused) {
        bgAudio.volume = 1.0;
      }
    }
  });

  // Time update
  audio.addEventListener("timeupdate", () => {
    if (timeCurrent) timeCurrent.innerText = formatTime(audio.currentTime);
    if (timeDuration && audio.duration && !isNaN(audio.duration)) {
      timeDuration.innerText = formatTime(audio.duration);
    }
    if (waveformContainer && audio.duration) {
      const ratio = audio.currentTime / audio.duration;
      const bars = waveformContainer.children;
      const activeCount = Math.floor(ratio * bars.length);
      for (let i = 0; i < bars.length; i++) {
        if (i <= activeCount) {
          bars[i].classList.add("played");
        } else {
          bars[i].classList.remove("played");
        }
      }
    }
  });

  // On ended
  audio.addEventListener("ended", () => {
    if (playIcon) playIcon.innerText = "▶";
    if (card) card.classList.remove("voice-note-playing");
    if (waveformContainer) {
      Array.from(waveformContainer.children).forEach(b => b.classList.remove("played"));
    }
    if (timeCurrent) timeCurrent.innerText = "0:00";
    if (bgAudio && !bgAudio.paused) {
      bgAudio.volume = 1.0;
    }
  });
}

/* ===================================================================
   FEATURE 7: INTERACTIVE TOUCH & MOUSE PARTICLE TRAIL
   =================================================================== */

function initTouchParticleTrail() {
  const emojis = ["✨", "🌸", "💖", "💕", "🤍", "⭐", "🎀"];
  let lastSpawn = 0;
  const throttleMs = 45;

  const spawnParticle = (x, y) => {
    const now = Date.now();
    if (now - lastSpawn < throttleMs) return;
    lastSpawn = now;

    const p = document.createElement("span");
    p.className = "touch-particle";
    p.innerText = emojis[Math.floor(Math.random() * emojis.length)];

    const dx = (Math.random() - 0.5) * 36;
    const rot = (Math.random() - 0.5) * 36;
    p.style.setProperty("--dx", `${dx}px`);
    p.style.setProperty("--rot", `${rot}deg`);
    p.style.left = `${x}px`;
    p.style.top = `${y}px`;

    document.body.appendChild(p);

    p.addEventListener("animationend", () => {
      p.remove();
    });
    setTimeout(() => {
      if (p.parentNode) p.remove();
    }, 950);
  };

  // Pointer move (handles mouse & pen cleanly)
  window.addEventListener("pointermove", (e) => {
    spawnParticle(e.clientX, e.clientY);
  }, { passive: true });

  // Touch move for mobile devices
  window.addEventListener("touchmove", (e) => {
    if (e.touches && e.touches[0]) {
      spawnParticle(e.touches[0].clientX, e.touches[0].clientY);
    }
  }, { passive: true });
}


/* ===================================================================
   COUNTDOWN TO 3RD DECEMBER (HER BIRTHDAY)
   =================================================================== */

function updateBirthdayCountdown() {
  const countdownEl = document.getElementById("birthday-countdown-text");
  if (!countdownEl) return;

  const now = new Date();
  const currentYear = now.getFullYear();
  let target = new Date(currentYear, 11, 3, 0, 0, 0); // Dec 3 (month index 11)

  const diff = target.getTime() - now.getTime();

  // If today is Dec 3 (within 24 hours)
  if (diff <= 0 && diff > -86400000) {
    countdownEl.innerText = "🎉 TODAY IS 3RD DEC! HAPPY BIRTHDAY HANUU, MY AHLIYA! 👑✨";
    return;
  }

  // If Dec 3 is passed this year
  if (diff < -86400000) {
    target = new Date(currentYear + 1, 11, 3, 0, 0, 0);
  }

  const remaining = target.getTime() - now.getTime();
  const days = Math.floor(remaining / (1000 * 60 * 60 * 24));
  const hours = Math.floor((remaining % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const mins = Math.floor((remaining % (1000 * 60 * 60)) / (1000 * 60));
  const secs = Math.floor((remaining % (1000 * 60)) / 1000);

  countdownEl.innerText = `${days}d ${hours}h ${mins}m ${secs}s until 3rd Dec! 💕`;
}

window.addEventListener("DOMContentLoaded", () => {
  initAmbientBackground();
  populateConfigUI();
  updateBirthdayCountdown();
  setInterval(updateBirthdayCountdown, 1000);
  initVoiceNotePlayer();
  initTouchParticleTrail();
});
