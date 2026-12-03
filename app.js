// Quiz logic. Content lives in questions.js.
(function () {
  "use strict";

  const $ = (id) => document.getElementById(id);
  const typeKeys = Object.keys(TYPES);

  let quiz = [];          // questions drawn from the pool for this attempt
  let order = [];         // shuffled answer order per question
  let picks = [];         // chosen answer (with its scores) per question
  let current = 0;
  let deciderPicks = [];  // types picked in the quick "this or that" deciders
  let usedDeciders = new Set();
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

  const reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Slides the current question out, draws the next one, and slides it in.
  // Only transform and opacity change, which phones animate cheaply.
  function swapQuestion(draw, goingBack) {
    const stage = $("q-stage");
    const enter = () => {
      draw();
      stage.classList.remove("leaving", "entering", "back");
      if (reduceMotion) return;
      void stage.offsetWidth; // restart the animation
      stage.classList.add("entering");
      if (goingBack) stage.classList.add("back");
      clearTimeout(stage._t);
      stage._t = setTimeout(() => stage.classList.remove("entering", "back"), 700);
    };
    if (reduceMotion || !stage.textContent.trim()) return enter();
    stage.classList.add("leaving");
    setTimeout(enter, 180);
  }

  // ---------- Fresh questions on every retake ----------
  // The browser remembers which questions it has shown (ids only, nothing else).
  // New questions come first; when none are left, the ones seen longest ago return.
  // With 40 questions and 12 per quiz, three attempts in a row share no questions.
  const SEEN_KEY = "leangap-quiz-seen-v1";

  function loadSeen() {
    try { return JSON.parse(localStorage.getItem(SEEN_KEY)) || []; } catch (e) { return []; }
  }

  function markSeen(items) {
    const ids = items.map((q) => q.id);
    const kept = loadSeen().filter((id) => !ids.includes(id)).concat(ids).slice(-300);
    try { localStorage.setItem(SEEN_KEY, JSON.stringify(kept)); } catch (e) { /* private mode: fine */ }
  }

  function pickFresh(pool, n) {
    const rank = new Map(loadSeen().map((id, i) => [id, i]));
    const unseen = shuffle(pool.filter((q) => !rank.has(q.id)));
    const seenOldestFirst = pool.filter((q) => rank.has(q.id)).sort((a, b) => rank.get(a.id) - rank.get(b.id));
    return shuffle(unseen.concat(seenOldestFirst).slice(0, n));
  }

  // ---------- Quiz flow ----------

  function start() {
    const n = Math.min(QUESTIONS_PER_QUIZ, QUESTIONS.length);
    quiz = pickFresh(QUESTIONS, n);
    markSeen(quiz);
    order = quiz.map((q) => shuffle(q.answers));
    picks = new Array(n).fill(null);
    current = 0;
    deciderPicks = [];
    usedDeciders = new Set();
    tiebreakPick = null;
    $("q-text").textContent = "";
    $("answers").innerHTML = "";
    show("screen-quiz");
    swapQuestion(renderQuestion);
  }

  // Draws one question. Every kind of question uses the same neutral buttons.
  function draw({ label, text, answers, progress, canGoBack, picked, onPick }) {
    $("progress-bar").style.width = Math.round(progress * 100) + "%";
    $("q-count").textContent = label;
    $("q-text").textContent = text;
    $("btn-back").style.visibility = canGoBack ? "visible" : "hidden";
    const box = $("answers");
    box.innerHTML = "";
    answers.forEach((a) => {
      const b = document.createElement("button");
      b.className = "answer";
      b.setAttribute("role", "listitem");
      b.textContent = a.text;
      if (picked === a) b.classList.add("picked");
      b.addEventListener("click", () => choose(a, b, onPick));
      box.appendChild(b);
    });
  }

  function renderQuestion() {
    const total = quiz.length;
    draw({
      label: `Question ${current + 1} of ${total}`,
      text: quiz[current].text,
      answers: order[current],
      progress: current / total,
      canGoBack: current > 0,
      picked: picks[current],
      onPick: (a) => {
        picks[current] = a;
        current++;
        if (current < total) swapQuestion(renderQuestion);
        else afterMain();
      },
    });
  }

  // After the main questions: if the top two types are close, ask quick
  // "this or that" deciders between just those two, then a tiebreaker if needed.
  function afterMain() {
    const s = score();
    const [first, second] = typeKeys.slice().sort((a, b) => s[b] - s[a]);
    if (deciderPicks.length < MAX_DECIDERS && s[first] - s[second] <= DECIDER_MARGIN) {
      const d = pickDecider(first, second);
      if (d) return swapQuestion(() => renderDecider(d));
    }
    const tied = topTypes(s);
    if (tied.length > 1) swapQuestion(() => renderTiebreaker(tied));
    else finish();
  }

  function pickDecider(a, b) {
    const fits = DECIDERS.filter((d) => {
      const types = d.answers.map((x) => x.type);
      return types.includes(a) && types.includes(b) && !usedDeciders.has(d.id);
    });
    if (!fits.length) return null;
    const d = pickFresh(fits, 1)[0];
    usedDeciders.add(d.id);
    markSeen([d]);
    return d;
  }

  function renderDecider(d) {
    draw({
      label: deciderPicks.length ? "One more quick one" : "Almost there: a quick one",
      text: "Which sounds more like you?",
      answers: shuffle(d.answers),
      progress: 1,
      canGoBack: false,
      onPick: (a) => {
        deciderPicks.push(a.type);
        afterMain();
      },
    });
  }

  function renderTiebreaker(tied) {
    draw({
      label: "Last question",
      text: TIEBREAKER.text,
      answers: shuffle(TIEBREAKER.answers.filter((a) => tied.includes(a.type))),
      progress: 1,
      canGoBack: false,
      onPick: (a) => {
        tiebreakPick = a.type;
        finish();
      },
    });
  }

  function choose(answer, btn, onPick) {
    btn.classList.add("picked");
    document.querySelectorAll(".answer").forEach((b) => (b.disabled = true));
    setTimeout(() => onPick(answer), 200);
  }

  function back() {
    if (current > 0) {
      current--;
      swapQuestion(renderQuestion, true);
    }
  }

  function score() {
    const s = {};
    typeKeys.forEach((k) => (s[k] = 0));
    picks.forEach((a) => {
      if (!a) return;
      for (const k in a.scores) s[k] += a.scores[k];
    });
    deciderPicks.forEach((t) => (s[t] += DECIDER_POINTS));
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
      renderMatches(t, t.famous.indexOf(match));
      renderClub(t);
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

    setUpSharing();
    show("screen-result");
  }

  // "Coco Chanel" -> "coco-chanel", "Madam C. J. Walker" -> "madam-c-j-walker"
  function photoName(name) {
    return name
      .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
      .toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  }

  // Loads images/<name>-1, -2, -3 in any common format into a collage box.
  // Slots with no file are skipped, so the collage works with 0 to 3 photos.
  // Resolves with the portrait (photo 1), or null.
  function loadPhotos(person, box) {
    const base = "images/" + photoName(person.name);
    const exts = ["jpg", "jpeg", "png", "webp"];
    const slots = [1, 2, 3].map((n) => new Promise((resolve) => {
      let i = 0;
      const img = new Image();
      img.alt = n === 1 ? person.name : `Made by ${person.name}`;
      img.decoding = "async";
      img.onload = () => resolve(img);
      img.onerror = () => (++i < exts.length ? (img.src = `${base}-${n}.${exts[i]}`) : resolve(null));
      img.src = `${base}-${n}.${exts[0]}`;
    }));
    return Promise.all(slots).then((imgs) => {
      const found = imgs.filter(Boolean);
      box.classList.add("n" + found.length);
      found.forEach((img) => box.appendChild(img));
      return imgs[0];
    });
  }

  // ---------- Famous matches: a swipeable carousel ----------
  // Every match for the type gets a slide. The one shown first is picked at
  // random. Whichever slide is showing is the one on the share card.
  let slides = [];
  let activeSlide = 0;
  let settleTimer = null;

  function renderMatches(t, startIndex) {
    const track = $("match-track");
    const dots = $("match-dots");
    track.innerHTML = "";
    dots.innerHTML = "";
    slides = t.famous.map((person, i) => {
      const el = document.createElement("article");
      el.className = "match-slide";
      el.setAttribute("aria-roledescription", "slide");
      el.setAttribute("aria-label", `${i + 1} of ${t.famous.length}`);
      const box = document.createElement("div");
      box.className = "collage";
      const credit = document.createElement("p");
      credit.className = "credit";
      credit.textContent = person.credit || "";
      const name = document.createElement("p");
      name.className = "match-name";
      name.textContent = person.name;
      const why = document.createElement("p");
      why.className = "match-why";
      why.textContent = `${person.name} ${person.why}`;
      el.append(box, credit, name, why);
      track.appendChild(el);
      const dot = document.createElement("span");
      dots.appendChild(dot);
      return { person, el, box, dot, portrait: null, loading: null };
    });
    activeSlide = -1;
    const multi = slides.length > 1;
    $("match-prev").hidden = $("match-next").hidden = dots.hidden = !multi;
    requestAnimationFrame(() => goToSlide(startIndex, false));
  }

  // Photos load for the slide on screen first, then its neighbors.
  function ensurePhotos(i) {
    const sl = slides[i];
    if (!sl || sl.loading) return;
    const result = lastResult;
    sl.loading = loadPhotos(sl.person, sl.box).then((portrait) => {
      sl.portrait = portrait;
      if (lastResult === result && i === activeSlide) setActiveSlide(i, true);
    });
  }

  function goToSlide(i, smooth = true) {
    const n = slides.length;
    if (!n) return;
    const wraps = i < 0 || i >= n;
    i = (i + n) % n;
    const track = $("match-track");
    // Wrapping from the last slide to the first jumps instead of sweeping back.
    const behavior = smooth && !wraps && !reduceMotion ? "smooth" : "auto";
    track.scrollTo({ left: i * track.clientWidth, behavior });
    setActiveSlide(i);
  }

  // The slide actually on screen, read from the scroll position.
  function shownSlide() {
    const track = $("match-track");
    return Math.round(track.scrollLeft / Math.max(1, track.clientWidth));
  }

  function setActiveSlide(i, force) {
    if (i === activeSlide && !force && lastResult.match === slides[i].person) return;
    activeSlide = i;
    slides.forEach((sl, j) => sl.dot.classList.toggle("on", j === i));
    ensurePhotos(i);
    ensurePhotos((i + 1) % slides.length);
    ensurePhotos((i - 1 + slides.length) % slides.length);
    lastResult.match = slides[i].person;
    lastResult.portrait = slides[i].portrait;
    // Wait until swiping stops before redrawing the share card.
    clearTimeout(settleTimer);
    settleTimer = setTimeout(() => {
      updateShareLinks();
      buildCards();
    }, 350);
  }

  $("match-track").addEventListener("scroll", () => {
    const track = $("match-track");
    const i = Math.round(track.scrollLeft / Math.max(1, track.clientWidth));
    if (i !== activeSlide && slides[i]) setActiveSlide(i);
  }, { passive: true });
  $("match-prev").addEventListener("click", () => goToSlide(shownSlide() - 1));
  $("match-next").addEventListener("click", () => goToSlide(shownSlide() + 1));
  $("match-track").addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") { e.preventDefault(); goToSlide(shownSlide() + 1); }
    if (e.key === "ArrowLeft") { e.preventDefault(); goToSlide(shownSlide() - 1); }
  });
  window.addEventListener("resize", () => {
    if (slides.length) $("match-track").scrollLeft = activeSlide * $("match-track").clientWidth;
  });

  // ---------- Also in your club: a slow ticker of names ----------
  // Names come at random from the type's larger "club" list. They are not links.
  const CLUB_SIZE = 8;

  function renderClub(t) {
    const track = $("club-track");
    track.innerHTML = "";
    const names = shuffle(t.club || []).slice(0, CLUB_SIZE);
    if (!names.length) return;
    // The list is drawn twice so the loop is seamless; the copy is hidden from screen readers.
    [false, true].forEach((copy) => {
      const ul = document.createElement("ul");
      if (copy) ul.setAttribute("aria-hidden", "true");
      names.forEach((n) => {
        const li = document.createElement("li");
        li.textContent = n;
        ul.appendChild(li);
      });
      track.appendChild(ul);
    });
    track.style.setProperty("--club-duration", `${names.length * 4}s`);
  }

  // ---------- Sharing ----------

  // Folder the quiz lives in, such as https://astrareaper.github.io/leangapquizz/
  function quizUrl() {
    return location.origin + location.pathname.replace(/[^/]*$/, "");
  }

  // Each type has a small page at t/<type>/ whose link preview shows that
  // type's card (see tools/make_share_pages.py). People who open it land on the quiz.
  function typeUrl() {
    return quizUrl() + "t/" + lastResult.winner + "/";
  }

  function shareText() {
    const { winner, match } = lastResult;
    const t = TYPES[winner];
    const like = match ? `, like ${match.name}` : "";
    return `I'm a ${t.name}${like}! ${t.emoji} Which kind of entrepreneur are you? Take the quiz and let's see if we'd make a good team:`;
  }

  function updateShareLinks() {
    const link = typeUrl();
    $("share-whatsapp").href = `https://wa.me/?text=${encodeURIComponent(shareText() + " " + link)}`;
    $("share-facebook").href = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(link)}`;
  }

  function setUpSharing() {
    updateShareLinks();
    $("btn-share-card").hidden = !canShareFiles();
    $("card-preview").hidden = true;
    $("copy-msg").textContent = "";
    cards.feed = cards.story = null;
    buildCards();
  }

  function say(text) {
    $("copy-msg").textContent = text;
  }

  // True on phones and browsers that can hand an image to other apps.
  function canShareFiles() {
    try {
      const probe = new File(["x"], "x.png", { type: "image/png" });
      return !!(navigator.canShare && navigator.canShare({ files: [probe] }));
    } catch (e) {
      return false;
    }
  }

  // Two cards: 4:5 for chats and feeds, 9:16 for stories.
  const cards = { feed: null, story: null };
  let buildId = 0;

  async function buildCards() {
    const id = ++buildId;
    if (document.fonts && document.fonts.ready) await document.fonts.ready;
    if (id !== buildId || !lastResult) return;
    try {
      const [feed, story] = await Promise.all([
        toBlob(drawCard(1080, 1350)),
        toBlob(drawCard(1080, 1920)),
      ]);
      if (id !== buildId) return;
      cards.feed = feed;
      cards.story = story;
      const prev = $("card-preview");
      if (prev._url) URL.revokeObjectURL(prev._url);
      prev._url = URL.createObjectURL(feed);
      prev.src = prev._url;
      prev.hidden = false;
    } catch (e) {
      // A browser that blocks canvas export still gets the text and link buttons.
      console.warn("Could not make the result card:", e);
    }
  }

  const toBlob = (canvas) =>
    new Promise((resolve, reject) =>
      canvas.toBlob((b) => (b ? resolve(b) : reject(new Error("empty card"))), "image/png")
    );

  function fileFor(kind) {
    const blob = cards[kind];
    return blob ? new File([blob], `leangap-${lastResult.winner}-${kind}.png`, { type: "image/png" }) : null;
  }

  function download(file) {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(file);
    a.download = file.name;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  }

  // Opens the phone's share menu with the card and the text. Falls back to a download.
  async function shareCard(kind, hint) {
    const file = fileFor(kind);
    if (!file) return say("Your card is still being made. Try again in a second.");
    if (canShareFiles()) {
      // Some apps drop the text when an image is shared, so copy it as well.
      copyQuietly(shareText() + " " + typeUrl());
      try {
        await navigator.share({ files: [file], text: shareText() + " " + typeUrl() });
        say(hint || "Shared! The text is also copied, in case the app left it out.");
        return;
      } catch (e) {
        if (e.name === "AbortError") return;
      }
    }
    download(file);
    say(kind === "story"
      ? "Image saved. Open Instagram on your phone and add it to your story."
      : "Image saved. Attach it to a post or message, and paste the copied text with it.");
    copyQuietly(shareText() + " " + typeUrl());
  }

  function copyQuietly(text) {
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).catch(() => {});
  }

  function copyResult() {
    const text = `${shareText()} ${typeUrl()}`;
    const done = () => say("Copied! Paste it anywhere.");
    const fail = () => say(text);
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(done, fail);
    else fail();
  }

  // ---------- Drawing the card ----------

  const LOGO = typeof Path2D === "function" ? new Path2D("M311.74,62.16V77c-7.38-11.25-24.35-17.43-36.8-17.89-37.36-1.2-70.84,29-70.84,72.4,0,43.16,32.19,73.32,70.93,72.22,11.9-.37,29.05-6.37,36.61-17.9v14.94h40V62.16Zm-35.6,104.22a35.69,35.69,0,1,1,35.69-35.69A35.66,35.66,0,0,1,276.14,166.38ZM0,200.88H40.3V0H.18Zm192.85-68.44c.09-43-28.59-73.32-70.09-73.32-40.68,0-71.2,30.9-71.2,72.31,0,42.61,30.06,72.31,72.86,72.31,30.06,0,52.29-13.93,63.73-36.44l-34.22-13.65c-6.36,10.33-14.48,16.7-29.51,16.7-17,0-31.73-11.71-33.11-27.86h101A70.9,70.9,0,0,0,192.85,132.44ZM91.68,116.21c1.66-13.1,14.75-25.36,30.89-25.36,16.42,0,29,10.6,30.62,25.27C153.1,116.21,91.68,116.21,91.68,116.21ZM448.61,59.12c-18.27,0-30.81,5.72-40.77,17.89V62.16H367.07V200.78h40.77V123.5c0-18.17,10.33-28.5,26-28.5,15.95,0,24.9,10.33,24.9,28.5v77.28h40.77V115.56C499.52,80.7,480.15,59.12,448.61,59.12Zm203.36,0H581.42c-38.92,0-70.56,32.46-70.56,72.31s31.54,72.31,70.56,72.31S652,171.36,652,131.43a73.28,73.28,0,0,0-9.68-36.62H652ZM581.32,166.38c-19.36,0-35.14-15.95-35.14-35.69S562,95,581.32,95s35.14,16,35.14,35.69S600.69,166.38,581.32,166.38Zm-70.55,52.67,141.11.18v40.12l-141.11-.18Zm260-156.89V77c-7.37-11.25-24.34-17.43-36.8-17.89-37.35-1.2-70.83,29-70.83,72.4,0,43.16,32.19,73.32,70.93,72.22,11.89-.37,29.05-6.37,36.61-17.9v14.94h40V62.16ZM735.07,166.38a35.69,35.69,0,1,1,35.69-35.69A35.72,35.72,0,0,1,735.07,166.38Zm91-104.22V259.35h40V185.84c7.56,11.53,24.72,17.53,36.61,17.9,38.74,1.1,70.93-29.06,70.93-72.22,0-43.44-33.48-73.6-70.83-72.4-12.45.46-29.42,6.64-36.8,17.89V62.16ZM866,130.69a35.69,35.69,0,1,1,35.69,35.69A35.65,35.65,0,0,1,866,130.69Z") : null;

  function drawCard(W, H) {
    const { winner, match, portrait } = lastResult;
    const t = TYPES[winner];
    const RED = "#dd3048";
    const css = getComputedStyle(document.documentElement);
    const head = css.getPropertyValue("--head").trim() || "Arial, sans-serif";
    const body = css.getPropertyValue("--body").trim() || "Arial, sans-serif";
    const tall = H / W > 1.5;

    const c = document.createElement("canvas");
    c.width = W;
    c.height = H;
    const x = c.getContext("2d");
    x.fillStyle = "#ffffff";
    x.fillRect(0, 0, W, H);
    x.fillStyle = RED;
    x.fillRect(0, 0, W, 18);

    if (LOGO) {
      const lw = 210;
      x.save();
      x.translate((W - lw) / 2, tall ? 110 : 76);
      x.scale(lw / 999.02, lw / 999.02);
      x.fillStyle = "#000000";
      x.fill(LOGO);
      x.restore();
    }

    x.textAlign = "center";
    let y = tall ? 380 : 250;
    x.fillStyle = "#000000";
    x.font = `700 50px ${head}`;
    x.fillText("I'm a", W / 2, y);

    y += tall ? 200 : 160;
    x.font = `${tall ? 170 : 140}px ${body}`;
    x.fillText(t.emoji, W / 2, y);

    y += tall ? 200 : 165;
    x.fillStyle = RED;
    fitFont(x, t.name, 800, 150, 940, head);
    x.fillText(t.name, W / 2, y);

    y += 92;
    x.fillStyle = "#000000";
    x.font = `700 52px ${head}`;
    y = wrap(x, t.tagline, W / 2, y, 900, 64, 2);

    if (match) {
      y += tall ? 70 : 50;
      const r = tall ? 115 : 100;
      const boxX = 80, boxW = W - 160, boxH = r * 2 + 44;
      x.fillStyle = "#f7f7f7";
      roundRect(x, boxX, y, boxW, boxH, 22);
      x.fill();

      let tx = boxX + 44;
      if (portrait && portrait.naturalWidth) {
        const cx = boxX + 22 + r, cy = y + boxH / 2;
        x.save();
        x.beginPath();
        x.arc(cx, cy, r, 0, Math.PI * 2);
        x.clip();
        drawCover(x, portrait, cx - r, cy - r, r * 2, r * 2);
        x.restore();
        tx = cx + r + 40;
      }
      x.textAlign = "left";
      x.fillStyle = "#5f5f66";
      x.font = `500 40px ${body}`;
      x.fillText("I think like", tx, y + boxH / 2 - 18);
      x.fillStyle = "#000000";
      fitFont(x, match.name, 800, 70, boxX + boxW - 36 - tx, head);
      x.fillText(match.name, tx, y + boxH / 2 + 56);
      x.textAlign = "center";
      y += boxH;
    }

    if (tall) {
      y += 100;
      x.fillStyle = "#000000";
      x.font = `400 42px ${body}`;
      wrap(x, t.trait, W / 2, y, 880, 60, 4);
    }

    const fh = tall ? 300 : 210;
    x.fillStyle = "#f7f7f7";
    x.fillRect(0, H - fh, W, fh);
    x.fillStyle = "#000000";
    x.font = `800 52px ${head}`;
    x.fillText("What kind of entrepreneur are you?", W / 2, H - fh + (tall ? 125 : 92));
    x.fillStyle = RED;
    x.font = `500 36px ${body}`;
    x.fillText(quizUrl().replace(/^https?:\/\//, "").replace(/\/$/, ""), W / 2, H - fh + (tall ? 195 : 156));
    return c;
  }

  // Largest font size (down to 40px) at which text fits maxWidth.
  function fitFont(ctx, text, weight, size, maxWidth, family) {
    do {
      ctx.font = `${weight} ${size}px ${family}`;
      size -= 4;
    } while (ctx.measureText(text).width > maxWidth && size > 40);
  }

  // Draws an image to fill a box, cropped like CSS object-fit: cover,
  // keeping more of the top, where faces usually are.
  function drawCover(ctx, img, dx, dy, dw, dh) {
    const iw = img.naturalWidth, ih = img.naturalHeight;
    const s = Math.max(dw / iw, dh / ih);
    const sw = dw / s, sh = dh / s;
    ctx.drawImage(img, (iw - sw) / 2, (ih - sh) * 0.25, sw, sh, dx, dy, dw, dh);
  }

  function roundRect(ctx, rx, ry, w, h, r) {
    ctx.beginPath();
    if (ctx.roundRect) ctx.roundRect(rx, ry, w, h, r);
    else ctx.rect(rx, ry, w, h);
  }

  // Writes text over several lines so it fits maxWidth. Returns the last line's y.
  function wrap(ctx, text, cx, y, maxWidth, lineHeight, maxLines) {
    const words = text.split(" ");
    let line = "", lines = 0;
    for (let i = 0; i < words.length; i++) {
      const test = line ? line + " " + words[i] : words[i];
      if (ctx.measureText(test).width > maxWidth && line) {
        ctx.fillText(line, cx, y);
        line = words[i];
        if (++lines >= maxLines) return y;
        y += lineHeight;
      } else {
        line = test;
      }
    }
    if (line) ctx.fillText(line, cx, y);
    return y;
  }
  $("btn-start").addEventListener("click", start);
  $("btn-back").addEventListener("click", back);
  $("btn-retake").addEventListener("click", start);
  $("btn-copy").addEventListener("click", copyResult);
  $("share-instagram").addEventListener("click", () =>
    shareCard("story", "Shared! Pick Instagram and add it to your story."));
  $("btn-share-card").addEventListener("click", () => shareCard("feed"));
  $("btn-download").addEventListener("click", () => {
    const file = fileFor("feed");
    if (!file) return say("Your card is still being made. Try again in a second.");
    download(file);
    say("Image saved.");
  });
})();
