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
    const famous = TYPES[winner].famous || [];
    const match = famous.length ? famous[Math.floor(Math.random() * famous.length)] : null;
    // Scores stay inside the app. The person sees one clear result, not a mix.
    lastResult = { winner, match };

    const lines = [
      "Reading your answers...",
      "Looking for the pattern...",
      THINKING_LINES[winner],
      "Got it. You are...",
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

  function fillList(id, items) {
    const ul = $(id);
    ul.innerHTML = "";
    items.forEach((text) => {
      const li = document.createElement("li");
      li.textContent = text;
      ul.appendChild(li);
    });
  }

  function renderResult() {
    const { winner, match } = lastResult;
    const t = TYPES[winner];

    $("result-emoji").textContent = t.emoji;
    $("result-name").textContent = t.name;
    $("result-tagline").textContent = t.tagline;
    $("result-desc").textContent = t.description;
    $("result-trait").textContent = t.trait;
    const skills = $("result-skills");
    skills.innerHTML = "";
    t.skills.forEach((sk) => {
      const li = document.createElement("li");
      const name = document.createElement("strong");
      name.textContent = sk.name;
      li.append(name, sk.why);
      skills.appendChild(li);
    });
    $("result-team").textContent = t.onTeam;
    $("result-watch").textContent = t.watchOut;

    $("match").style.display = match ? "" : "none";
    if (match) {
      $("match-name").textContent = match.name;
      $("match-name-2").textContent = match.name;
      $("match-why").textContent = match.why;
      showPhotos(match);
      fillList("match-others", t.famous.filter((f) => f !== match).map((f) => f.name));
    }

    // The other three types, shown as the teammates you need. No scores.
    const team = $("team-others");
    team.innerHTML = "";
    typeKeys.filter((k) => k !== winner).forEach((k) => {
      const li = document.createElement("li");
      const icon = document.createElement("span");
      icon.className = "t-emoji";
      icon.setAttribute("aria-hidden", "true");
      icon.textContent = TYPES[k].emoji;
      const text = document.createElement("span");
      const name = document.createElement("strong");
      name.textContent = `A ${TYPES[k].name}`;
      text.append(name, ` who ${TYPES[k].teamLine}.`);
      li.append(icon, text);
      team.appendChild(li);
    });

    const url = encodeURIComponent(quizUrl());
    const msg = encodeURIComponent(shareText() + " " + quizUrl());
    $("share-whatsapp").href = `https://wa.me/?text=${msg}`;
    $("share-facebook").href = `https://www.facebook.com/sharer/sharer.php?u=${url}`;

    $("copy-msg").textContent = "";
    show("screen-result");
  }

  // "Coco Chanel" -> "coco-chanel", "Madam C. J. Walker" -> "madam-c-j-walker"
  function photoName(name) {
    return name
      .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
      .toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  }

  // Loads images/<name>-1, -2, -3 in any common format. Slots with no
  // file are skipped, so the collage works with 0, 1, 2, or 3 photos.
  function showPhotos(match) {
    const box = $("match-photos");
    box.innerHTML = "";
    box.className = "collage";
    $("match-credit").textContent = match.credit || "";
    const base = "images/" + photoName(match.name);
    const exts = ["jpg", "jpeg", "png", "webp"];
    const slots = [1, 2, 3].map((n) => new Promise((resolve) => {
      let i = 0;
      const img = new Image();
      img.alt = n === 1 ? match.name : `Made by ${match.name}`;
      img.onload = () => resolve(img);
      img.onerror = () => (++i < exts.length ? (img.src = `${base}-${n}.${exts[i]}`) : resolve(null));
      img.src = `${base}-${n}.${exts[0]}`;
    }));
    Promise.all(slots).then((imgs) => {
      if (lastResult.match !== match) return; // the person retook the quiz
      const found = imgs.filter(Boolean);
      box.classList.add("n" + found.length);
      found.forEach((img) => box.appendChild(img));
    });
  }

  // Link to the quiz itself, without any #hash or ?query.
  function quizUrl() {
    return location.origin + location.pathname;
  }

  // One short sentence about the result, used by every share option.
  function shareText() {
    const { winner, match } = lastResult;
    const t = TYPES[winner];
    const like = match ? `, like ${match.name}` : "";
    return `I'm a ${t.name}${like}! ${t.emoji} Which kind of entrepreneur are you? Take the quiz and let's see if we'd make a good team:`;
  }

  // Instagram has no web share link. On phones we share a story-sized
  // image through the phone's share menu (Instagram is one of the choices).
  // On computers we download the image so the person can post it.
  async function shareInstagram() {
    if (document.fonts && document.fonts.ready) await document.fonts.ready;
    const canvas = storyImage();
    canvas.toBlob((blob) => {
      if (!blob) return;
      const file = new File([blob], "my-entrepreneur-type.png", { type: "image/png" });
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        navigator
          .share({ files: [file], text: shareText() + " " + quizUrl() })
          .catch(() => {});
        $("copy-msg").textContent = "Pick Instagram in the menu, then post it to your story.";
      } else {
        const a = document.createElement("a");
        a.href = URL.createObjectURL(blob);
        a.download = file.name;
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(a.href), 1000);
        $("copy-msg").textContent = "Image saved. Post it to your Instagram story from your phone.";
      }
    }, "image/png");
  }

  // Draws a 1080 x 1920 story image of the result, in Leangap's colors.
  function storyImage() {
    const { winner, match } = lastResult;
    const t = TYPES[winner];
    const W = 1080, H = 1920;
    const RED = "#dd3048";
    const css = getComputedStyle(document.documentElement);
    const head = css.getPropertyValue("--head").trim() || "Arial, sans-serif";
    const body = css.getPropertyValue("--body").trim() || "Arial, sans-serif";
    const c = document.createElement("canvas");
    c.width = W; c.height = H;
    const x = c.getContext("2d");

    x.fillStyle = "#ffffff";
    x.fillRect(0, 0, W, H);
    x.fillStyle = RED;
    x.fillRect(0, 0, W, 20);

    x.textAlign = "center";
    x.fillStyle = "#000000";
    x.font = `700 54px ${head}`;
    x.fillText("I'm a", W / 2, 400);

    x.font = `190px ${body}`;
    x.fillText(t.emoji, W / 2, 640);

    x.fillStyle = RED;
    let size = 150;
    do { x.font = `800 ${size}px ${head}`; size -= 4; } while (x.measureText(t.name).width > 940 && size > 60);
    x.fillText(t.name, W / 2, 850);

    x.fillStyle = "#000000";
    x.font = `700 58px ${head}`;
    x.fillText(t.tagline, W / 2, 960);

    let y = 1140;
    if (match) {
      x.fillStyle = "#5f5f66";
      x.font = `500 46px ${body}`;
      x.fillText("I think like", W / 2, y);
      x.fillStyle = "#000000";
      x.font = `800 80px ${head}`;
      x.fillText(match.name, W / 2, y + 100);
      y += 230;
    }

    x.fillStyle = "#000000";
    x.font = `400 42px ${body}`;
    wrap(x, t.trait, W / 2, y, 860, 60, 4);

    x.fillStyle = "#f7f7f7";
    x.fillRect(0, H - 330, W, 330);
    x.fillStyle = "#000000";
    x.font = `800 54px ${head}`;
    x.fillText("What kind of entrepreneur are you?", W / 2, H - 205);
    x.fillStyle = RED;
    x.font = `500 38px ${body}`;
    x.fillText(quizUrl().replace(/^https?:\/\//, ""), W / 2, H - 130);
    return c;
  }

  // Writes text over several lines so it fits maxWidth.
  function wrap(ctx, text, cx, y, maxWidth, lineHeight, maxLines) {
    const words = text.split(" ");
    let line = "", lines = 0;
    for (let i = 0; i < words.length; i++) {
      const test = line ? line + " " + words[i] : words[i];
      if (ctx.measureText(test).width > maxWidth && line) {
        ctx.fillText(line, cx, y);
        y += lineHeight; line = words[i];
        if (++lines >= maxLines) return;
      } else {
        line = test;
      }
    }
    if (line) ctx.fillText(line, cx, y);
  }

  function copyResult() {
    const text = `${shareText()} ${quizUrl()}`;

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
  $("share-instagram").addEventListener("click", shareInstagram);
})();
