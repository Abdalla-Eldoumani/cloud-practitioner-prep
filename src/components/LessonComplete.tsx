import { useStore } from "@nanostores/react";
import { $progress, markLessonComplete } from "@/lib/store";

export default function LessonComplete({ slug }: { slug: string }) {
  const read = useStore($progress).completedLessons.includes(slug);
  return (
    <button
      type="button"
      aria-pressed={read}
      onClick={() => markLessonComplete(slug, !read)}
      className={`btn ${read ? "btn-secondary" : "btn-primary"}`}
    >
      {read && (
        <svg width="16" height="16" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="m2.5 7.5 3 3 6-7" />
        </svg>
      )}
      {read ? "Read" : "I've read this"}
    </button>
  );
}
