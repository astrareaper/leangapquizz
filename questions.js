// ============================================================
// QUIZ CONTENT
// Edit this file to change the types, questions, or answers.
// You do not need to change app.js or index.html.
// ============================================================

// The four entrepreneur types. Each key ("brander", "brain", ...)
// must match the "type" value on each answer below.
const TYPES = {
  brander: {
    name: "Brander",
    color: "#a855f7",
    emoji: "🎨",
    description:
      "You're all about shaping the product or service vibe with killer branding, graphics, and ads. Your creative flair sets trends and makes the product look and feel just right.",
    strengths: ["Visual storytelling", "Trend spotting", "Ads and social content"],
  },
  brain: {
    name: "Brain",
    color: "#22c55e",
    emoji: "🔍",
    description:
      "You're the detective of the crew, chatting everyday with people and potential customers, spotting trends, and figuring out what's going on. You enjoy joining social groups and clubs to learn what users truly need.",
    strengths: ["Customer interviews", "Research", "Finding real problems"],
  },
  builder: {
    name: "Builder",
    color: "#3b82f6",
    emoji: "🛠️",
    description:
      "You're the tech wizard who brings product ideas to life. Whether it's crafting a physical prototype or coding up an app or website, you're the one making sure the idea becomes reality.",
    strengths: ["Prototyping", "Coding and making", "Solving technical problems"],
  },
  bizdev: {
    name: "Business Developer",
    color: "#f59e0b",
    emoji: "📈",
    description:
      "You're the project coordinator who guards the company's numbers using your skills in data, math, and logic to keep an eye on the finances and drive sales to boost the bottom line.",
    strengths: ["Finance and data", "Sales", "Planning and coordination"],
  },
};

// Main questions. Every question has one answer per type.
// The app shuffles the answer order each time.
const QUESTIONS = [
  {
    text: "Your team just got a new startup idea. What do you do first?",
    answers: [
      { text: "Sketch a logo and imagine how the brand will look.", type: "brander" },
      { text: "Go ask real people if they actually have this problem.", type: "brain" },
      { text: "Start building a rough first version to see if it works.", type: "builder" },
      { text: "Figure out how it will make money and what it will cost.", type: "bizdev" },
    ],
  },
  {
    text: "Pick the school project role you'd volunteer for.",
    answers: [
      { text: "Designing the slides and the poster.", type: "brander" },
      { text: "Running the survey and interviews.", type: "brain" },
      { text: "Making the model, the app, or the experiment.", type: "builder" },
      { text: "Keeping the schedule and the budget on track.", type: "bizdev" },
    ],
  },
  {
    text: "Which compliment would make your day?",
    answers: [
      { text: "\"That looks amazing. How did you make it so cool?\"", type: "brander" },
      { text: "\"You really get people. How did you know that?\"", type: "brain" },
      { text: "\"Wait, you built that yourself?\"", type: "builder" },
      { text: "\"Your plan actually makes sense. The numbers work.\"", type: "bizdev" },
    ],
  },
  {
    text: "You have a free Saturday afternoon. What sounds best?",
    answers: [
      { text: "Editing a video or designing something for fun.", type: "brander" },
      { text: "Hanging out at a club, event, or meetup and talking to new people.", type: "brain" },
      { text: "Taking something apart, coding, or tinkering with a project.", type: "builder" },
      { text: "Playing a strategy game or planning how to grow a side hustle.", type: "bizdev" },
    ],
  },
  {
    text: "Your product launch is next week. What are you most worried about?",
    answers: [
      { text: "Nobody will notice it because the marketing is boring.", type: "brander" },
      { text: "We built something people don't really need.", type: "brain" },
      { text: "Something will break when people start using it.", type: "builder" },
      { text: "We'll run out of money before we make sales.", type: "bizdev" },
    ],
  },
  {
    text: "Which tool would you grab first?",
    answers: [
      { text: "Canva, Figma, or a camera.", type: "brander" },
      { text: "A notebook and a list of people to talk to.", type: "brain" },
      { text: "A laptop with a code editor, or a 3D printer.", type: "builder" },
      { text: "A spreadsheet.", type: "bizdev" },
    ],
  },
  {
    text: "In a group chat about the project, you're usually the one who...",
    answers: [
      { text: "Sends mockups, memes, and \"what if it looked like this?\"", type: "brander" },
      { text: "Shares what a customer said yesterday.", type: "brain" },
      { text: "Posts \"pushed a new version, try it\".", type: "builder" },
      { text: "Asks \"who's doing what, and by when?\"", type: "bizdev" },
    ],
  },
  {
    text: "A big company wants to partner with your startup. Your first thought?",
    answers: [
      { text: "How do we make our brand stand out next to theirs?", type: "brander" },
      { text: "What do their customers think of us?", type: "brain" },
      { text: "Can our product handle that many users?", type: "builder" },
      { text: "What's in the deal for us, and is it worth it?", type: "bizdev" },
    ],
  },
  {
    text: "Which class or subject feels most like \"you\"?",
    answers: [
      { text: "Art, design, or media.", type: "brander" },
      { text: "Psychology, sociology, or anything about people.", type: "brain" },
      { text: "Engineering, computer science, or physics.", type: "builder" },
      { text: "Math, economics, or business.", type: "bizdev" },
    ],
  },
  {
    text: "What kind of success would make you proudest?",
    answers: [
      { text: "People recognize our brand everywhere.", type: "brander" },
      { text: "Customers say we solved a problem they really had.", type: "brain" },
      { text: "Thousands of people use the thing I built.", type: "builder" },
      { text: "We became profitable and kept growing.", type: "bizdev" },
    ],
  },
];

// Tiebreaker. The app asks this only when two or more types tie.
// It shows only the answers for the tied types.
const TIEBREAKER = {
  text: "The hat can't decide. Last question: which one would you rather do for a whole day?",
  answers: [
    { text: "Create the look and voice of a new brand.", type: "brander" },
    { text: "Interview ten strangers about their daily problems.", type: "brain" },
    { text: "Build a working prototype from scratch.", type: "builder" },
    { text: "Close a sale and plan the next quarter's numbers.", type: "bizdev" },
  ],
};

// Lines the "hat" says while it thinks about the result.
const THINKING_LINES = {
  brander: "Hmm... I see a creative eye. Colors, style, a story to tell...",
  brain: "Interesting... you listen closely. You notice what others miss...",
  builder: "Ah... restless hands. You want to make things real...",
  bizdev: "Oh... a sharp mind for numbers and plans. Very sharp...",
};
