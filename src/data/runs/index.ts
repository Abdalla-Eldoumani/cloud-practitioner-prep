import type { Run } from "@/lib/types";
import { DAY_1 } from "./day-1";
import { DAY_2 } from "./day-2";
import { DAY_3 } from "./day-3";
import { DAY_4 } from "./day-4";
import { DAY_5 } from "./day-5";
import { DAY_6 } from "./day-6";
import { DAY_7 } from "./day-7";

// Study order. The order inside a day matters: a run may lean on words an
// earlier run explained.
export const ALL_RUNS: Run[] = [
  ...DAY_1,
  ...DAY_2,
  ...DAY_3,
  ...DAY_4,
  ...DAY_5,
  ...DAY_6,
  ...DAY_7,
];
