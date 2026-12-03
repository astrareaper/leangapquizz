// Simulates students taking the quiz twice, to estimate how often a retake gives
// the same result. Run: node tools/simulate.js [path/to/questions.js] [--no-history]
//
// Model: each simulated student has a hidden preference for each type (random
// normal). On each question they pick an answer with a probability that rises with
// how well it matches them (a softmax with sensitivity BETA), plus a fixed
// per-answer pull (ATTRACT_SD) standing in for answers that just sound nicer.
// "Clear" students have a top type well ahead of the second (gap > 0.75);
// "mixed" students have two types almost tied (gap < 0.3). Mixed students
// changing result is expected: they really are a bit of both.
//
// These are model estimates, not data from real students. Use them to compare
// designs. Check them against real retake data once the quiz has been live.
const fs = require("fs");
const path = require("path");
const file = process.argv[2] && !process.argv[2].startsWith("--") ? process.argv[2] : path.join(__dirname, "..", "questions.js");
const useHistory = !process.argv.includes("--no-history");
const ctx = {};
new Function("ctx", fs.readFileSync(file, "utf8") + `
ctx.QUESTIONS=QUESTIONS; ctx.N=QUESTIONS_PER_QUIZ;
ctx.DECIDERS=typeof DECIDERS!=="undefined"?DECIDERS:[];
ctx.MAX=typeof MAX_DECIDERS!=="undefined"?MAX_DECIDERS:0;
ctx.MARGIN=typeof DECIDER_MARGIN!=="undefined"?DECIDER_MARGIN:0;
ctx.PTS=typeof DECIDER_POINTS!=="undefined"?DECIDER_POINTS:0;`)(ctx);
const K = ["brander", "brain", "builder", "bizdev"];
const BETA = 1.0, ATTRACT_SD = 0.3, STUDENTS = 4000, DRAWS = 10;

let seed = 42;
const rnd = () => ((seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648);
const norm = () => { let u = 0, v = 0; while (!u) u = rnd(); while (!v) v = rnd(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); };
const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

// Fixed pull per answer, the same for every student. Results are averaged over
// DRAWS different random pulls, because one draw can favor some answers by chance.
let pull = new Map();
function drawPulls() {
  pull = new Map();
  ctx.QUESTIONS.forEach((q) => q.answers.forEach((a) => pull.set(a, norm() * ATTRACT_SD)));
  ctx.DECIDERS.forEach((d) => d.answers.forEach((a) => pull.set(a, norm() * ATTRACT_SD)));
}

function choose(answers, th, scoresOf) {
  const w = answers.map((a) => { let v = 0; const s = scoresOf(a); for (const k in s) v += (th[k] * s[k]) / 2; return Math.exp(BETA * v + (pull.get(a) || 0)); });
  let r = rnd() * w.reduce((x, y) => x + y, 0);
  for (let i = 0; i < w.length; i++) { r -= w[i]; if (r <= 0) return answers[i]; }
  return answers[answers.length - 1];
}

function pickFresh(pool, n, seen) {
  if (!useHistory) return shuffle(pool).slice(0, n);
  const rank = new Map(seen.map((id, i) => [id, i]));
  const unseen = shuffle(pool.filter((q) => !rank.has(q.id)));
  const old = pool.filter((q) => rank.has(q.id)).sort((a, b) => rank.get(a.id) - rank.get(b.id));
  return unseen.concat(old).slice(0, n);
}

function attempt(th, seen) {
  const s = {}; K.forEach((k) => (s[k] = 0));
  const form = pickFresh(ctx.QUESTIONS, ctx.N, seen);
  form.forEach((q) => { const a = choose(q.answers, th, (x) => x.scores); for (const k in a.scores) s[k] += a.scores[k]; });
  const ids = form;
  let asked = 0; const used = new Set();
  while (asked < ctx.MAX) {
    const [a, b] = K.slice().sort((x, y) => s[y] - s[x]);
    if (s[a] - s[b] > ctx.MARGIN) break;
    const fits = ctx.DECIDERS.filter((d) => { const t = d.answers.map((x) => x.type); return t.includes(a) && t.includes(b) && !used.has(d.id); });
    if (!fits.length) break;
    const d = fits[Math.floor(rnd() * fits.length)]; used.add(d.id);
    const pickA = choose(d.answers, th, (x) => ({ [x.type]: 2 }));
    s[pickA.type] += ctx.PTS; asked++;
  }
  const top = Math.max(...Object.values(s)); const tied = K.filter((k) => s[k] === top);
  const result = tied.length > 1 ? choose(tied.map((k) => ({ k })), th, (x) => ({ [x.k]: 2 })).k : tied[0];
  return { result, ids, length: ctx.N + asked };
}

let same = 0, accurate = 0, clear = [0, 0], mixed = [0, 0], len = 0, overlap = 0;
const TOTAL = STUDENTS * DRAWS;
for (let i = 0; i < TOTAL; i++) {
  if (i % STUDENTS === 0) drawPulls();
  const th = {}; K.forEach((k) => (th[k] = norm()));
  const ranked = K.slice().sort((a, b) => th[b] - th[a]); const gap = th[ranked[0]] - th[ranked[1]];
  const seen = [];
  const r1 = attempt(th, seen); seen.push(...r1.ids.map((q) => q.id));
  const r2 = attempt(th, seen);
  const s = r1.result === r2.result;
  same += s; accurate += r1.result === ranked[0]; len += r1.length;
  overlap += r2.ids.filter((id) => r1.ids.includes(id)).length;
  if (gap > 0.75) { clear[0]++; clear[1] += s; } else if (gap < 0.3) { mixed[0]++; mixed[1] += s; }
}
const pc = (x) => (100 * x).toFixed(0) + "%";
console.log(`file: ${path.relative(process.cwd(), file)}  (${ctx.QUESTIONS.length} questions, ${ctx.DECIDERS.length} deciders, history ${useHistory ? "on" : "off"})`);
console.log(`same result on a retake:      ${pc(same / TOTAL)}`);
console.log(`  students with a clear type: ${pc(clear[1] / clear[0])}   (${pc(clear[0] / TOTAL)} of students)`);
console.log(`  students between two types: ${pc(mixed[1] / mixed[0])}   (${pc(mixed[0] / TOTAL)} of students)`);
console.log(`result = student's true top type: ${pc(accurate / TOTAL)}`);
console.log(`average questions per attempt: ${(len / TOTAL).toFixed(1)}`);
console.log(`repeated questions on the 2nd attempt: ${(overlap / TOTAL).toFixed(1)} of ${ctx.N}`);
