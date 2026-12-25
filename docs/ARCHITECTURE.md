# Architecture

How the site is put together, for anyone who wants to change it or turn it into a site for another
exam.

It is a static site. Astro turns the content into plain HTML when the site is built, and React takes
over in the browser where a page is interactive: the runs, the exam, the search, and the drawings.
There is no backend, database, or account. What a learner has done is kept in the browser's local
storage and never leaves it.

## Stack

- Astro 7 with static output, and MDX for the lessons
- React 19 for the interactive parts
- Tailwind CSS 4, through `@tailwindcss/vite`
- nanostores for the learner's progress, which the interactive parts share
- TypeScript, for the content too
- `@vite-pwa/astro` (Workbox) for the offline copy
- Fontsource for the fonts, Gabarito and Atkinson Hyperlegible Next, so that nothing loads from
  another site

## Where things are

```
src/
  pages/         one file per address
  layouts/       BaseLayout (head, header, footer) and LessonLayout
  components/
    home/        the week on the home page and the card with the next step
    run/         the run and checkpoint players, and the parts every question is drawn with
    quiz/        practice sets, the mock exam and its results, flashcards
    catalog/     the service search and the comparison tables
    diagrams/    the drawings in the lessons
    navigation/  the search box and the list of keyboard shortcuts
    pwa/         the notice about a newer version
  content/
    lessons/     the lessons
  data/          runs, questions, services, the seven days, and the exam guide's task statements
  lib/           the rules: runs, plan, exam, scoring, review, progress, and the store
  styles/        global.css, with the colors, type sizes, and card styles
scripts/         the checks
public/          files served as they are
astro.config.mjs the site address, the sitemap, and the offline copy
vercel.json      the headers in production
```

`docs/` holds the only copy of the contributing guide, the security policy, and the code of conduct.
GitHub looks in `.github/` and the root first, so a second copy there would hide these.

## Pages

- `/` is the seven days, with the next step on top.
- `/run/<slug>` is a run, and `/checkpoint/<day>` the checkpoint that ends a day.
- `/practice` leads to `/practice/<domain>`, `/practice/exam` (the timed mock), `/practice/review`
  (old mistakes), `/practice/drill` (the topics you miss most), and `/practice/flashcards`.
- `/learn` and `/learn/<slug>` are the lessons, `/catalog` the services, and `/cheat-sheet/<domain>`
  the printable summaries.
- `/coverage` shows what covers each task statement of the exam guide.
- `/exam-day`, `/progress`, and `/about` are what they say.

## The content is data

Questions, cards, services, and task statements are typed data in `src/data/`. A page reads them
when the site is built and passes its interactive parts only what they need, so no script carries
the whole question bank.

Some pages draw from the whole bank: practice, the mock exam, the checkpoints, and old mistakes.
They fetch `/questions.json`, which is about 230 KB compressed. They all use the same file, and the
browser keeps it. The search box does the same with `/search.json`.

The facts about the exam, such as the number of questions, the time, the price, and the weights of
the domains, are in `src/lib/constants.ts` and nowhere else.

## How questions are filed

A question belongs to the domain where the exam guide puts its task statement, and the file it is in
has the same number: `domain-3-storage.ts` holds only questions from domain 3.

The id does not follow. Saved progress is stored under it, so it stays the same even when a question
moves. That is why `domain-3-global.ts` holds ids that start with `d1-global-`. Please don't tidy
them up.

`topic` ties a question to a task statement. `src/data/blueprint.ts` lists the lessons and topics of
each of the 19 statements. Every statement needs a lesson and a question, and every question has to
belong to a statement.

## Runs

A run is a small stack of cards on one idea and takes five to nine minutes. The front of a card
teaches one thing. The back asks for it straight away, with a question from the bank or with a sort,
where you put a few things in the right pile. Three more questions close the run, without cards.

- `src/data/runs/day-N.ts` holds the cards. `again` lists the three closing questions. `test` lists
  five more, for somebody who says they already know the run: four right answers skip its cards.
- `src/data/clues.ts` holds the words in each question that decide the answer. The site highlights
  them once the question has been answered.
- `src/data/week.ts` names the days and says where the mock exams go.
- `src/lib/run.ts` holds the rules. A missed question comes back three steps later with its options
  in a new order, at most three times. Only first tries count. An unfinished run is saved after
  every answer, and checked before it is reopened, because a card or a question may have been
  removed since.
