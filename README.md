# Leangap Entrepreneur Quiz

A 12-question quiz that tells Leangap applicants which of the four startup roles they play best: **Brander**, **Brain**, **Builder**, or **Business Developer**. These are the same four types students choose in the Leangap application. The quiz expands each one into a fuller result with a famous entrepreneur match, skills the student may not know they have, and a shareable result card.

**Live site:** https://astrareaper.github.io/leangapquizz/

The quiz is a guide for self-reflection, not a validated psychological test. It should not be used to accept or reject applicants.

## Features

- **Indirect questions, fresh on every retake.** 12 questions from a pool of 40, with no repeats across three attempts in a row. Answers describe everyday situations and never name a type.
- **Adaptive deciders.** When the top two types are close, up to four quick "this or that" questions settle it. Students with a clear result skip them. On average a quiz is about 14 questions.
- **Hidden, weighted scoring.** Each answer gives points to one or more types. The result is one clear type, with no percentages. A tiebreaker question settles ties.
- **Results written to hype, inform, and get shared.** A swipeable carousel of famous entrepreneurs who think alike, each with a photo collage, and a slowly moving line of more names from the same "club". Then three named skills, the student's role on a Leangap team, an honest "watch out for" line, and a call to find co-founders.
- **Image sharing.** The browser draws a result card (4:5 for chats and feeds, 9:16 for stories). On phones it goes to the system share menu together with the text. On computers it downloads, and the text is copied to the clipboard.
- **Link previews per type.** Shared links point to `t/<type>/`, so Facebook, WhatsApp, and other apps show that type's preview image.
- **Leangap visual identity.** White, black, and red `#DD3048`, heavy headlines, and small uppercase buttons, matching leangap.org.
- **Light motion.** Questions slide in and out, and result sections rise in. Motion uses only `transform` and `opacity`, and switches off when the visitor's system asks for reduced motion.

## Tech

Plain HTML, CSS, and JavaScript: no framework, no build step, no server, no tracking, and nothing stored. GitHub Pages serves the repository as it is.

| Asset | Size |
|---|---|
| `index.html` + `styles.css` + `app.js` + `questions.js` | about 60 KB |
| Photos for one result (3 images) | about 50 to 400 KB |
| Fonts | Plus Jakarta Sans and DM Sans from Google Fonts |

If the visitor has Leangap's own fonts installed (Centrano 2, Apercu Pro), the page uses those first.

## Project structure

