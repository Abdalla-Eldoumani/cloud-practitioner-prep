import { useRegisterSW } from "virtual:pwa-register/react";

// Browsers look for a new version when a page loads. A tab left open all day would
// never hear of one without this.
const CHECK_EVERY_MS = 60 * 60 * 1000;

// Sets up the offline copy, and offers a newer version once one is waiting. It never
// reloads by itself. `quiet` is for pages with a question on screen: the notice
// waits for the next ordinary page.
export default function ReloadPrompt({ quiet = false }: { quiet?: boolean }) {
  const {
    needRefresh: [waiting, setWaiting],
    updateServiceWorker,
  } = useRegisterSW({
    onRegisteredSW(_url, registration) {
      if (!registration) return;
      setInterval(() => registration.update().catch(() => {}), CHECK_EVERY_MS);
    },
    // Without the worker the site still works, only not offline.
    onRegisterError() {},
  });

  if (!waiting || quiet) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="card card-outlined deal fixed inset-x-4 bottom-4 z-50 mx-auto max-w-sm p-5 sm:left-auto sm:right-5 sm:mx-0"
    >
      <p className="t-sub">There&apos;s a newer version.</p>
      <p className="mt-1 text-ink-2">Reloading keeps your progress.</p>
      <div className="mt-4 flex gap-2">
        <button type="button" onClick={() => updateServiceWorker(true)} className="btn btn-primary">
          Reload
        </button>
        <button type="button" onClick={() => setWaiting(false)} className="btn btn-quiet">
          Later
        </button>
      </div>
    </div>
  );
}
