// ============================================================
// QUIZ CONTENT
// Edit this file to change the types, questions, or answers.
// Read DESIGN.md before you add questions.
// ============================================================

// How many questions each person gets. The app picks them at random
// from QUESTIONS, so two people (or two attempts) see different sets.
const QUESTIONS_PER_QUIZ = 12;

// The four entrepreneur types.
// The four types are the same as in the Leangap application. The text here is a
// longer, more personal version that keeps the same meaning. Results are written to
// hype people up, teach them something about their skills, and make them want to share.
// "tagline", "description", "skills", "onTeam", and "watchOut" are shown on the result screen.
// "teamLine" finishes the sentence "A ... who ..." in the team section.
// "trait" is the hidden trait the quiz measures for this type.
// The result screen shows it as "What the hat noticed".
// "famous" lists well-known entrepreneurs who fit this type.
// The result screen picks one as the main match and lists the rest.
// Photos: put them in the images folder, named after the entrepreneur:
//   images/coco-chanel-1.jpg  (portrait)
//   images/coco-chanel-2.jpg  (something they made)
//   images/coco-chanel-3.jpg  (something else they made)
// .jpg, .jpeg, .png, and .webp all work. Missing photos are skipped.
// "credit" is shown under the photos. Fill it in if the photo license asks for it.
const TYPES = {
  brander: {
    name: "Brander",
    color: "#a855f7",
    emoji: "🎨",
    tagline: "You make people fall in love with an idea.",
    description:
      "You set the vibe. Branding, graphics, ads, the whole look and feel of the product: that's your territory. You spot trends before they're trends, and you know exactly what makes people stop scrolling. A great product that nobody notices goes nowhere. You're the reason people notice.",
    onTeam:
      "At Leangap, you'd own the brand, the landing page, and the social posts. When your team launches to real customers, your work is the first thing they see.",
    watchOut:
      "You can polish how something looks before anyone has said they want it. Ship a rough version, test it with real people, then make it beautiful.",
    teamLine: "makes people notice the product and care about it",
    trait:
      "You notice how things look, sound, and feel, and you care how other people experience them. You like to express ideas, not only have them.",
    skills: [
      { name: "Taste", why: "You can tell what feels right and what feels off, and say why. Companies hire creative directors for exactly this." },
      { name: "Storytelling", why: "You turn a product into a story people want to repeat. That is what great marketing really is." },
      { name: "Reading a crowd", why: "You sense what people will like before it's popular. Brands pay for trend spotting." },
    ],
    famous: [
      { name: "Coco Chanel", why: "turned her own sense of style into one of the most recognized brands in the world.", credit: "" },
      { name: "Steve Jobs", why: "obsessed over how products looked and felt, down to the box they came in.", credit: "" },
      { name: "Walt Disney", why: "built a company around characters and stories that people fall in love with.", credit: "" },
      { name: "Virgil Abloh", why: "mixed streetwear, art, and luxury fashion into a style that a whole generation copied.", credit: "" },
    ],
  },
  brain: {
    name: "Brain",
    color: "#22c55e",
    emoji: "🔍",
    tagline: "You see what everyone else misses.",
    description:
      "You're the detective of the crew. You chat with people every day, spot trends, and figure out what's really going on. You join groups and clubs just to understand people better. Most startups fail because they build something nobody wants. You're the one who finds out what people truly need before anyone builds anything.",
    onTeam:
      "At Leangap, you'd run the customer interviews and surveys, and tell your team what to build next and what to drop.",
    watchOut:
      "You can keep researching when it's time to decide. Set a date, make the call with what you know, and keep learning as you go.",
    teamLine: "finds out what customers really need",
    trait:
      "You are curious about people and why they do what they do. You ask questions first and look for the real problem behind the obvious one.",
    skills: [
      { name: "Customer discovery", why: "Asking the right questions and hearing the real problem behind the answer. Founders spend years learning this." },
      { name: "Empathy as data", why: "You notice how people feel and why they act. That is the heart of user research." },
      { name: "Pattern spotting", why: "A few conversations in, you see the trend. Analysts get paid to do that." },
    ],
    famous: [
      { name: "Sara Blakely", why: "started Spanx by noticing a problem in her own closet that nobody had solved.", credit: "" },
      { name: "Brian Chesky", why: "lived in Airbnb hosts' homes to learn what they really needed.", credit: "" },
      { name: "Howard Schultz", why: "watched how people used the espresso bars of Milan, then brought that experience to Starbucks.", credit: "" },
      { name: "Madam C. J. Walker", why: "listened to the women around her and built hair-care products for needs others ignored.", credit: "" },
    ],
  },
  builder: {
    name: "Builder",
    color: "#3b82f6",
    emoji: "🛠️",
    tagline: "You turn ideas into real things.",
    description:
      "You're the tech wizard who brings ideas to life. A prototype made of cardboard, an app, a website: you make the idea exist. You want to know how things work, and nothing beats the moment something you built finally works. Without you, a startup is just a pitch.",
    onTeam:
      "At Leangap, you'd build the first prototype and then the product customers pay for, and fix it fast every time they find a problem.",
    watchOut:
      "You may want to keep improving the product instead of showing it. An unfinished version in a customer's hands teaches more than a perfect one on your laptop.",
    teamLine: "turns the idea into a working product",
    trait:
      "You think with your hands. You want to know how things work, and you feel best when something you made actually works.",
    skills: [
      { name: "Prototyping", why: "Making a fast, rough version to test an idea. Almost every great product started this way." },
      { name: "Debugging", why: "When something breaks, you dig in instead of giving up. Engineers do this all day." },
      { name: "Learning by doing", why: "You pick up new tools by trying them. That skill outlasts any single tool." },
    ],
    famous: [
      { name: "Steve Wozniak", why: "designed and built the first Apple computer himself.", credit: "" },
      { name: "James Dyson", why: "made thousands of prototypes before his bagless vacuum finally worked.", credit: "" },
      { name: "Thomas Edison", why: "ran a lab that turned ideas into working inventions, again and again.", credit: "" },
      { name: "Henry Ford", why: "rebuilt how cars were made so that ordinary families could afford one.", credit: "" },
    ],
  },
  bizdev: {
    name: "Business Developer",
    color: "#f59e0b",
    emoji: "📈",
    tagline: "You turn a good idea into a real business.",
    description:
      "You're the project coordinator who keeps everything on track. You use data, math, and logic to watch the money, set goals, and drive sales. While others dream, you ask the questions that matter: what does it cost, what do we charge, how do we get there? That's how a project becomes a company.",
    onTeam:
      "At Leangap, you'd own pricing, sales, and the numbers, and keep your team on track to make real sales by Demo Day.",
    watchOut:
      "You can push for results before the product is ready, or judge ideas only by their numbers. Some of the best ideas look small at first.",
    teamLine: "turns the product into a business that sells",
    trait:
      "You look ahead. You like goals, plans, and progress you can measure, and you naturally think about what something is worth.",
    skills: [
      { name: "Thinking in numbers", why: "You can estimate what something is worth and check it. That is where finance starts." },
      { name: "Persuasion", why: "You can explain why something is a good deal. That is sales, and every founder needs it." },
      { name: "Planning", why: "You break a big goal into steps and deadlines. Whole careers are built on this." },
    ],
    famous: [
      { name: "Warren Buffett", why: "reads the numbers better than almost anyone and knows what a business is really worth.", credit: "" },
      { name: "Carlos Slim", why: "spotted undervalued companies and grew them into one of the largest business groups in Latin America.", credit: "" },
      { name: "Ray Kroc", why: "saw how a small burger stand could become a system, and scaled McDonald's worldwide.", credit: "" },
      { name: "Mary Kay Ash", why: "built a sales network of thousands of women with clear goals and rewards.", credit: "" },
    ],
  },
};

