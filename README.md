# Entrepreneur Type Quiz

A short quiz for Leangap applicants. The quiz asks 12 indirect questions and shows one of four entrepreneur types: Brander, Brain, Builder, or Business Developer. DESIGN.md explains the psychology behind the questions.

The site is plain HTML, CSS, and JavaScript. It has no build step and no server. GitHub Pages hosts it for free.

## Files

| File | Purpose |
|---|---|
| `index.html` | Page layout and screens. |
| `styles.css` | Colors, fonts, and animations. |
| `questions.js` | Types, question pool, answer points, and hat lines. Edit this file to change the content. |
| `DESIGN.md` | Research basis and rules for new questions. |
| `app.js` | Quiz logic: scoring, tiebreaker, and results. |
| `.nojekyll` | Tells GitHub Pages to serve the files as they are. |

## How scoring works

1. The app picks 12 questions at random from a pool of 16.
2. Each answer gives hidden points to one or more types.
3. The type with the most points wins.
4. If two or more types tie, the quiz asks one tiebreaker question. The tiebreaker shows only the tied types.
5. The result screen shows only the winning type. Scores and percentages stay hidden, so the person gets one clear answer instead of a mix.
6. The result screen also shows a famous entrepreneur who fits the type, picked at random from that type's `famous` list in `questions.js`.

## Sharing

The result screen has WhatsApp, Facebook, Instagram, and Copy buttons. Their icons come from the free [Simple Icons](https://simpleicons.org) set (CC0 license), loaded from the jsDelivr CDN.

- **WhatsApp** opens a message with the result and a link to the quiz.
- **Facebook** shares the link to the quiz. Facebook does not let a site prefill the post text, so the post shows the page title and description from `index.html`.
- **Instagram** has no web share link. On a phone, the button opens the phone's share menu with a story-sized image of the result; the person picks Instagram there. On a computer, the button downloads the image instead.

## Publish the site on GitHub Pages

1. Sign in to GitHub. If you do not have an account, create one at github.com.
2. Click the **+** icon in the upper-right corner. Then click **New repository**.
3. Type the name `entrepreneur-type-quiz`.
4. Set the visibility to **Public**. A free account can publish Pages only from a public repository.
5. Click **Create repository**.
6. On the new repository page, click **uploading an existing file**.
7. Drag all the files from this folder into the upload area. Include `.nojekyll`.
8. Click **Commit changes**.
9. Click **Settings**. Then click **Pages** in the sidebar.
10. Under "Build and deployment", set **Source** to **Deploy from a branch**.
11. Set the branch to **main** and the folder to **/(root)**. Then click **Save**.
12. Wait up to 10 minutes. Open `https://<your-username>.github.io/entrepreneur-type-quiz/`.

If your computer hides `.nojekyll`, upload the other files first. Then click **Add file > Create new file**, type `.nojekyll` as the name, and commit the empty file.

## Change the content

1. Open `questions.js` on GitHub.
2. Click the pencil icon to edit.
3. Change the text inside the quotation marks.
4. Click **Commit changes**.
5. Wait 1 to 10 minutes. Refresh the site.

To add a question, read the rules in DESIGN.md first. Each answer must give points with these type keys: `brander`, `brain`, `builder`, `bizdev`.

## Test on your computer

Open `index.html` in a web browser. No installation is necessary.

## Look and feel

The quiz follows the Leangap website: white background, black text, one red accent (`#DD3048`), heavy headlines with tight letter spacing, and small uppercase buttons. The colors and fonts are at the top of `styles.css`.

Leangap's own fonts, Centrano 2 and Apercu Pro, are paid fonts, so the quiz uses free Google Fonts that look similar: Plus Jakarta Sans for headlines and DM Sans for text. If Leangap has a web license for its fonts, add them to the site and they will be used automatically.
