# Quiz Design Notes

This file explains the psychology behind the quiz. Read it before you add or change questions.

## Goal

The quiz guides applicants to one of four types: Brander, Brain, Builder, or Business Developer. The questions do not name the types or ask about business skills directly. Each answer connects to a hidden trait.

The quiz is a fun guide for self-reflection. It is not a validated psychological test. Do not use the result to accept or reject applicants.

## Research basis

### 1. Holland's six interest types (RIASEC)

John Holland sorted work interests into six types: Realistic (doers), Investigative (thinkers), Artistic (creators), Social (helpers), Enterprising (persuaders), and Conventional (organizers). Types next to each other on his hexagon are similar. The quiz uses this map:

| Quiz type | Main Holland types | Hidden trait the questions look for |
|---|---|---|
| Builder | Realistic, Investigative | Interest in objects, tools, and how things work. Satisfaction from a working result. |
| Brain | Investigative, Social | Curiosity about people and causes. Questions before answers. |
| Brander | Artistic | Attention to look, sound, mood, and audience. Need to express ideas. |
| Business Developer | Enterprising, Conventional | Future focus, goals, order, and value. |

### 2. Entrepreneurial passion (Cardon and others, 2013)

Melissa Cardon and her co-authors describe three domains of entrepreneurial passion:

- Inventing: look for new opportunities, create new products, and work with prototypes. The quiz splits this domain between Brain (look for opportunities) and Builder (make prototypes).
- Founding: collect the money, people, and contacts that a new company needs. This domain matches Business Developer.
- Developing: grow the company after launch. This domain also matches Business Developer.

### 3. Big Five personality traits

A meta-analysis by Zhao and Seibert (2006) found that entrepreneurs score higher than managers in openness and conscientiousness. The quiz uses openness to aesthetics for Brander, openness to ideas for Brain, and conscientiousness (goals, plans, and order) for Business Developer.

### 4. Forced choice and social desirability

People choose the answer that sounds best when one answer is clearly better. Research on forced-choice tests shows that this effect is smaller when all options in a question are equally attractive. For this reason, every question in this quiz has four answers that are all positive and equally attractive.

## Question rules

Follow these rules when you write a new question:

1. Write one answer for each of the four types.
2. Make all four answers equally attractive. No answer can sound lazy, mean, or wrong.
3. Do not use the words brand, build, research, money, sales, business, customer, or entrepreneur. These words show the type too clearly. Also keep hint words rare (look, design, why, people, fix, tools, plan, goals, numbers, price, deal, worth). `tools/check_questions.js` lists every answer that uses one.
4. Use everyday situations, objects, animals, or images. Examples: a locked box, a sound, a gift, a part of a ship.
5. Make each answer show the hidden trait from the table above.
6. Give the main answer 2 points for its type.
7. If an answer also shows a neighboring trait, give 1 extra point to that type. Use only neighbors on the Holland hexagon: builder–brain, brain–brander, brain–bizdev, bizdev–builder. Brander–builder and brander–bizdev are not neighbors.
8. Keep the total points equal for all four types. Run the check below after each change.
9. Give every question an id (`q41`, `q42`, …) and never reuse an old id. The app remembers ids to avoid repeats.
10. Keep answers close in length. A much longer answer draws the eye.

## Scoring

1. The app picks 12 questions from the pool of 40. It prefers questions this browser has not shown yet, so three attempts in a row share no questions. After that, the questions seen longest ago come back first.
2. The app shuffles the order of the questions and of the answers in each question.
3. Each answer adds its points to the types in its "scores" field.
4. If the top two types are within 6 points, the app asks up to 4 quick "this or that" deciders between just those two types. Each pick adds 2 points. Students with a clear result skip them.
5. If the top types are still exactly tied, the app asks one tiebreaker question with only the tied types.
6. The result screen shows only the winning type. It never shows scores or percentages, because a split result ("40% Builder, 35% Brain") makes people doubt their answer.

The numbers (12 questions, 4 deciders, a margin of 6, 2 points) come from `tools/simulate.js`. It models students retaking the quiz and reports how often they get the same result.

## Checks

Run both after any content change. You need Node.js.

```
node tools/check_questions.js   # rules, balance, hint words, deciders per pair
node tools/simulate.js          # same result on retake, accuracy, quiz length
```

`check_questions.js` fails on broken rules and lists hint-word warnings. Keep warnings to a handful per type.

## Fairness rules for the screens

The quiz should feel neutral, so the screens follow these rules:

1. The start screen does not list the four types. If people see the types first, many pick answers to get the type they already want.
2. Answers never show type names, type colors, or icons. Every answer button looks the same.
3. Questions and answers are shuffled for every attempt, so an answer's position does not push people toward it.
4. The start screen says so in three short promises: no right answers, no hints, shuffled every time.
5. The result shows one type. The other three appear as the teammates you need, not as scores you lost to.
6. Each result includes a "Watch out for" line. Honest weak spots make the result more believable than praise alone.

## Motion and pictures (assessment)

Goal: make the quiz feel immersive without slowing phones down or adding noise. Verdict: a middle ground.

| Option | Verdict | Why |
|---|---|---|
| Slide and fade between questions, answers easing in one after another | **Added** | Gives the quiz a sense of moving forward. Uses only `transform` and `opacity`, which phones animate on the GPU without extra work. Adds about 0.4 s per question. |
| Result sections rising in, a bouncing "thinking" screen | **Added** | Builds up to the reveal, the hype moment. Runs once per result. |
| Respect for reduced motion | **Added** | When the visitor's system asks for reduced motion, every animation switches off and questions change instantly. |
| An SVG illustration for each question | **Not added** | A picture of the scene leans toward some answers. A drawing of the attic box, for example, makes "study the lock" feel more natural than "imagine what's inside." That breaks fairness rule 2. It would also mean 16 custom drawings to redraw every time a question changes, and more to look at during a quiz meant to take about two minutes. |
| Animated backgrounds, particles, video | **Not added** | Heavy on older phones and drains battery, without helping anyone answer. |

If illustrations are tried later, test them first: run the quiz with and without art on two groups and compare the type mix. If the mix shifts, the art is steering answers.

## Ideas for later

- Collect anonymous results and compare them with the type that applicants choose on the form. Remove questions that do not agree with the chosen type.
- Add a Spanish version of questions.js.

## Sources

- Holland Codes (RIASEC): https://en.wikipedia.org/wiki/Holland_Codes
- EBSCO, Holland's theory of career choice: https://www.ebsco.com/research-starters/economics/hollands-theory-career-choice
- Cardon, Gregoire, Stevens, and Patel (2013), Measuring entrepreneurial passion, Journal of Business Venturing 28(3): https://ideas.repec.org/a/eee/jbvent/v28y2013i3p373-396.html
- Zhao and Seibert (2006), The Big Five personality dimensions and entrepreneurial status, Journal of Applied Psychology 91(2): https://pubmed.ncbi.nlm.nih.gov/16551182/
- Cao and Drasgow (2019), Does forcing reduce faking? A meta-analytic review of forced-choice personality measures: https://experts.illinois.edu/en/publications/does-forcing-reduce-faking-a-meta-analytic-review-of-forced-choic/
