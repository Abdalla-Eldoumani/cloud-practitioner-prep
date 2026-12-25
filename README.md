# Cloud Practitioner Prep

[![CI](https://github.com/Abdalla-Eldoumani/cloud-practitioner-prep/actions/workflows/ci.yml/badge.svg)](https://github.com/Abdalla-Eldoumani/cloud-practitioner-prep/actions/workflows/ci.yml)

A free seven-day plan for the AWS Certified Cloud Practitioner exam (CLF-C02), for people who are
starting from zero. It runs in the browser, works offline, and has no accounts.

I made it to pass the exam myself. I can't sit through an hour of slides, so the material is
cut into runs of five to nine minutes. You read a card, turn it over, answer a question about
what you just read, and go to the next card.

![A question answered wrong. The right answer is green, the wrong pick is red, and the words that decide it are yellow](docs/wrong-answer.png)

This is a card after a wrong answer. The yellow words are the ones that decide the question, and
the bold ones are about the answer you picked.

You can start the week at
[cloud-practitioner-prep.vercel.app](https://cloud-practitioner-prep.vercel.app).

## What is in it

- 42 runs over seven days, a twelve-question checkpoint at the end of days one to six, and three
  full mock exams. The home page always shows one thing to do next. Most days take an hour to an
  hour and a half. Day 5 has a mock exam in it and takes two and a half hours. Day 7 has two and
  takes a bit over three.
- A question you miss returns three cards later, then the next day, then three days after that.
  Get it right on three different days and it leaves the list.
- 915 questions. They are original, never copied from the real exam, and each one has an
  explanation and a link to the AWS page behind it.
- The mock exams have 65 questions in 90 minutes, split between the four domains the way AWS
  splits them. The clock keeps running if you close the tab. A new mock takes the questions you
  have seen least.
- You can also practice one domain, the topics you miss most, or flashcards for the 109 services
  in the exam guide.
- 24 lessons with the longer version, tables for the services people mix up, one printable cheat
  sheet per domain, and a list of what to do before exam day.
- A page with every task statement in the AWS exam guide, and the runs, lessons, and questions
  that cover it.

Your progress is saved in your browser and nowhere else. If you clear the browser's data it is
gone, so the progress page can save it as a file and load it on another device.

## How far to trust it

- The content follows version 1.3 of the exam guide (October 29, 2026). Every AWS fact links to
  the AWS page it was checked against, and each lesson and answer says which month that was.
- Scores are plain percentages. AWS reports a scaled score and does not say how it gets there,
  so the site never shows one. It tells you to book after two mock exams in a row at 85 percent
  or better, which leaves room above the pass mark of 700 out of 1,000.
- The questions are my estimate of how hard the exam is. AWS does not publish that.
- The wording shouldn't give answers away. [A script](./scripts/lint-distractors.ts) plays
  somebody who knows nothing about AWS. On the questions with four options it picks the one that
  repeats a word from the question, or the only one with a comma in it, or drops the ones that
  say always and never. CI fails if a trick is right more than 40 percent of the time. The best
  one is at 33 today, and chance is 25. `npm run lint:distractors` prints all of this.
- For about one wrong option in eight the site can't find the sentence about it yet, so it opens
  the whole explanation instead.

## Run it locally

Requires Node 22.12 or newer.

```bash
git clone https://github.com/Abdalla-Eldoumani/cloud-practitioner-prep.git
cd cloud-practitioner-prep
npm install
npm run dev
```

The offline mode only runs in a build, not in `npm run dev`. `npm run build` writes the static
site to `dist/`, and `npm run preview` serves it. `npm test` builds the site and runs every check
that needs no network, which takes about half a minute.

It is built with [Astro](https://astro.build), [React](https://react.dev),
[Tailwind CSS](https://tailwindcss.com) v4, TypeScript, and MDX. Any host that serves files can
run a copy, and [docs/ARCHITECTURE.md](./docs/ARCHITECTURE.md#hosting-a-copy) says what to set.

## Contributing

Corrections are the most useful thing you can send, then questions and cards.
[docs/CONTRIBUTING.md](./docs/CONTRIBUTING.md) has the setup and the content rules, and
[docs/ARCHITECTURE.md](./docs/ARCHITECTURE.md) explains how the site is put together and how to
turn it into a site for a different exam. There is also a
[changelog](./docs/CHANGELOG.md), a [security policy](./docs/SECURITY.md), and a
[code of conduct](./docs/CODE_OF_CONDUCT.md).

## Disclaimer

This is an independent study site. It is not affiliated with, authorized by, or endorsed by
Amazon Web Services. AWS, Amazon Web Services, and related marks are trademarks of Amazon.com,
Inc. or its affiliates. Confirm the exam details on the official AWS certification site before
you register.

## License

MIT. See [LICENSE](./LICENSE).
