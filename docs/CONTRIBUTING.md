# Contributing

Thanks for helping improve Cloud Practitioner Prep. The most useful contributions
are new lessons, more practice questions, and corrections to anything that no
longer matches current AWS documentation.

This is a client-side static site. There is no backend, no database, and no
accounts. Everything runs in the browser and progress lives in local storage.

## Before you start

For anything larger than a small fix, open an issue first so we can agree on the
approach. For a focused correction or a few questions, a pull request is fine on
its own.

## Local setup

Requires Node 22.12 or newer.

```bash
git clone https://github.com/Abdalla-Eldoumani/cloud-practitioner-prep.git
cd cloud-practitioner-prep
npm install
npm run dev
```

Useful scripts:

```bash
npm run dev       # start the dev server
npm run build     # type-check and build to dist/
npm run preview   # preview the production build
npm run check     # type-check only
npm run sync      # regenerate content types after a schema change
```

Content is validated separately, by one check per concern:

```bash
npm run lint:content    # the question bank: floors, duplicate stems, option wording
npm run lint:distractors  # length and wording: no shortcut finds the right answer
npm run lint:coverage   # every task statement and in-scope service is taught and asked
npm run check:runs      # the cards of the seven days, and the rules that play them
npm run lint:catalog    # the service catalog
npm run lint:links      # every AWS reference URL (lint:links:live fetches each one)
npm run lint:shuffle    # answer-option position fairness
```

Run `npm run check` and the lint that covers what you touched before opening a
pull request, and fix anything they report. Continuous integration runs the full
set, including the diagram, navigation, engine, and built-PWA checks, on every
push, so a check skipped locally surfaces there instead.

## Content integrity rules

These rules are not optional. They are what makes this resource trustworthy.

- Questions must be original. Write them to test the concepts in the published
  exam guide. Never copy, paraphrase, or reconstruct real exam items, and never
  use leaked or shared exam content.
- Every AWS fact must trace to current AWS documentation. When you state a fact
  in a lesson or back an answer in a question, the source must be the official
  AWS docs, checked at the time you write it.
- Every question needs an explanation that says why the correct answer is right
  and why the distractors are wrong, plus at least one reference link to the AWS
  doc that supports it.
- Answer length must not give the answer away. The correct option should be the
  longest about as often as chance, and the shortest about as often too. Trim
  extra justification from a correct option rather than padding the distractors,
  and replace an obviously absurd distractor with a plausible wrong answer from
  the same area. `npm run lint:distractors` holds the bank to these limits.
- Keep scoring honest. Results are a raw percent, a per-domain breakdown, and a
  readiness band. Do not present anything as the AWS scaled score.
- Use AWS trademarks only to describe the exam this material prepares for. Do not
  imply affiliation, sponsorship, or endorsement.

## Adding a question

Questions are plain typed TypeScript under `src/data/questions/`, split into
per-domain topic files (for example `domain-3-storage.ts`).

1. Add your question to the matching topic file, or create a new topic file for
   a new cluster. The `N` in a `domain-N-*.ts` file name must equal the `domain`
   field of every question inside it, so pick the file by domain first and by
   subject second.
2. If you created a new file, export its array and add it to `ALL_QUESTIONS` in
   `src/data/questions/index.ts`. That is the one place the files connect.
3. Give the question a unique, stable `id` (for example
   `d2-shared-responsibility-37`). An id is the key a learner's saved progress is
   stored under, so it is permanent: never renumber one, and never change a
   prefix to match a later retag.
4. Set `type` to `single` (one correct option) or `multi` (two or more). The
   length of `correct` must match: 1 for single, 2 or more for multi.
5. Set `topic` to a string listed under a task statement in
   `src/data/blueprint.ts` in the same domain. Reuse an existing string where one
   fits. A new one is only finished once it is listed there; until then the
   question is unreachable from the coverage map and the coverage lint fails.
6. Write the `explanation` and at least one `reference` URL into current AWS
   docs, and set `lastVerified` to the day you checked. Name options by their
   content, never by letter or position: options shuffle on every sitting, so
   "option B" means nothing on screen, and the content lint rejects it.
7. Run `npm run check`, `npm run lint:content`, `npm run lint:distractors`, and
   `npm run lint:coverage`.

## Changing a run

The cards of the seven days are in `src/data/runs/day-N.ts`.

1. Write the front for somebody who has never heard of the service and will give
   it ten seconds. One idea, sixty words at most, ordinary words first and the AWS
   name after.
2. Pick a question for the back that the front has just made answerable. If the
   answer needs something that is on no card, change the card or the question.
3. Set `source` to the AWS page you checked the front against.
4. A question belongs to one run only. Give every new one a line in
   `src/data/clues.ts` with the words in its stem that decide the answer.
5. Run `npm run check:runs`.

If you reword a question, run it too: it fails when a clue no longer matches.

## Adding a lesson

Lessons are MDX in `src/content/lessons/`.

1. Add a new `.mdx` file. The file name without the extension is the lesson
   slug.
2. Fill the frontmatter to match the schema in `src/content.config.ts`. The
   `domain` is the exam domain of the material the lesson teaches, and the
   coverage lint checks it against the task statements the lesson is credited to.
   Set `updated` to the date you verified its facts against AWS docs. The reading
   time is worked out from the text.
3. Add the slug to the statements it covers in `src/data/blueprint.ts`. A lesson
   nothing points at is a lesson the coverage map cannot show.
4. Run `npm run sync` so the content types regenerate, then `npm run check` and
   `npm run lint:coverage`.

When you change a lesson's facts, update its `updated` date in the same change.

## Commit and pull request style

- Atomic commits. One logical change per commit. Brief, lowercase, imperative
  messages.
- No emoji in code, comments, docs, or commit messages. Plain, direct prose.
  Comments explain why, not what.
- Keep changes surgical. Do not bundle unrelated edits or drive-by refactors
  into the same pull request.
- Describe what changed and, for content, link the AWS documentation that backs
  it.

## Reporting a problem

Open an issue. If a claim no longer matches the AWS documentation, include the
lesson or question and a link to the current AWS doc so it can be fixed quickly.
