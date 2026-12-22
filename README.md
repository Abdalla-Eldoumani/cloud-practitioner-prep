# Cloud Practitioner Prep

[![CI](https://github.com/Abdalla-Eldoumani/cloud-practitioner-prep/actions/workflows/ci.yml/badge.svg)](https://github.com/Abdalla-Eldoumani/cloud-practitioner-prep/actions/workflows/ci.yml)

A free seven-day plan for the AWS Certified Cloud Practitioner exam (CLF-C02):
[cloud-practitioner-prep.vercel.app](https://cloud-practitioner-prep.vercel.app).
It starts from no cloud background, runs in the browser, works offline, and has no accounts.

I made it to pass the exam myself. I can't sit through an hour of slides, so the material is
cut into runs of five to eight minutes. You read a card, turn it over, answer a question about
what you just read, and go to the next card.

## What is in it

- **The week.** 42 runs, a twelve-question checkpoint at the end of days one to six, and three
  full mock exams. The home page always shows one thing to do next. Most days take about an
  hour, and the two days with mock exams take around three.
- **Your mistakes come back.** A question you miss returns three cards later, then the next day,
  then three days after that. Get it right on three different days and it leaves the list.
- **961 questions.** They are original, never copied from the real exam. Each one has an
  explanation and a link to the AWS page behind it.
- **Mock exams.** 65 questions in 90 minutes, split between the four domains the way AWS splits
  them. The clock keeps running if you close the tab. A new mock takes the questions you have
  seen least.
- **More practice when you want it.** By domain, from the topics you miss most, or flashcards
  for the 109 services in the exam guide.
- **Things to look up.** 24 lessons with the longer version, tables for the services people mix
  up, one printable cheat sheet per domain, and a list of what to do before exam day.
- **What the exam covers.** Every task statement in the AWS exam guide, with the runs, lessons,
  and questions that cover it.

Your progress is saved in your browser and nowhere else. If you clear the browser's data it is
gone, so the progress page can save it as a file and load it on another device.

## How far to trust it

- The content follows version 1.3 of the exam guide (October 29, 2026). Every AWS fact links to
  the AWS page it was checked against, and each lesson and question carries the date of the
  check.
- Scores are plain percentages. AWS reports a scaled score and does not say how it gets there,
  so the site never shows one. It tells you to book after two mock exams in a row at 85 percent
  or better, which leaves room above the pass mark of 700 out of 1,000.
- The questions are my estimate of how hard the exam is. AWS does not publish that.
- The wording should not give answers away. A script tries the usual guessing tricks on the
  whole question bank, and CI fails if one of them works. Somebody who only looks at the wording
  gets 33 percent of the four-option questions right, where chance is 25.

## Run it locally

Requires Node 22.12 or newer.

```bash
git clone https://github.com/Abdalla-Eldoumani/cloud-practitioner-prep.git
cd cloud-practitioner-prep
npm install
npm run dev
```

`npm run build` type-checks and writes the static site to `dist/`, and `npm run preview` serves
it. The offline mode only runs in a build, not in `npm run dev`. The content has checks of its
own, which CI runs on every push. They are listed in
[docs/CONTRIBUTING.md](./docs/CONTRIBUTING.md).

It is built with [Astro](https://astro.build), [React](https://react.dev),
[Tailwind CSS](https://tailwindcss.com) v4, TypeScript, and MDX.

## Deploy

The build is static, so any host that serves files will do. Set `SITE_URL` to your origin (it
feeds the sitemap and the canonical links) and change the `Sitemap:` line in
`public/robots.txt` to match:

```bash
SITE_URL=https://your-domain.example npm run build
```

Upload `dist/`, or point a host at the repo with the build command `npm run build` and the
output directory `dist/`. [Vercel](https://vercel.com) works with its defaults.

## Contributing

Corrections are the most useful thing you can send, then questions and cards.
[docs/CONTRIBUTING.md](./docs/CONTRIBUTING.md) has the setup and the content rules, and
[docs/ARCHITECTURE.md](./docs/ARCHITECTURE.md) explains how the site is put together and how to
turn it into a site for a different exam. The rest is in [docs/](./docs/README.md): the
[changelog](./docs/CHANGELOG.md), the [security policy](./docs/SECURITY.md), and the
[code of conduct](./docs/CODE_OF_CONDUCT.md).

## Disclaimer

This is an independent study site. It is not affiliated with, authorized by, or endorsed by
Amazon Web Services. AWS, Amazon Web Services, and related marks are trademarks of Amazon.com,
Inc. or its affiliates. Confirm the exam details on the official AWS certification site before
you register.

## License

MIT. See [LICENSE](./LICENSE).
