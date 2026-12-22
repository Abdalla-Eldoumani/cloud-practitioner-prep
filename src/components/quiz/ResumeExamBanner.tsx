import { useEffect, useState } from "react";
import { EXAM } from "@/lib/constants";
import { remainingSeconds } from "@/lib/exam";
import {
  answeredCount,
  clearSavedExam,
  confirmDiscardExam,
  readSavedExam,
  type SavedExam,
} from "@/lib/exam-save";

// Shown while a mock exam is unfinished. Its clock goes on, as the real one would.
export default function ResumeExamBanner({ className = "" }: { className?: string }) {
  const [saved, setSaved] = useState<SavedExam | null>(null);
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    setSaved(readSavedExam());
  }, []);

  useEffect(() => {
    if (!saved) return;
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, [saved]);

  if (!saved) return null;

  const remaining = remainingSeconds(EXAM.timeLimitSeconds, saved.startedAt, now);
  const mins = Math.floor(remaining / 60);
  const secs = remaining % 60;
  const answered = answeredCount(saved);

  const discard = () => {
    if (!confirmDiscardExam()) return;
    clearSavedExam();
    setSaved(null);
  };

  return (
    <div className={className}>
      <div className="flex flex-wrap items-center gap-x-5 gap-y-3 rounded-control bg-ink-1 px-5 py-3.5 text-ink-inverse">
        <p className="mr-auto">
          {remaining > 0 ? (
            <>
              <b>Your mock exam is still running.</b> {mins}:{secs.toString().padStart(2, "0")} left, {answered} of{" "}
              {saved.questionIds.length} answered.
            </>
          ) : (
            <>
              <b>Time ran out on your mock exam.</b> {answered} of {saved.questionIds.length} were answered.
            </>
          )}
        </p>
        <a href="/practice/exam#resume" className="btn min-h-10 bg-paper px-4 text-ink-1">
          {remaining > 0 ? "Go back to it" : "See the result"}
        </a>
        <button type="button" onClick={discard} className="t-small underline underline-offset-4">
          Throw it away
        </button>
      </div>
    </div>
  );
}
