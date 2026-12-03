// ============================================================
// QUIZ CONTENT
// Edit this file to change the types, questions, or answers.
// Read DESIGN.md before you add questions.
// ============================================================

// How many questions each person gets. The app picks them at random
// from QUESTIONS, so two people (or two attempts) see different sets.
const QUESTIONS_PER_QUIZ = 12;

// If the top two types are within DECIDER_MARGIN points after the main questions,
// the quiz asks up to MAX_DECIDERS quick "this or that" questions between those two.
// Each pick is worth DECIDER_POINTS. In tools/simulate.js this setting gives the
// same result on a retake about 71% of the time (93% for students with a clear
// type), with about 14 questions on average. The old 16-question version: 65%.
const MAX_DECIDERS = 4;
const DECIDER_MARGIN = 6;
const DECIDER_POINTS = 2;

// The four entrepreneur types.
// The four types are the same as in the Leangap application. The text here is a
// longer, more personal version that keeps the same meaning. Results are written to
// hype people up, teach them something about their skills, and make them want to share.
// "tagline", "description", "skills", "onTeam", and "watchOut" are shown on the result screen.
// "teamLine" finishes the sentence "A ... who ..." in the team section.
// "trait" is the hidden trait the quiz measures for this type.
// The result screen shows it as "What the hat noticed".
// "famous" lists well-known entrepreneurs who fit this type. Each gets a slide in
// the result's carousel, with photos; the first slide shown is picked at random.
// "club" is a longer list of names only. The result shows 8 of them at random,
// drifting sideways under "Also in your club".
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
    club: ["Ralph Lauren", "Estée Lauder", "Rihanna", "Giorgio Armani", "Yves Saint Laurent", "Oprah Winfrey", "Richard Branson", "Tory Burch", "Diane von Furstenberg", "Kevin Systrom", "Emily Weiss", "Jony Ive"],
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
    club: ["Jeff Bezos", "Melanie Perkins", "Reed Hastings", "Whitney Wolfe Herd", "Anita Roddick", "Tony Hsieh", "Jessica Alba", "Daniel Ek", "Ingvar Kamprad", "Arianna Huffington", "Evan Spiegel", "Stewart Butterfield"],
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
    club: ["Bill Gates", "Mark Zuckerberg", "Larry Page", "Sergey Brin", "Yvon Chouinard", "Soichiro Honda", "Nikola Tesla", "The Wright brothers", "Palmer Luckey", "Garrett Morgan", "Margaret Knight", "Akio Morita"],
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
    club: ["Sam Walton", "Jack Ma", "Andrew Carnegie", "John D. Rockefeller", "Michael Bloomberg", "Mark Cuban", "Lorenzo Zambrano", "Daymond John", "Masayoshi Son", "J. P. Morgan", "Robert F. Smith", "Ricardo Salinas Pliego"],
  },
};

