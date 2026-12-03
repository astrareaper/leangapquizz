// Content checks for questions.js. Run: node tools/check_questions.js
// Errors fail the check. Warnings point at answers that may give their type away.
const fs = require("fs");
const path = require("path");
const src = fs.readFileSync(path.join(__dirname, "..", "questions.js"), "utf8");
const ctx = {};
new Function("ctx", src + "\nctx.TYPES=TYPES;ctx.QUESTIONS=QUESTIONS;ctx.DECIDERS=DECIDERS;ctx.N=QUESTIONS_PER_QUIZ;")(ctx);
const { TYPES, QUESTIONS, DECIDERS, N } = ctx;
const K = Object.keys(TYPES);
const NEIGHBORS = new Set(["builder-brain", "brain-brander", "brain-bizdev", "bizdev-builder"]);
const isNeighbor = (a, b) => NEIGHBORS.has(`${a}-${b}`) || NEIGHBORS.has(`${b}-${a}`);
// Words that name a type's job outright. Never allowed.
const BANNED = /\b(brand\w*|build\w*|research\w*|money|sales?|sell\w*|business\w*|customers?|entrepreneur\w*)\b/i;
// Words that hint strongly at one type. Allowed, but keep them rare.
const CUES = {
  brander: /\b(colou?rs?|design\w*|style|stylish|look\w*|logo|aesthetic\w*)\b/i,
  brain: /\b(research|interview\w*|survey\w*|why|people)\b/i,
  builder: /\b(build\w*|fix\w*|engineer\w*|machines?|tools?)\b/i,
  bizdev: /\b(plan\w*|goals?|lists?|numbers?|profit\w*|price\w*|deals?|worth|value)\b/i,
};
let errors = 0, warnings = 0;
const err = (m) => { errors++; console.log("ERROR  " + m); };
const warn = (m) => { warnings++; console.log("warn   " + m); };

const ids = new Set();
const main = {}, sec = {}, cueCount = {}, words = {};
K.forEach((k) => { main[k] = 0; sec[k] = 0; cueCount[k] = 0; words[k] = []; });
QUESTIONS.forEach((q) => {
  if (!q.id || ids.has(q.id)) err(`missing or duplicate id: ${q.id}`);
  ids.add(q.id);
  const mains = q.answers.map((a) => Object.keys(a.scores).find((k) => a.scores[k] === 2));
  if (q.answers.length !== 4 || new Set(mains).size !== 4) err(`${q.id} needs exactly one answer per type`);
  q.answers.forEach((a, i) => {
    const m = mains[i];
    main[m] += 2;
    for (const [k, v] of Object.entries(a.scores)) {
      if (!K.includes(k)) err(`${q.id} unknown type "${k}"`);
      if (v === 1) { sec[k] += 1; if (!isNeighbor(m, k)) err(`${q.id} secondary point ${m}->${k} is not a Holland neighbor`); }
    }
    if (BANNED.test(a.text)) err(`${q.id} banned word: "${a.text}"`);
    if (CUES[m].test(a.text)) { cueCount[m]++; warn(`${q.id} cue word for ${m}: "${a.text}"`); }
    words[m].push(a.text.split(/\s+/).length);
  });
  const lens = q.answers.map((a) => a.text.length);
  if (Math.max(...lens) / Math.min(...lens) > 2.6) warn(`${q.id} answer lengths vary a lot (${Math.min(...lens)}-${Math.max(...lens)} chars)`);
});

const pairCount = {};
DECIDERS.forEach((d) => {
  if (!d.id || ids.has(d.id)) err(`missing or duplicate id: ${d.id}`);
  ids.add(d.id);
  const [a, b] = d.answers.map((x) => x.type);
  if (a === b || !K.includes(a) || !K.includes(b)) err(`${d.id} must set two different types against each other`);
  const key = [a, b].sort().join("-");
  pairCount[key] = (pairCount[key] || 0) + 1;
  d.answers.forEach((x) => BANNED.test(x.text) && err(`${d.id} banned word: "${x.text}"`));
});
for (let i = 0; i < K.length; i++) for (let j = i + 1; j < K.length; j++) {
  const key = [K[i], K[j]].sort().join("-");
  if ((pairCount[key] || 0) < 4) err(`only ${pairCount[key] || 0} deciders for ${key}; need 4`);
}

const same = (o) => new Set(Object.values(o)).size === 1;
if (!same(main)) err(`main points differ by type: ${JSON.stringify(main)}`);
if (Math.max(...Object.values(sec)) - Math.min(...Object.values(sec)) > 2) warn(`secondary points uneven: ${JSON.stringify(sec)}`);
if (QUESTIONS.length < N * 3) warn(`pool has ${QUESTIONS.length} questions; ${N * 3} lets three attempts in a row see no repeats`);
const avg = (a) => (a.reduce((x, y) => x + y, 0) / a.length).toFixed(1);
console.log("\nquestions:", QUESTIONS.length, " deciders:", DECIDERS.length, " per quiz:", N);
console.log("main points:", JSON.stringify(main), " secondary:", JSON.stringify(sec));
console.log("answers with a cue word:", JSON.stringify(cueCount), `(of ${QUESTIONS.length} each)`);
console.log("average words per answer:", JSON.stringify(Object.fromEntries(K.map((k) => [k, avg(words[k])]))));
console.log(`\n${errors} errors, ${warnings} warnings`);
process.exit(errors ? 1 : 0);