| Path | What it holds |
|---|---|
| `index.html` | Screens: start, question, thinking, and result. Also holds the Open Graph tags for the main page and the Apply link (https://apply.leangap.org/). |
| `styles.css` | Brand tokens (top of the file), layout, collage, share tiles, and motion. |
| `app.js` | Quiz flow (fresh questions, deciders, tiebreaker), scoring, results, match carousel, club ticker, card drawing, and sharing. |
| `questions.js` | All content: the four types (texts, skills, famous matches), the 40-question pool, the 24 deciders, the tiebreaker, and the thinking-screen lines. |
| `images/<name>-1.jpg … -3.jpg` | Photos for each famous match. `1` is the portrait (it also goes on the share card), and `2` and `3` show their work. |
| `images/icons/` | Share button icons. |
| `images/share/` | 1200 × 630 link-preview images, one per type plus `quiz.png`. Generated. |
| `t/<type>/index.html` | Link-preview pages for each type. They send visitors on to the quiz. Generated. |
| `tools/make_share_pages.py` | Generates `t/` and `images/share/` from `questions.js`. |
| `tools/check_questions.js` | Content checks: banned and hint words, answer length, point balance, Holland neighbors, deciders per pair. |
| `tools/simulate.js` | Retake simulation: same result on retake, accuracy, quiz length, repeated questions. |
| `DESIGN.md` | Question-writing rules, scoring, the balance check, fairness rules, and the motion assessment. |
| `.nojekyll` | Tells GitHub Pages to serve files as they are. |

## Run locally

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

Use a local server, not `file://`. Browsers block exporting the share card from pages opened as files.

## Edit content

All content lives in `questions.js`.

- **Type texts:** `tagline`, `description`, `skills`, `onTeam`, `watchOut`, `teamLine`, and `trait` on each entry of `TYPES`. Keep the core meaning of the Leangap application's definition of each type.
- **Famous matches:** the `famous` list on each type. Each gets a carousel slide with photos, and the first slide shown is random. The card a student shares shows whichever match is on screen. The `club` list is names only: the result shows 8 at random, moving sideways under "Also in your club". The photo file names come from the name, in lowercase with dashes, so "Madam C. J. Walker" becomes `madam-c-j-walker-1.jpg`. `.jpg`, `.jpeg`, `.png`, and `.webp` all work, and missing photos are skipped. Keep photos under about 300 KB (900 px on the long side is plenty). Fill in `credit` when a photo's license asks for credit.
- **Questions:** read the rules in `DESIGN.md` first. Then run `node tools/check_questions.js` and `node tools/simulate.js`. Every type must keep the same total of points.

After you change a type's name, emoji, or tagline, or the site's address, rebuild the link previews:

```bash
pip install playwright && playwright install chromium
python3 tools/make_share_pages.py   # needs Node.js to read questions.js
```

`SITE_URL` at the top of the script must match the live address.

## Deploy

GitHub Pages builds from the root of `main` (Settings → Pages → Deploy from a branch → `main` / root). Every merge to `main` goes live within a few minutes.

Facebook caches link previews. After you change a preview image, refresh it with the [Sharing Debugger](https://developers.facebook.com/tools/debug/).

## Methodology

The quiz design draws on four lines of research. `DESIGN.md` has the details and the rules that follow from them.

1. **Interest types.** Each quiz type maps to John Holland's RIASEC interest types. For example, Builder maps to Realistic and Investigative, and Brander to Artistic. The questions look for the hidden trait behind each type, not for business skills. Sources: [Holland Codes](https://en.wikipedia.org/wiki/Holland_Codes), [EBSCO: Holland's theory of career choice](https://www.ebsco.com/research-starters/economics/hollands-theory-career-choice).
2. **Entrepreneurial passion.** Cardon and others describe three domains of entrepreneurial passion: inventing, founding, and developing. The quiz divides these among the four types. Source: [Cardon et al. (2013), *Journal of Business Venturing* 28(3)](https://ideas.repec.org/a/eee/jbvent/v28y2013i3p373-396.html).
3. **Personality.** Entrepreneurs score higher on openness and conscientiousness, which the quiz uses for Brander, Brain, and Business Developer. Source: [Zhao & Seibert (2006), *Journal of Applied Psychology* 91(2)](https://pubmed.ncbi.nlm.nih.gov/16551182/).
4. **Forced choice.** Every question offers four answers that are all equally attractive. People can't spot the "best" answer, which reduces faking. Sources: [Cao & Drasgow (2019)](https://experts.illinois.edu/en/publications/does-forcing-reduce-faking-a-meta-analytic-review-of-forced-choic/), [Wetzel, Frick & Brown, *Does multidimensional forced-choice prevent faking?*](https://kar.kent.ac.uk/id/document/3219920).

**Why four types.** The four types follow the common startup-team model of designer, builder, and seller ("hipster, hacker, hustler"). Brain adds customer research, the step Leangap is built around. A study of 26,781 startups found that founders with larger, more personality-diverse teams had better outcomes. Source: [McCarthy et al. (2023), *The Science of Startups*](https://arxiv.org/abs/2302.07968). The type proposal in the project docs compares other frameworks, such as Belbin and Built for Growth.

**Consistency.** In the retake simulation, about 71% of students get the same result twice, and 93% of students with a clear type do. The old 16-question version scored 65%, even while reusing 9 of its 12 questions. Students who sit between two types sometimes get either one, which is honest: they really are a mix. For comparison, retest studies of the MBTI find that about half of people keep the same type ([EBSCO](https://www.ebsco.com/research-starters/health-and-medicine/myers-briggs-type-indicator-mbti)).

**Why one result and no percentages.** A split score ("40% Builder, 35% Brain") makes students doubt their answer. The other three types appear only as the co-founders they need.

**Why an honest weak spot.** People accept vague, flattering descriptions as accurate, which is known as the Barnum effect. A specific "watch out for" line makes each result more falsifiable and more useful. Source: [Britannica: Barnum effect](https://www.britannica.com/science/Barnum-Effect).

## Accessibility and performance

- Motion respects `prefers-reduced-motion`. The club names stop moving and wrap instead, and the carousel jumps instead of sliding.
- The carousel works by swipe, by the arrow buttons, and by the left and right keys.
- Buttons have visible focus rings, and share tiles have text labels as well as icons.
- Only the matched entrepreneur's three photos load, after the result appears.
- The share card is drawn locally on a `<canvas>`. Nothing is uploaded.

## License

GPL-3.0. See `LICENSE`. Entrepreneur photos and brand icons belong to their owners and are used with permission. They are not covered by the code license.