// QUESTION POOL
// Each quiz shows QUESTIONS_PER_QUIZ of these. The app prefers questions this
// browser has not seen yet, so retakes get fresh ones (see pickQuestions in app.js).
// Each answer has "scores": points it gives to one or more types.
// 2 = main signal. 1 = secondary signal, only for neighbors on Holland's
// hexagon: builder-brain, brain-brander, brain-bizdev, bizdev-builder.
// The person never sees the scores. Run tools/check_questions.js after any change.
const QUESTIONS = [
  {
    id: "q01",
    text: "You find an old locked box in a relative's attic. What do you do first?",
    answers: [
      { text: "Study the lock until you understand how it opens.", scores: { builder: 2, brain: 1 } },
      { text: "Ask the family who it belonged to and what their story was.", scores: { brain: 2 } },
      { text: "Imagine what could be inside. It already feels like the start of a movie.", scores: { brander: 2 } },
      { text: "Picture who would trade you something great for it.", scores: { bizdev: 2 } },
    ],
  },
  {
    id: "q02",
    text: "Pick a place to spend a quiet hour.",
    answers: [
      { text: "A workshop full of half-finished projects.", scores: { builder: 2 } },
      { text: "A busy café full of overheard conversations.", scores: { brain: 2, brander: 1 } },
      { text: "A gallery or a small record store.", scores: { brander: 2 } },
      { text: "A rooftop where you can see the whole city at once.", scores: { bizdev: 2 } },
    ],
  },
  {
    id: "q03",
    text: "Which sound do you like most?",
    answers: [
      { text: "The click of two parts fitting perfectly.", scores: { builder: 2 } },
      { text: "A crowd going quiet just before something starts.", scores: { brander: 2 } },
      { text: "A friend saying, \"Wait, tell me more.\"", scores: { brain: 2 } },
      { text: "The final whistle when your team is ahead.", scores: { bizdev: 2 } },
    ],
  },
  {
    id: "q04",
    text: "Someone gives you a blank notebook. One year later, what is in it?",
    answers: [
      { text: "Sketches, song lyrics, and possible names for things.", scores: { brander: 2 } },
      { text: "Quotes from friends you did not want to forget.", scores: { brain: 2 } },
      { text: "Diagrams, measurements, and crossed-out drawings.", scores: { builder: 2 } },
      { text: "Rankings of everything, from pizza places to bus routes.", scores: { bizdev: 2 } },
    ],
  },
  {
    id: "q05",
    text: "Choose a superpower.",
    answers: [
      { text: "Make any object you can imagine appear.", scores: { builder: 2 } },
      { text: "Know what anyone is really thinking.", scores: { brain: 2 } },
      { text: "Make anyone remember you forever.", scores: { brander: 2 } },
      { text: "See exactly five years ahead.", scores: { bizdev: 2 } },
    ],
  },
  {
    id: "q06",
    text: "A friend is upset. What do you naturally do?",
    answers: [
      { text: "Ask questions until you understand what is really wrong.", scores: { brain: 2 } },
      { text: "Deal with the thing that is causing the problem.", scores: { builder: 2, bizdev: 1 } },
      { text: "Change the mood. Music, a joke, a walk.", scores: { brander: 2, brain: 1 } },
      { text: "Help them decide what to do next.", scores: { bizdev: 2 } },
    ],
  },
  {
    id: "q07",
    text: "Which kind of game pulls you in the most?",
    answers: [
      { text: "A sandbox with blocks, circuits, and machines.", scores: { builder: 2 } },
      { text: "A strategy game where you grow an empire.", scores: { bizdev: 2 } },
      { text: "A party game about guessing what others think.", scores: { brain: 2 } },
      { text: "A game where you dress up a character and their world.", scores: { brander: 2 } },
    ],
  },
  {
    id: "q08",
    text: "Pick the animal you feel closest to.",
    answers: [
      { text: "A beaver. Always at work on its dam.", scores: { builder: 2 } },
      { text: "A dolphin. Curious, and always in a group.", scores: { brain: 2 } },
      { text: "An octopus. Changes its color to fit any scene.", scores: { brander: 2 } },
      { text: "A wolf. Leads the pack to the best ground.", scores: { bizdev: 2 } },
    ],
  },
  {
    id: "q09",
    text: "Pick a word.",
    answers: [
      { text: "\"Why?\"", scores: { brain: 2 } },
      { text: "\"Next.\"", scores: { bizdev: 2 } },
      { text: "\"Works!\"", scores: { builder: 2 } },
      { text: "\"Wow.\"", scores: { brander: 2 } },
    ],
  },
  {
    id: "q10",
    text: "You arrive alone in a new city for one day. What is the first thing you do?",
    answers: [
      { text: "Ask a local where they actually go.", scores: { brain: 2 } },
      { text: "Take photos of the streets, signs, and colors.", scores: { brander: 2 } },
      { text: "Figure out how the metro system works.", scores: { builder: 2, bizdev: 1 } },
      { text: "Squeeze ten sights into one day, and pull it off.", scores: { bizdev: 2 } },
    ],
  },
  {
    id: "q11",
    text: "Which mistake bothers you the most?",
    answers: [
      { text: "Something that looks ugly or confusing.", scores: { brander: 2 } },
      { text: "Something that breaks after a week.", scores: { builder: 2 } },
      { text: "Something nobody actually wanted.", scores: { brain: 2, bizdev: 1 } },
      { text: "Something that lost to a rival that was worse.", scores: { bizdev: 2 } },
    ],
  },
  {
    id: "q12",
    text: "In a group photo with your friends, which one are you?",
    answers: [
      { text: "The one who picked the spot and the angle.", scores: { brander: 2 } },
      { text: "The one in the middle, talking to everyone.", scores: { brain: 2, brander: 1 } },
      { text: "The one who rigged the phone to take it.", scores: { builder: 2 } },
      { text: "The one who got all twelve people there.", scores: { bizdev: 2 } },
    ],
  },
  {
    id: "q13",
    text: "Pick a gift.",
    answers: [
      { text: "A kit of parts to put together from scratch.", scores: { builder: 2 } },
      { text: "Tickets to a festival.", scores: { brander: 2 } },
      { text: "Dinner with a fascinating stranger.", scores: { brain: 2 } },
      { text: "A course that could open a door next year.", scores: { bizdev: 2, builder: 1 } },
    ],
  },
  {
    id: "q14",
    text: "Which moment feels the most satisfying?",
    answers: [
      { text: "Getting a yes after everyone said no at first.", scores: { bizdev: 2 } },
      { text: "Seeing someone use a thing you made.", scores: { builder: 2 } },
      { text: "Hearing someone repeat a phrase you invented.", scores: { brander: 2 } },
      { text: "Guessing what someone will say before they say it.", scores: { brain: 2 } },
    ],
  },
  {
    id: "q15",
    text: "Two friends disagree. What should end the argument?",
    answers: [
      { text: "A test. Try it and see who is right.", scores: { builder: 2, brain: 1 } },
      { text: "Both of them feeling truly heard.", scores: { brain: 2 } },
      { text: "A moment that makes them both laugh.", scores: { brander: 2 } },
      { text: "Whatever gets the best result for both.", scores: { bizdev: 2 } },
    ],
  },
  {
    id: "q16",
    text: "If you were part of a ship, which part would you be?",
    answers: [
      { text: "The engine room.", scores: { builder: 2 } },
      { text: "The flag and the sails.", scores: { brander: 2 } },
      { text: "The lookout at the top of the mast.", scores: { brain: 2 } },
      { text: "The captain's wheel.", scores: { bizdev: 2 } },
    ],
  },
  {
    id: "q17",
    text: "Your school is holding a fair. Where do you end up?",
    answers: [
      { text: "Painting the banner everyone sees from the street.", scores: { brander: 2 } },
      { text: "Asking classmates which stand they'd visit first.", scores: { brain: 2 } },
      { text: "Wiring up the lights and the speakers.", scores: { builder: 2 } },
      { text: "Running the stand with the longest line.", scores: { bizdev: 2 } },
    ],
  },
  {
    id: "q18",
    text: "You get a free afternoon and an empty garage. What happens?",
    answers: [
      { text: "You take apart an old bike to see how it works.", scores: { builder: 2 } },
      { text: "It turns into the set for a music video.", scores: { brander: 2 } },
      { text: "Neighbors drop in, and you hear their stories.", scores: { brain: 2 } },
      { text: "You rent the space to a band for the month.", scores: { bizdev: 2 } },
    ],
  },
  {
    id: "q19",
    text: "Which video would you watch to the end?",
    answers: [
      { text: "Someone restoring a rusty old tool until it shines.", scores: { builder: 2 } },
      { text: "How a concert's light show comes together.", scores: { brander: 2 } },
      { text: "Strangers on the street answering one deep question.", scores: { brain: 2 } },
      { text: "How a small shop beat a giant chain.", scores: { bizdev: 2 } },
    ],
  },
  {
    id: "q20",
    text: "Your phone's home screen is mostly...",
    answers: [
      { text: "Photo and music apps, arranged just so.", scores: { brander: 2 } },
      { text: "Group chats, and lots of them.", scores: { brain: 2 } },
      { text: "Tools, emulators, and settings you've tweaked.", scores: { builder: 2 } },
      { text: "Neat folders, with nothing out of place.", scores: { bizdev: 2 } },
    ],
  },
  {
    id: "q21",
    text: "A friend asks for help with their birthday party. You take...",
    answers: [
      { text: "The playlist, the lights, and the vibe.", scores: { brander: 2 } },
      { text: "Finding out what the birthday person secretly wants.", scores: { brain: 2 } },
      { text: "Setting up the projector and the speakers.", scores: { builder: 2 } },
      { text: "Getting everyone to chip in and show up.", scores: { bizdev: 2 } },
    ],
  },
  {
    id: "q22",
    text: "In a group project, which part do you grab first?",
    answers: [
      { text: "The slides. They have to look amazing.", scores: { brander: 2 } },
      { text: "Talking to the folks the project is about.", scores: { brain: 2 } },
      { text: "The model or demo that actually works.", scores: { builder: 2 } },
      { text: "Splitting up the work so nothing gets missed.", scores: { bizdev: 2 } },
    ],
  },
  {
    id: "q23",
    text: "Pick a summer job.",
    answers: [
      { text: "Painting murals for local shops.", scores: { brander: 2 } },
      { text: "Guiding tours and answering visitors' questions.", scores: { brain: 2 } },
      { text: "Repairing bikes at a rental shop.", scores: { builder: 2 } },
      { text: "Running the schedule at a busy summer camp.", scores: { bizdev: 2 } },
    ],
  },
  {
    id: "q24",
    text: "Which compliment would make your week?",
    answers: [
      { text: "\"Your style is so you.\"", scores: { brander: 2 } },
      { text: "\"You really get me.\"", scores: { brain: 2 } },
      { text: "\"How did you even get that to work?\"", scores: { builder: 2 } },
      { text: "\"We only won because of you.\"", scores: { bizdev: 2 } },
    ],
  },
  {
    id: "q25",
    text: "Your class can change one thing about the school. Your first idea?",
    answers: [
      { text: "Cover the dull hallway with a giant mural.", scores: { brander: 2 } },
      { text: "Find out what bugs students most, then decide.", scores: { brain: 2 } },
      { text: "Repair the broken fountain and the wobbly desks.", scores: { builder: 2 } },
      { text: "Get local shops to sponsor something bigger.", scores: { bizdev: 2 } },
    ],
  },
  {
    id: "q26",
    text: "You're stuck in an airport for six hours. What do you do?",
    answers: [
      { text: "Make a short video about the strange day.", scores: { brander: 2 } },
      { text: "End up chatting with a stranger about their life.", scores: { brain: 2 } },
      { text: "Work out how the baggage belts move everything.", scores: { builder: 2 } },
      { text: "Talk your way into the comfiest lounge.", scores: { bizdev: 2 } },
    ],
  },
  {
    id: "q27",
    text: "What do you notice first in a new classroom?",
    answers: [
      { text: "The posters, the light, the overall feel.", scores: { brander: 2 } },
      { text: "Who sits with whom, and who sits alone.", scores: { brain: 2 } },
      { text: "The projector cable that's about to fall out.", scores: { builder: 2 } },
      { text: "Which seat gives you the best view of everything.", scores: { bizdev: 2 } },
    ],
  },
  {
    id: "q28",
    text: "Choose your role at a board game night.",
    answers: [
      { text: "The one who does the voices and sets the mood.", scores: { brander: 2 } },
      { text: "The one who can tell when someone is bluffing.", scores: { brain: 2 } },
      { text: "The one who figures out how the rules really work.", scores: { builder: 2, brain: 1 } },
      { text: "The one who makes the trades and wins.", scores: { bizdev: 2 } },
    ],
  },
  {
    id: "q29",
    text: "Pick a museum room.",
    answers: [
      { text: "Fashion through the decades.", scores: { brander: 2 } },
      { text: "Letters and diaries from ordinary people.", scores: { brain: 2 } },
      { text: "Old engines you can turn by hand.", scores: { builder: 2 } },
      { text: "The rise and fall of great empires.", scores: { bizdev: 2 } },
    ],
  },
  {
    id: "q30",
    text: "A new app gets popular at school. What do you wonder?",
    answers: [
      { text: "Why its sounds and icons feel so catchy.", scores: { brander: 2 } },
      { text: "What makes everyone keep opening it.", scores: { brain: 2 } },
      { text: "How they got it to run so smoothly.", scores: { builder: 2 } },
      { text: "How it went from zero to everyone in a month.", scores: { bizdev: 2 } },
    ],
  },
  {
    id: "q31",
    text: "Pick a dream weekend project.",
    answers: [
      { text: "Recording a song with friends.", scores: { brander: 2 } },
      { text: "Recording your grandparents' stories of their youth.", scores: { brain: 2 } },
      { text: "Turning an old radio into a speaker.", scores: { builder: 2 } },
      { text: "Flipping thrift-store finds for more than you paid.", scores: { bizdev: 2 } },
    ],
  },
  {
    id: "q32",
    text: "Which teacher do you remember most?",
    answers: [
      { text: "The one who made every lesson feel like a show.", scores: { brander: 2 } },
      { text: "The one who asked what you thought, and listened.", scores: { brain: 2 } },
      { text: "The one who let you take things apart in class.", scores: { builder: 2 } },
      { text: "The one who pushed you to aim higher every week.", scores: { bizdev: 2 } },
    ],
  },
  {
    id: "q33",
    text: "Pick a challenge for a school competition.",
    answers: [
      { text: "Create a poster that stops people in their tracks.", scores: { brander: 2 } },
      { text: "Find out what keeps students out of the cafeteria.", scores: { brain: 2, bizdev: 1 } },
      { text: "Make a bridge of popsicle sticks that holds a brick.", scores: { builder: 2 } },
      { text: "Win a mock trade fair against other schools.", scores: { bizdev: 2 } },
    ],
  },
  {
    id: "q34",
    text: "A rainy Sunday. Which sounds best?",
    answers: [
      { text: "Rearranging your room until it feels new.", scores: { brander: 2 } },
      { text: "A long call with a friend you haven't talked to in ages.", scores: { brain: 2 } },
      { text: "Following a video to wire up a tiny robot.", scores: { builder: 2 } },
      { text: "Sorting out the week ahead so Monday feels easy.", scores: { bizdev: 2 } },
    ],
  },
  {
    id: "q35",
    text: "A neighbor's car won't start. What do you do?",
    answers: [
      { text: "Pop the hood to see what you can find.", scores: { builder: 2 } },
      { text: "Ask what happened right before it stopped.", scores: { brain: 2, builder: 1 } },
      { text: "Turn it into a funny story for the group chat.", scores: { brander: 2 } },
      { text: "Find whoever can get them rolling fastest.", scores: { bizdev: 2 } },
    ],
  },
  {
    id: "q36",
    text: "What kind of photo do you take most?",
    answers: [
      { text: "Carefully framed shots of skies and streets.", scores: { brander: 2 } },
      { text: "Candid shots of friends mid-laugh.", scores: { brain: 2 } },
      { text: "Close-ups of how things are put together.", scores: { builder: 2 } },
      { text: "Screenshots of things you want to act on later.", scores: { bizdev: 2 } },
    ],
  },
  {
    id: "q37",
    text: "You get to add one thing to your school. You pick...",
    answers: [
      { text: "A stage for open-mic nights.", scores: { brander: 2 } },
      { text: "A lounge where different groups actually mix.", scores: { brain: 2 } },
      { text: "A workshop with 3D printers and tools.", scores: { builder: 2 } },
      { text: "A student-run café with its own crew and shifts.", scores: { bizdev: 2 } },
    ],
  },
  {
    id: "q38",
    text: "Which kind of puzzle do you enjoy?",
    answers: [
      { text: "Mechanical puzzles you twist and slide apart.", scores: { builder: 2 } },
      { text: "Mysteries where you work out who did it and why.", scores: { brain: 2 } },
      { text: "Word games where the cleverest phrase wins.", scores: { brander: 2 } },
      { text: "Strategy puzzles where every move counts.", scores: { bizdev: 2 } },
    ],
  },
  {
    id: "q39",
    text: "Your friends are bored. What do you suggest?",
    answers: [
      { text: "Shooting a silly short film.", scores: { brander: 2 } },
      { text: "A game of guessing each other's answers.", scores: { brain: 2 } },
      { text: "Putting together a go-kart from spare parts.", scores: { builder: 2 } },
      { text: "A tournament with brackets and a prize.", scores: { bizdev: 2 } },
    ],
  },
  {
    id: "q40",
    text: "Which headline would you most like to be in?",
    answers: [
      { text: "\"Teen's mural becomes the city's most photographed wall\"", scores: { brander: 2 } },
      { text: "\"Student uncovers what keeps young people leaving town\"", scores: { brain: 2 } },
      { text: "\"Teen invents a gadget that saves farmers water\"", scores: { builder: 2 } },
      { text: "\"Teen grows a corner stand into a citywide chain\"", scores: { bizdev: 2 } },
    ],
  },
];