// QUESTION POOL
// Each answer has "scores": points it gives to one or more types.
// 2 = main signal. 1 = secondary signal (a neighboring trait).
// The person never sees the scores.
const QUESTIONS = [
  {
    text: "You find an old locked box in a relative's attic. What do you do first?",
    answers: [
      { text: "Study the lock until you understand how it opens.", scores: { builder: 2, brain: 1 } },
      { text: "Ask the family who it belonged to and what their story was.", scores: { brain: 2 } },
      { text: "Imagine what could be inside. It already feels like the start of a movie.", scores: { brander: 2 } },
      { text: "Wonder what it is worth and who would want it.", scores: { bizdev: 2 } },
    ],
  },
  {
    text: "Pick a place to spend a quiet hour.",
    answers: [
      { text: "A workshop full of half-finished projects.", scores: { builder: 2 } },
      { text: "A busy café where you can watch people.", scores: { brain: 2, brander: 1 } },
      { text: "A gallery or a small record store.", scores: { brander: 2 } },
      { text: "A rooftop where you can see the whole city at once.", scores: { bizdev: 2 } },
    ],
  },
  {
    text: "Which sound do you like most?",
    answers: [
      { text: "The click of two parts fitting perfectly.", scores: { builder: 2 } },
      { text: "A crowd going quiet just before something starts.", scores: { brander: 2 } },
      { text: "A friend saying, \"Wait, tell me more.\"", scores: { brain: 2 } },
      { text: "The ding of a finished task, right on time.", scores: { bizdev: 2, builder: 1 } },
    ],
  },
  {
    text: "Someone gives you a blank notebook. One year later, what is in it?",
    answers: [
      { text: "Sketches, color ideas, and possible names for things.", scores: { brander: 2 } },
      { text: "Things people said that you did not want to forget.", scores: { brain: 2 } },
      { text: "Diagrams, measurements, and crossed-out drawings.", scores: { builder: 2 } },
      { text: "Goals, lists, and lots of checkmarks.", scores: { bizdev: 2 } },
    ],
  },
  {
    text: "Choose a superpower.",
    answers: [
      { text: "Make any object you can imagine appear.", scores: { builder: 2, brander: 1 } },
      { text: "Know what anyone is really thinking.", scores: { brain: 2 } },
      { text: "Make anyone remember you forever.", scores: { brander: 2 } },
      { text: "See exactly five years into the future.", scores: { bizdev: 2 } },
    ],
  },
  {
    text: "A friend is upset. What do you naturally do?",
    answers: [
      { text: "Ask questions until you understand what is really wrong.", scores: { brain: 2 } },
      { text: "Fix the thing that is causing the problem.", scores: { builder: 2 } },
      { text: "Change the mood. Music, a joke, a walk.", scores: { brander: 2, brain: 1 } },
      { text: "Help them decide what to do next.", scores: { bizdev: 2 } },
    ],
  },
  {
    text: "Which kind of game pulls you in the most?",
    answers: [
      { text: "A sandbox where you can build anything.", scores: { builder: 2 } },
      { text: "A strategy game where you manage resources.", scores: { bizdev: 2 } },
      { text: "A party game about guessing what others think.", scores: { brain: 2 } },
      { text: "A game where you design your own character and world.", scores: { brander: 2, builder: 1 } },
    ],
  },
  {
    text: "Pick the animal you feel closest to.",
    answers: [
      { text: "A beaver. Always building something.", scores: { builder: 2 } },
      { text: "A dolphin. Curious, and always in a group.", scores: { brain: 2 } },
      { text: "An octopus. Changes its color to fit any scene.", scores: { brander: 2 } },
      { text: "A wolf. Plans the hunt with the pack.", scores: { bizdev: 2 } },
    ],
  },
  {
    text: "Pick a word.",
    answers: [
      { text: "\"Why?\"", scores: { brain: 2 } },
      { text: "\"Next.\"", scores: { bizdev: 2 } },
      { text: "\"Works!\"", scores: { builder: 2 } },
      { text: "\"Wow.\"", scores: { brander: 2 } },
    ],
  },
  {
    text: "You arrive alone in a new city for one day. What is the first thing you do?",
    answers: [
      { text: "Ask a local where they actually go.", scores: { brain: 2 } },
      { text: "Take photos of the streets, signs, and colors.", scores: { brander: 2 } },
      { text: "Figure out how the metro system works.", scores: { builder: 2, bizdev: 1 } },
      { text: "Make a plan to see as much as possible.", scores: { bizdev: 2 } },
    ],
  },
  {
    text: "Which mistake bothers you the most?",
    answers: [
      { text: "Something that looks ugly or confusing.", scores: { brander: 2 } },
      { text: "Something that breaks after a week.", scores: { builder: 2 } },
      { text: "Something nobody actually wanted.", scores: { brain: 2, bizdev: 1 } },
      { text: "Something that wasted a lot of time.", scores: { bizdev: 2 } },
    ],
  },
  {
    text: "In a group photo with your friends, which one are you?",
    answers: [
      { text: "The one who picked the spot and the angle.", scores: { brander: 2 } },
      { text: "The one in the middle, talking to everyone.", scores: { brain: 2, brander: 1 } },
      { text: "The one who rigged the phone to take it.", scores: { builder: 2 } },
      { text: "The one who got everyone there on time.", scores: { bizdev: 2 } },
    ],
  },
  {
    text: "Pick a gift.",
    answers: [
      { text: "A kit of parts to make something from scratch.", scores: { builder: 2 } },
      { text: "Tickets to a festival.", scores: { brander: 2 } },
      { text: "Dinner with a fascinating stranger.", scores: { brain: 2 } },
      { text: "A class in a skill that will pay off later.", scores: { bizdev: 2, builder: 1 } },
    ],
  },
  {
    text: "Which moment feels the most satisfying?",
    answers: [
      { text: "Checking off the last item on a long list.", scores: { bizdev: 2 } },
      { text: "Seeing someone use a thing you made.", scores: { builder: 2 } },
      { text: "Hearing someone repeat a phrase you invented.", scores: { brander: 2 } },
      { text: "Guessing what someone will say before they say it.", scores: { brain: 2 } },
    ],
  },
  {
    text: "Two friends disagree. What should end the argument?",
    answers: [
      { text: "A test. Try it and see who is right.", scores: { builder: 2, brain: 1 } },
      { text: "Both of them feeling truly heard.", scores: { brain: 2 } },
      { text: "Whoever tells the better story.", scores: { brander: 2, bizdev: 1 } },
      { text: "The facts and the numbers.", scores: { bizdev: 2 } },
    ],
  },
  {
    text: "If you were part of a ship, which part would you be?",
    answers: [
      { text: "The engine.", scores: { builder: 2 } },
      { text: "The flag and the sails.", scores: { brander: 2 } },
      { text: "The lookout at the top of the mast.", scores: { brain: 2 } },
      { text: "The map and the compass.", scores: { bizdev: 2 } },
    ],
  },
];

// Tiebreaker. The app asks this only when two or more types tie.
// It shows only the answers for the tied types.
const TIEBREAKER = {
  text: "The hat cannot decide. One last thing: which door do you open?",
  answers: [
    { text: "A door covered in paint and posters.", type: "brander" },
    { text: "A door with voices and laughter behind it.", type: "brain" },
    { text: "A door with the sound of machines behind it.", type: "builder" },
    { text: "A door with a sign that says \"Only for those with a plan.\"", type: "bizdev" },
  ],
};

// Lines the "hat" says while it thinks about the result.
const THINKING_LINES = {
  brander: "Hmm... I see a creative eye. Colors, style, a story to tell...",
  brain: "Interesting... you listen closely. You notice what others miss...",
  builder: "Ah... restless hands. You want to make things real...",
  bizdev: "Oh... a mind that looks ahead. Goals, plans, progress...",
};