- `src/lib/plan.ts` decides what comes next: a run left half way, then one round of old mistakes a
  day, then the first step of the week that is not finished. After the last step it says to book the
  exam only if the last two mocks were at 85 percent or better.

Days one to six end with a checkpoint: twelve questions with no feedback until the end, eight from
that day and four from the days before. They come from the `test` lists, so somebody who read the
cards has been taught every answer and has not seen the questions. The questions that no run uses
are left for the mock exams, which take the least-seen ones first.

A miss in a run goes on the list of old mistakes. It does not count toward readiness, because an
answer given seconds after reading the card says nothing about exam day.

## Asking questions

Four players ask questions, and they draw them with the same parts (`src/components/run/parts.tsx`):
`RunPlayer`, `CheckpointPlayer`, `SetPlayer` for practice and old mistakes, and `ExamRoom` for the
mock exam.

- The options are shuffled every time, and scoring compares option ids. An unfinished run,
  checkpoint, or exam comes back with the same order.
- The exam clock is worked out from the time it started, so reloading the page does not reset it. If
  time ran out while the page was closed, the exam is marked with the answers it had.
- A question that asks for two answers never holds more than two. A third pick replaces the oldest.
- Every answer goes through `noteAnswers` in `src/lib/store.ts`. A miss puts the question on the
  list of mistakes. A right answer moves it along, at most once a day, and the third day takes it
  off. The spacing is in `src/lib/review.ts`.

Progress is saved under a key with a version. `src/lib/progress.ts` brings older versions up to date
when the site loads.

## The design

The site is a pack of index cards. White ruled fronts teach and blank backs ask. The four card
colors stand for the four exam domains and nothing else, so a page that belongs to no domain stays
black on white. Yellow is a highlighter. It marks only the words that decide a question, or the part
of a drawing that is switched on. Buttons are ink.

A page takes its domain color from `data-domain` on the body, and any part of a page can take
another with the same attribute.

## The offline copy

The service worker saves every page, script, style, and font, and the two JSON files. It installs
all of them or none. Hosts send the 404 page with an error status, which would stop the install, so
that page is left out.

It ignores query strings, so `/catalog?q=...` opens the saved catalog. An address that is not saved
goes to the server.

A new version never loads by itself. A notice offers it, and only on pages without a question on
screen.

## The checks

`scripts/` has one check for each thing that can go wrong, and CI runs all of them. The top of each
script says what it fails on. These are the ones that shape the content:

- `lint:coverage` fails when a task statement has no lesson or question, when a question belongs to
  no statement, and when a service on the exam's list is missing from the lessons or from the
  questions.
- `lint:distractors` plays guessing strategies over the bank, such as picking the longest option or
  the one that repeats a word from the question. It fails if one of them works.
- `lint:content` fails when two questions have the same answer and share a quarter of their words,
  and lists the wrong options whose reason the site can't find.
- `check:runs` checks the cards, plays whole runs right and wrong, and looks at what the plan would
  say next.
- `lint:links` accepts only AWS's own sites as a source. `lint:links:live` also opens every page,
  and fails one that was removed or that AWS keeps only for reference.

`npm test` runs all of them but the live link check, after a build. The tests in
`scripts/*.test.ts` cover what a check of the content can't see: a second tab, a mock somebody
walked away from, and the sentence shown for a wrong pick.

## Hosting a copy

The build is static. Set `SITE_URL` to your own address, which goes into the sitemap and the
canonical links, and change the `Sitemap:` line in `public/robots.txt` to match:

```bash
SITE_URL=https://your-domain.example npm run build
```

Upload `dist/`, or point a host at the repo with the build command `npm run build` and the output
directory `dist/`. Vercel works with its defaults.

## Making a site for another exam

1. Set the address, as above.
2. Replace the content: the questions, services, and task statements in `src/data/`, the lessons in
   `src/content/lessons/`, and the runs, clues, and days in `src/data/runs/`, `clues.ts`, and
   `week.ts`.
3. Change the facts about the exam in `src/lib/constants.ts`.
4. Run the checks.

The players, scoring, progress, and offline copy work as they are. The drawings are about AWS and do
not carry over.