// QUICK DECIDERS ("this or that")
// Asked only when the top two types are close after the main questions.
// Each pair sets two types against each other. The picked side gets DECIDER_POINTS.
// Keep at least 4 pairs for every combination of two types.
const DECIDERS = [
  { id: "d01", answers: [{ text: "Making a room look amazing", type: "brander" }, { text: "Knowing how everyone in it is feeling", type: "brain" }] },
  { id: "d02", answers: [{ text: "Picking the perfect song for the moment", type: "brander" }, { text: "Noticing what's really bothering a friend", type: "brain" }] },
  { id: "d03", answers: [{ text: "Your outfit gets noticed", type: "brander" }, { text: "Your advice gets remembered", type: "brain" }] },
  { id: "d04", answers: [{ text: "Inventing a name for something new", type: "brander" }, { text: "Finding out why people love something old", type: "brain" }] },
  { id: "d05", answers: [{ text: "Choosing how it looks", type: "brander" }, { text: "Figuring out how it works", type: "builder" }] },
  { id: "d06", answers: [{ text: "Filming the video", type: "brander" }, { text: "Rigging the camera", type: "builder" }] },
  { id: "d07", answers: [{ text: "A sketchbook", type: "brander" }, { text: "A toolbox", type: "builder" }] },
  { id: "d08", answers: [{ text: "Fresh paint", type: "brander" }, { text: "Fresh batteries", type: "builder" }] },
  { id: "d09", answers: [{ text: "The idea goes viral", type: "brander" }, { text: "The idea lasts for years", type: "bizdev" }] },
  { id: "d10", answers: [{ text: "Creating the poster", type: "brander" }, { text: "Filling the room", type: "bizdev" }] },
  { id: "d11", answers: [{ text: "Applause", type: "brander" }, { text: "A trophy", type: "bizdev" }] },
  { id: "d12", answers: [{ text: "A bold new look", type: "brander" }, { text: "A smart new deal", type: "bizdev" }] },
  { id: "d13", answers: [{ text: "Asking how people use it", type: "brain" }, { text: "Opening it up to see inside", type: "builder" }] },
  { id: "d14", answers: [{ text: "Interviewing the inventor", type: "brain" }, { text: "Testing the invention", type: "builder" }] },
  { id: "d15", answers: [{ text: "Understanding a person", type: "brain" }, { text: "Understanding a machine", type: "builder" }] },
  { id: "d16", answers: [{ text: "A long talk", type: "brain" }, { text: "A long tinkering session", type: "builder" }] },
  { id: "d17", answers: [{ text: "Knowing what people need", type: "brain" }, { text: "Knowing what comes next", type: "bizdev" }] },
  { id: "d18", answers: [{ text: "Listening to every side", type: "brain" }, { text: "Making the final call", type: "bizdev" }] },
  { id: "d19", answers: [{ text: "Hearing someone's story", type: "brain" }, { text: "Winning someone over", type: "bizdev" }] },
  { id: "d20", answers: [{ text: "A good question", type: "brain" }, { text: "A good move", type: "bizdev" }] },
  { id: "d21", answers: [{ text: "It works perfectly", type: "builder" }, { text: "It's ahead of everyone else", type: "bizdev" }] },
  { id: "d22", answers: [{ text: "Making the prototype", type: "builder" }, { text: "Pitching the prototype", type: "bizdev" }] },
  { id: "d23", answers: [{ text: "A clever fix", type: "builder" }, { text: "A clever shortcut", type: "bizdev" }] },
  { id: "d24", answers: [{ text: "Hands on the controls", type: "builder" }, { text: "Eyes on the scoreboard", type: "bizdev" }] },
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
