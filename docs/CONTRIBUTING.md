# Contributing

Corrections are the most useful thing you can send. After that come new questions, cards, and
lessons. For anything bigger than a small fix, open an issue first so we can agree on it.

## Setup

You need Node 22.12 or newer.

```bash
git clone https://github.com/Abdalla-Eldoumani/cloud-practitioner-prep.git
cd cloud-practitioner-prep
npm install
npm run dev
```

Before you open a pull request, run `npm test`. It builds the site, checks the types, and runs
every check that needs no network. While you work, the check for what you changed is quicker:

| You changed | Run |
| --- | --- |
| A question | `npm run lint:content`, `npm run lint:distractors`, `npm run lint:coverage`, and `npm run check:runs` |
| A card in the week | `npm run check:runs` |
| A lesson | `npm run sync`, then `npm run lint:coverage` |
| A service | `npm run lint:catalog` |
| A link to an AWS page | `npm run lint:links:live`, which opens every page |

CI runs `npm test` and the live link check on every push.

## Rules for content

- Write your own questions, from the public exam guide and the AWS documentation. Never copy,
  paraphrase, or rebuild a question from the real exam, and never use leaked ones.
- Check every AWS fact against the AWS documentation while you write it, and link the page.
- Say why the right answer is right and why each wrong one is wrong. Name an option by what it says
  and never by its letter, because the options are shuffled every time.
- Give each wrong option words of its own in the explanation. When somebody picks it, the site looks
  for the sentence with those words and shows it. `lint:content` lists the ones it can't find.
- Make the wrong answers believable, and don't let the right one stand out by its length or its
  wording. `lint:distractors` tests this.
- Scores are plain percentages. Never show one as an AWS scaled score.
- Use AWS names only to say what the material is about. Nothing here may look endorsed by AWS.

## Adding a question

1. Put it in the file for its topic in `src/data/questions/`. The number in the file name is the
   exam domain, and it has to be the question's `domain` too. A new file has to be added to
   `ALL_QUESTIONS` in `index.ts`.
2. Give it an `id` that nothing else has. Saved progress is stored under the id, so an id never
   changes afterwards.
3. A `single` question has one right answer. A `multi` question has two or more.
4. Pick a `topic` that `src/data/blueprint.ts` lists under that domain. If you need a new one, add
   it there as well.
5. Set `lastVerified` to the day you opened the AWS page and checked the facts. Leave it alone when
   you only change the wording, because the site shows it.

## Changing a run

The cards of the seven days are in `src/data/runs/day-N.ts`.

1. Write the front for somebody who has never heard of the service and will give it ten seconds: one
   idea, sixty words at most, ordinary words first and the AWS name after.
2. For the back, pick a question that the front has just made answerable. If the answer needs
   something that is on no card, change the card or the question.
3. Set `source` to the AWS page you checked the front against.
4. A question belongs to one run only. Give every new one a line in `src/data/clues.ts` with the
   words in its stem that decide the answer.

If you reword a question, `check:runs` tells you when its clue no longer matches.

## Adding a lesson

Lessons are MDX files in `src/content/lessons/`, and the file name is the address.

1. Fill in the frontmatter to match `src/content.config.ts`. Set `updated` to the day you checked
   the facts, and change it whenever the facts change.
2. Add the lesson to the task statements it covers in `src/data/blueprint.ts`.

## Commits and pull requests

- One change per commit, with a short message in lowercase that says what the commit does.
- Comments say why, not what. No emoji.
- Leave unrelated changes out, and link the AWS page behind a change to the content.
