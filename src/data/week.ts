// The seven days, in order. The runs of a day live in src/data/runs; days one to
// six end with a checkpoint. Full mock exams come once most of the material has
// been taught, because a mock taken earlier mostly measures what you have not
// reached yet.

export interface WeekDay {
  day: number;
  title: string;
  about: string;
  mocks: string[]; // one line to go with each full mock exam of the day
}

export const WEEK: WeekDay[] = [
  {
    day: 1,
    title: "The cloud itself",
    about: "What it is, why companies move to it, and how AWS spreads it around the world.",
    mocks: [],
  },
  {
    day: 2,
    title: "Who can do what",
    about: "Your half of security, and how people and programs get in.",
    mocks: [],
  },
  {
    day: 3,
    title: "Keeping it safe",
    about: "Encryption, firewalls, the services that keep watch, and proof for an auditor.",
    mocks: [],
  },
  {
    day: 4,
    title: "Servers, networks, storage",
    about: "The services you will be asked about most.",
    mocks: [],
  },
  {
    day: 5,
    title: "Data, messages, and tools",
    about: "Databases, queues, AI, analytics, and the services that get one question each.",
    mocks: ["Billing comes tomorrow, so don't worry about those questions."],
  },
  {
    day: 6,
    title: "Money, support, moving",
    about: "What things cost, who helps you, and how a company moves in.",
    mocks: [],
  },
  {
    day: 7,
    title: "Mix-ups and mocks",
    about: "The names people confuse, then two full exams.",
    mocks: [
      "You have seen everything it can ask about.",
      "Take a few hours off after the last one, or leave this for tomorrow.",
    ],
  },
];

export const CHECKPOINT_DAYS = [1, 2, 3, 4, 5, 6] as const;

export const checkpointKey = (day: number) => `checkpoint-${day}`;
