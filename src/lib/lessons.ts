const WORDS_PER_MINUTE = 200;

// Counted from the text, so the number on a lesson cannot drift from the lesson.
export function lessonMinutes(body = ""): number {
  const text = body
    .replace(/^import .*$/gm, "")
    .replace(/<[^>]+>/g, " ")
    .replace(/\]\([^)]*\)/g, "]");
  const words = text.match(/[A-Za-z0-9]\S*/g)?.length ?? 0;
  return Math.max(1, Math.round(words / WORDS_PER_MINUTE));
}
