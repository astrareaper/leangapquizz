# Entrepreneur Type Quiz

A short quiz for Leangap applicants. The quiz asks 10 questions and shows one of four entrepreneur types: Brander, Brain, Builder, or Business Developer.

The site is plain HTML, CSS, and JavaScript. It has no build step and no server. GitHub Pages hosts it for free.

## Files

| File | Purpose |
|---|---|
| `index.html` | Page layout and screens. |
| `styles.css` | Colors, fonts, and animations. |
| `questions.js` | Types, questions, answers, and hat lines. Edit this file to change the content. |
| `app.js` | Quiz logic: scoring, tiebreaker, and results. |
| `.nojekyll` | Tells GitHub Pages to serve the files as they are. |

## How scoring works

1. Each answer gives 1 point to one type.
2. The type with the most points wins.
3. If two or more types tie, the quiz asks one tiebreaker question. The tiebreaker shows only the tied types.
4. The result screen shows the winner and the percentage for each type.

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

To add a question, copy one question block and change the text. Each answer must use one of these type keys: `brander`, `brain`, `builder`, `bizdev`.

## Test on your computer

Open `index.html` in a web browser. No installation is necessary.
