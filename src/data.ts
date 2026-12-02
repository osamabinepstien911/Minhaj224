export type SectionMeta = { id: string; index: string; label: string };

export const SECTIONS: SectionMeta[] = [
  { id: "home", index: "01", label: "HOME" },
  { id: "about", index: "02", label: "ABOUT" },
  { id: "three", index: "03", label: "THREE WORDS" },
  { id: "education", index: "04", label: "EDUCATION" },
  { id: "space", index: "05", label: "INTERESTS" },
  { id: "games", index: "06", label: "GAMING" },
  { id: "media", index: "07", label: "ENTERTAINMENT" },
  { id: "black", index: "08", label: "BLACK" },
  { id: "inspiration", index: "09", label: "INSPIRATION" },
  { id: "thought", index: "10", label: "A THOUGHT" },
  { id: "beyond", index: "11", label: "BEYOND" },
  { id: "contact", index: "12", label: "CONTACT" },
];

export const NAV: SectionMeta[] = [
  { id: "home", index: "01", label: "HOME" },
  { id: "about", index: "02", label: "ABOUT" },
  { id: "space", index: "05", label: "INTERESTS" },
  { id: "education", index: "04", label: "EDUCATION" },
  { id: "beyond", index: "11", label: "BEYOND THE CLASSROOM" },
  { id: "contact", index: "12", label: "CONTACT" },
];

/* ── Identity ─────────────────────────────────────────────────────── */
export const IDENTITY_ROWS: { k: string; v: string }[] = [
  { k: "FULL NAME", v: "MD Minhaj Uddin" },
  { k: "PREFERRED NAME", v: "Minhaj" },
  { k: "PERSONALITY", v: "Introverted" },
  { k: "CURRENT ACADEMIC STATUS", v: "Class XI" },
  { k: "ACADEMIC BATCH", v: "HSC 2028" },
];

export const ABOUT_PARAGRAPHS: string[] = [
  "Hey, I'm Minhaj.",
  "I have a tendency to become unusually obsessed with things that interest me.",
  "I have a fascination with technology, deep space, physics, gaming, and discovering things I don't fully understand yet.",
  "I'm not someone with an impressive list of achievements or an extraordinary story to tell.",
  "I'm simply figuring things out, trying to improve, and occasionally losing an unreasonable amount of time to procrastination.",
];

export const THREE_WORDS: { word: string; cls: string; note: string }[] = [
  {
    word: "UNEMPLOYED.",
    cls: "word-hollow",
    note: "No title. No office. No business card.",
  },
  {
    word: "UNDISCIPLINED.",
    cls: "word-metal",
    note: "Twelve tabs open, zero of them finished.",
  },
  {
    word: "IMPROVING.",
    cls: "word-lit",
    note: "Slowly. On purpose. Mostly.",
  },
];

/* ── Education ────────────────────────────────────────────────────── */
export const EDUCATION = {
  previous: {
    tag: "PREVIOUS INSTITUTION",
    name: "Gangni Pre-Cadet High School",
    place: "Gangni, Meherpur.",
  },
  current: {
    tag: "CURRENT INSTITUTION",
    name: "Rajshahi Cantonment Public School and College",
    place: "",
  },
  level: "Class XI",
  batch: "HSC Batch 2028",
  favoriteSubject: "Physics",
  quote:
    "I'm particularly interested in understanding the universe, physical phenomena, and the science behind things we often take for granted.",
};

/* ── Deep space & physics ─────────────────────────────────────────── */
export const SPACE_TOPICS = [
  "NASA MISSIONS",
  "DEEP-SPACE EXPLORATION",
  "ASTRONOMY",
  "PHYSICS",
  "SCIENTIFIC DISCOVERIES",
];

/* ── Gaming ───────────────────────────────────────────────────────── */
export const GAMES_PLAYED = ["Valorant", "Genshin Impact", "Wuthering Waves"];

export const GAMES_WISHLIST = [
  "Elden Ring",
  "Grand Theft Auto VI",
  "Forza Horizon 6",
  "Red Dead Redemption 2",
  "Ghost of Tsushima",
  "God of War",
  "Cyberpunk 2077",
];

export const ELDEN_RING = {
  title: "ELDEN RING",
  body: "Perhaps the game I'm most fascinated by. Its world design, atmosphere, storytelling, and visuals have always caught my attention. I haven't properly experienced it yet, but it's definitely high on my wishlist.",
};

/* ── Entertainment & music ────────────────────────────────────────── */
export const MEDIA = {
  anime: "One Piece",
  series: "Game of Thrones",
  music: [
    "My Ordinary Life-style music",
    "Anime soundtracks",
    "Atmospheric and memorable music",
  ],
};

/* ── Inspiration ──────────────────────────────────────────────────── */
export const INSPIRATION = [
  {
    tag: "PEOPLE",
    body: "People who express profound ideas and make me reconsider how I understand the world.",
    accent: false,
  },
  {
    tag: "FAMILY",
    body: "The people who inspire me to keep trying and become better.",
    accent: false,
  },
  {
    tag: "FAITH",
    body: "My belief in God and the importance of faith in my life.",
    accent: true,
  },
];

/* ── The quote ────────────────────────────────────────────────────── */
export const QUOTE_CLAUSES = [
  "One day, you will hug your mother for the last time,",
  "hear your father's voice for the last time,",
  "laugh with your friends for the last time,",
  "and look at yourself in the mirror for the last time—",
  "and you won't know it was the last time until there are no more times left.",
];

/* ── Beyond the classroom (deliberately empty) ────────────────────── */
export const BEYOND_CATEGORIES = [
  "Personal interests",
  "Technology experiments",
  "Photography",
  "Creative projects",
  "Future hobbies",
  "Personal discoveries",
];

/* ── Contact placeholders ─────────────────────────────────────────── */
export const SOCIAL_PLACEHOLDERS = [
  { label: "PROFILE 01", value: "Awaiting approved link" },
  { label: "PROFILE 02", value: "Awaiting approved link" },
  { label: "PROFILE 03", value: "Awaiting approved link" },
];
