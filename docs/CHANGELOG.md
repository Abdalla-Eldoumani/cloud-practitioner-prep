# Changelog

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and the versions follow
[semantic versioning](https://semver.org/spec/v2.0.0.html).

## [3.0.0] - 2026-12-27

### Added

- 42 runs over seven days. A run is five to seven cards on one idea: read the front, answer the
  back, and finish in five to nine minutes. Together they name every service on the exam's list.
- A checkpoint at the end of days one to six: twelve questions with no feedback until you hand them
  in.
- A clue for each of the 552 questions the runs ask: the words that decide it. The site highlights
  them once you have answered.
- "I guessed. Ask me again another day", under a right answer.
- After a wrong answer, the sentence that says why that one is wrong, with the part about it in bold.
  For about one wrong option in eight there is no such sentence yet, and the whole explanation opens.
- The month an answer was last checked against AWS, under every answer.
- A lesson on developer, business, desktop, and IoT services, and sections on AWS Backup, Elastic
  Disaster Recovery, Transit Gateway, Directory Service, software licensing, rightsizing, the
  smaller governance tools, and where AWS publishes security information. The exam guide lists all
  of these and no lesson covered them.
- 54 questions on those topics, on the current support plans, on Capacity Reservations, on writing
  your own IAM policy, and on the free resources, teams, and partner programs the exam guide names.
- A checklist on the exam-day page, with the half hour extra for people whose first language is not
  English, the ID rules, and how late you can move a booking.
- `check:runs`, which checks the cards and plays through the runs. The coverage check now fails when
  a service on the exam's list is missing from the lessons or is never the subject of a question. It
  used to miss 22 of them.
- `npm test`, which builds the site and runs every check that needs no network.

### Changed

- A new design. The site is a pack of index cards: a front that teaches, a back that asks, and one
  color for each exam domain. The home page shows the seven days and the one thing to do next. The
  fonts are Gabarito and Atkinson Hyperlegible Next.
- The lessons are rewritten in plain words and are 30 percent shorter. The service list, the
  comparison tables, and 257 explanations are rewritten too. The facts have not changed.
- Missed questions come back three cards later, the next day, and three days after that, and leave
  the list once you have been right on three different days. A day opens with at most ten of them.
- The site says to book the exam only after two mock exams in a row at 85 percent or better.
- Flashcards ask what each of the 109 services is for, fifteen at a time, starting with the ones you
  did not know. Missed questions have their own page instead.
- The diagrams can be read and used on a phone.
- After an answer, the reason and the next button are on screen without scrolling. On a phone the
  wrong answers you did not pick fold away until you ask why they are wrong.
- The reading time of a lesson is worked out from its text. The old times were typed in by hand and
  about three times too long.
- The practice pages weigh between 14 and 91 KB, down from between 277 KB and 1.9 MB. The question
  bank is now one file that they share and the browser keeps.
- The page about what the exam covers lists the runs for each task statement.
- The notice about a newer version waits until there is no question on screen.
- Content follows version 1.3 of the exam guide (October 29, 2026). The support plans are Basic,
  Business Support+, Enterprise Support, and Unified Operations. Amazon QuickSight is now Amazon
  Quick. AWS Migration Hub and Application Discovery Service carry their March 31, 2027 retirement
  date.
- Well-Architected content follows the framework AWS rewrote on November 16, 2026. Three cost
  principles and several others have new names, and 76 questions cite the new pages. The link check
  rejects the old pillar papers, which AWS kept only for reference. Links to the exam guide use its
  new address.
- An AWS Lambda function can run for 30 minutes at a time, up from 15. The lesson says so and
  mentions the old number, and the question no longer depends on it.
- Amazon EBS now has volumes that span two Availability Zones, which one question offered as a wrong
  answer. The EBS questions and the storage lesson say what happens by default.
- Reworded 242 questions whose wording gave the answer away. The right option was the only one that
  repeated a word from the question, or the only one with a comma, or the wrong ones said always and
  never. Somebody who knows nothing about AWS could get 49 percent of the four-option questions
  right that way. Now it is 33 percent, and chance is 25. On questions with two answers it went from
  35 percent to 12, and chance is 10. `lint:distractors` plays these guessing strategies against the
  bank and fails if one of them works.
- 915 questions, down from 961. 57 asked what another one already asked, and 11 new ones are in.
  `lint:content` fails when two questions have the same answer and much the same words.
- The date on a question is the last day it was compared with its AWS page. For 764 questions that
  is December 27, 2026, and for the other 151 it is December 22.
- The length of a run counts the questions you miss and see again. Most days come out above an hour.
- A checkpoint with fewer than nine right names the run with the most misses first, and three at
  most.
- The guides in `docs/` are shorter.
- Vite and the build tools under it are past two critical and four high security advisories. None of
  that code reaches the browser.

### Fixed

- Two questions counted something as wrong that AWS has since made possible: an encrypted read
  replica of an unencrypted RDS database, and a shared file system on top of an S3 bucket.
- One explanation still gave Lambda 15 minutes. AWS Infrastructure Composer, which AWS retired, and
  SageMaker Ground Truth, which takes no new customers, are no longer among the wrong answers.
- With the site open in two tabs, the second one wrote over what the first had saved.
- A mock exam you walked away from put every question you never saw on the list of mistakes.
- A mistake on a question that has since left the bank kept the home page on "First, 3 you missed".
- The finish card says so when the browser saves nothing. It used to promise that misses come back.
- The deployed site did not work offline. The offline worker saves every page when it installs, and
  the host answers one of them, the "not found" page, with an error, which stopped the whole
  install. Where it did install, choosing a service in the search box opened the home page, because
  it did not recognize an address with a query in it. Both are fixed, and the offline copy is 40
  percent smaller.
- One value of the wrong kind in a saved progress file could keep every page from loading. Such a
  value is now left out.
- The weak-spot practice could name topics you had never missed.
- Escape closes the search from anywhere in it. It used to work only while the cursor was in the
  text field.

### Removed

- The step that asked how sure you were before it showed the answer.
- The AWS Snow Family, Amazon Kendra, AWS AppSync, and AWS Audit Manager, which AWS took off the
  exam's list, and the four questions that asked about the Snow Family or DataSync.

## [2.3.1] - 2026-10-03

### Fixed

- The header no longer overflows the page at tablet widths. Between 768 and
  1023 pixels the full navigation did not fit and caused a sideways scroll; the
  compact Index menu now covers every width below 1024 pixels.

### Security

- Upgraded to Astro 7 and refreshed the dependency tree, clearing every
  published advisory that has a patched release, including a critical one in
  Astro 6. Two advisories with no patched release yet remain, in packages that
  run only at build time; the published site is static and does not use the
  affected code paths.

## [2.3.0] - 2026-10-03

### Changed

- Answer length no longer hints at the correct option. In single-answer
  questions the correct option was the longest 56 percent of the time; it is now
  the longest about 20 percent of the time and the shortest about 20 percent,
  close to chance at both ends. Multi-answer questions no longer tend to have the
  longest options as the correct pair.
- Every wrong answer that could be ruled out without any AWS knowledge was
  replaced across the whole bank, about 700 options in all: non-AWS products,
  physical objects, concepts from an unrelated area, and options that say to do
  something obviously bad. Each replacement is a realistic mistake from the same
  topic, such as a neighboring AWS service, a real but wrong feature, or a
  common misconception, and each explanation now says why it is wrong.
- Facts brought up to date with current AWS documentation: Free Tier sign-up
  credit expiry, the closure of AWS Migration Hub and AWS Snowball Edge to new
  customers and the Snowball end-of-support date, the current names AWS
  Transform MGN, AWS Security Hub CSPM, and Amazon Quick Sight, the EventBridge
  Custom Event Bus, and the Well-Architected wording for elasticity.
- Every question and catalog reference now opens the page that states its fact
  directly, with no redirect.
- A new `lint:distractors` check runs in CI and holds every answer length rank
  near chance.

## [2.2.0] - 2026-07-29

A full content audit against current AWS documentation and the official CLF-C02
exam guide. Every question and every lesson was re-read against the live source
and corrected where AWS had moved on.

### Added

- A governance and compliance lesson covering AWS Artifact, compliance programs
  and third-party attestation, AWS Organizations with organizational units and
  service control policies, AWS Control Tower, and the account as an isolation
  boundary.
- Twenty-five new Domain 1 questions, and nine replacements for questions on
  subjects the exam guide does not cover. The bank is now 911 questions.
- Lesson coverage for subjects the questions tested but no lesson taught:
  machine images and the EC2 instance lifecycle, the full set of EC2 purchase
  options, S3 Lifecycle and S3 security, EBS snapshots and instance store,
  Multi-AZ deployments and read replicas, VPC CIDR blocks and endpoints, Route 53
  routing policies, launch templates, the cloud deployment models, disaster
  recovery, and the Well-Architected design principles.

### Changed

- Every question re-verified against current AWS documentation, with its
  reference updated where the page it cited had been archived or replaced.
- Domain tags realigned to the exam guide's own task statements. Global
  infrastructure questions now sit in Domain 3 and migration questions in Domain
  1, matching where the guide files those statements. Saved progress is keyed by
  question id, which never changes, so nothing is lost.
- Service catalog and cheat sheets refreshed for AWS renames and retirements,
  including Amazon SageMaker AI, the AWS Health Dashboard, AWS Security Hub CSPM,
  and the ElastiCache engine list.
- Support plan pages updated for the announced AWS support plan transition, with
  the end-of-support date stated alongside the tiers the exam still names.
- Exam-day identification requirements corrected: two forms of ID at a test
  center, one primary ID for an online proctored exam.
- The retake wait after a failed exam corrected to 14 days.
- Stricter content checks: the coverage map now fails when a question is
  unreachable from it or when a lesson is credited outside its domain, the
  option-letter guard covers distractor rationales as well as explanations, the
  link checker flags archived AWS pages, and community forum posts are no longer
  an acceptable reference.

## [2.1.0] - 2026-07-17

A redesign of the whole site.

### Added

- A banner on the home and practice pages that takes you back to a mock exam you started, with its
  remaining time intact.
- A grid of all the questions in the exam room, with the flagged ones marked. On a small screen it
  opens from the bottom.

### Changed

- New fonts: Archivo for the interface, Literata for the lessons, and Sometype Mono for figures and
  labels.
- The home page, the lessons, the exam room, the results, the progress page, the catalog, and the
  cheat sheets share one set of colors and sizes. The results list what you missed first.
- The timer, progress, and flag controls of the exam room are in one bar, with keyboard shortcuts
  for flagging and for opening the grid.

## [2.0.0] - 2026-06-25

### Added

- A service catalog with every AWS service the exam can ask about, a search, a filter by domain, and
  comparison cards for the pairs that are easy to confuse.
- Interactive diagrams in the lessons, each with a question.
- A drill that asks more questions from your weakest domains.
- Flashcards for the catalog and for the questions you missed.
- A review queue that brings missed and flagged questions back after a while.
- A page that shows which lessons and questions cover each CLF-C02 task statement.
- Printable cheat sheets for each domain and an exam-day guide.
- A dashboard with your score in each domain and the trend of your mock exams.
- Mock exams weighted by domain that you can repeat, and that prefer questions you have not seen.
- Progress can be saved to a JSON file and loaded again.
- A search box (Cmd/Ctrl+K) and keyboard shortcuts.
- The site can be installed and works offline.
- Structured data and descriptions on every page for search engines.
- An architecture guide, a contributing guide, a security policy, and a code of conduct.

### Changed

- Every AWS fact checked again against the AWS documentation.
- Every question explains why each wrong answer is wrong.
- Stricter security headers: a Content-Security-Policy, HSTS, a cross-origin opener policy, and a
  permissions policy.
- CI checks the types, the content, and the behavior of every change.

## [1.0.0] - 2026-06-23

### Added

- Initial release: lessons across the four exam domains, original practice
  questions with explanations and documentation links, a full timed mock exam, a
  review queue, progress tracking in the browser, and light and dark themes.

[3.0.0]: https://github.com/Abdalla-Eldoumani/cloud-practitioner-prep/compare/v2.3.1...v3.0.0
[2.3.1]: https://github.com/Abdalla-Eldoumani/cloud-practitioner-prep/releases/tag/v2.3.1
[2.3.0]: https://github.com/Abdalla-Eldoumani/cloud-practitioner-prep/releases/tag/v2.3.0
[2.2.0]: https://github.com/Abdalla-Eldoumani/cloud-practitioner-prep/releases/tag/v2.2.0
[2.1.0]: https://github.com/Abdalla-Eldoumani/cloud-practitioner-prep/releases/tag/v2.1.0
[2.0.0]: https://github.com/Abdalla-Eldoumani/cloud-practitioner-prep/releases/tag/v2.0.0
[1.0.0]: https://github.com/Abdalla-Eldoumani/cloud-practitioner-prep/releases/tag/v1.0
