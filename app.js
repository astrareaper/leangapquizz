// Quiz logic. Content lives in questions.js.
(function () {
  "use strict";

  const $ = (id) => document.getElementById(id);
  const typeKeys = Object.keys(TYPES);

  let quiz = [];       // questions drawn from the pool for this attempt
  let order = [];      // shuffled answer order per question
  let picks = [];      // chosen answer (with its scores) per question
  let current = 0;
  let tiebreakPick = null;
  let lastResult = null;

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function show(screenId) {
    document.querySelectorAll(".screen").forEach((s) => s.classList.remove("active"));
    $(screenId).classList.add("active");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function start() {
    const n = Math.min(QUESTIONS_PER_QUIZ, QUESTIONS.length);
    quiz = shuffle(QUESTIONS).slice(0, n);
    order = quiz.map((q) => shuffle(q.answers));
    picks = new Array(n).fill(null);
    current = 0;
    tiebreakPick = null;
    show("screen-quiz");
    renderQuestion();
  }

  function renderQuestion(tieTypes) {
    const isTie = Array.isArray(tieTypes);
    const q = isTie ? TIEBREAKER : quiz[current];
    const answers = isTie
      ? shuffle(TIEBREAKER.answers.filter((a) => tieTypes.includes(a.type)))
      : order[current];

    const total = quiz.length;
    $("progress-bar").style.width = (isTie ? 100 : (current / total) * 100) + "%";
    $("q-count").textContent = isTie ? "Tiebreaker" : `Question ${current + 1} of ${total}`;
    $("q-text").textContent = q.text;
    $("btn-back").style.visibility = !isTie && current > 0 ? "visible" : "hidden";

    const box = $("answers");
    box.innerHTML = "";
    answers.forEach((a) => {
      const b = document.createElement("button");
      b.className = "answer";
      b.setAttribute("role", "listitem");
      b.textContent = a.text;
      if (!isTie && picks[current] === a) b.classList.add("picked");
      b.addEventListener("click", () => choose(a, b, isTie));
      box.appendChild(b);
    });
  }

  function choose(answer, btn, isTie) {
    btn.classList.add("picked");
    document.querySelectorAll(".answer").forEach((b) => (b.disabled = true));

    setTimeout(() => {
      if (isTie) {
        tiebreakPick = answer.type;
        finish();
        return;
      }
      picks[current] = answer;
      current++;
      if (current < quiz.length) {
        renderQuestion();
      } else {
        const tied = topTypes(score());
        if (tied.length > 1) renderQuestion(tied);
        else finish();
      }
    }, 250);
  }

  function back() {
    if (current > 0) {
      current--;
      renderQuestion();
    }
  }

  function score() {
    const s = {};
    typeKeys.forEach((k) => (s[k] = 0));
    picks.forEach((a) => {
      if (!a) return;
      for (const k in a.scores) s[k] += a.scores[k];
    });
    return s;
  }

  function topTypes(s) {
    const max = Math.max(...Object.values(s));
    return typeKeys.filter((k) => s[k] === max);
  }

  function finish() {
    const s = score();
    const winner = tiebreakPick || topTypes(s)[0];
    lastResult = { winner, scores: s };

    // Thinking animation: mention the top two types, then reveal.
    const ranked = typeKeys.slice().sort((a, b) => s[b] - s[a]);
    const lines = [
      "Hmm... let me see...",
      THINKING_LINES[ranked[1]],
      THINKING_LINES[winner],
      "I know! You are...",
    ];
    show("screen-thinking");
    let i = 0;
    const el = $("thinking-line");
    el.textContent = lines[0];
    const timer = setInterval(() => {
      i++;
      if (i < lines.length) {
        el.textContent = lines[i];
      } else {
        clearInterval(timer);
        renderResult();
      }
    }, 1300);
  }

  function renderResult() {
    const { winner, scores } = lastResult;
    const t = TYPES[winner];
    const total = Object.values(scores).reduce((x, y) => x + y, 0) || 1;

    const card = $("result-card");
    card.style.setProperty("--c", t.color);
    $("result-emoji").textContent = t.emoji;
    $("result-name").textContent = t.name;
    $("result-desc").textContent = t.description;
    $("result-trait").textContent = t.trait;
    $("result-strengths").innerHTML = "";
    t.strengths.forEach((str) => {
      const li = document.createElement("li");
      li.textContent = str;
      $("result-strengths").appendChild(li);
    });

    const bd = $("breakdown");
    bd.innerHTML = "";
    typeKeys
      .slice()
      .sort((a, b) => scores[b] - scores[a])
      .forEach((k) => {
        const pct = Math.round((scores[k] / total) * 100);
        const row = document.createElement("div");
        row.className = "bar-row";
        row.innerHTML =
          `<span style="color:${TYPES[k].color}">${TYPES[k].name}</span>` +
          `<div class="bar-track"><div class="bar-fill" style="background:${TYPES[k].color}"></div></div>` +
          `<span class="bar-pct">${pct}%</span>`;
        bd.appendChild(row);
        requestAnimationFrame(() =>
          requestAnimationFrame(() => (row.querySelector(".bar-fill").style.width = pct + "%"))
        );
      });

    $("copy-msg").textContent = "";
    show("screen-result");
  }

  function copyResult() {
    const { winner, scores } = lastResult;
    const total = Object.values(scores).reduce((x, y) => x + y, 0) || 1;
    const mix = typeKeys
      .slice()
      .sort((a, b) => scores[b] - scores[a])
      .map((k) => `${TYPES[k].name} ${Math.round((scores[k] / total) * 100)}%`)
      .join(", ");
    const text = `My entrepreneur type is ${TYPES[winner].name}! (${mix}) ${location.href}`;

    const done = () => ($("copy-msg").textContent = "Copied! Paste it anywhere.");
    const fail = () => ($("copy-msg").textContent = text);
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(done, fail);
    } else {
      fail();
    }
  }

  $("btn-start").addEventListener("click", start);
  $("btn-back").addEventListener("click", back);
  $("btn-retake").addEventListener("click", start);
  $("btn-copy").addEventListener("click", copyResult);
})();
