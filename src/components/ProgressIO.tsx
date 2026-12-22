import { useState } from "react";
import { saveProgress, storageAvailable } from "@/lib/progress";
import { exportProgress, importProgress } from "@/lib/progress-io";
import { $progress, startOver } from "@/lib/store";

// Progress is a file you own: save it, put it on another computer, or erase it.
// A file from outside is checked before anything is replaced, and its text is only
// ever shown as text.
export default function ProgressIO() {
  const [said, setSaid] = useState("");
  const [erasing, setErasing] = useState(false);

  function save() {
    const url = URL.createObjectURL(new Blob([exportProgress($progress.get())], { type: "application/json" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = `cloud-practitioner-progress-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setSaid("Saved to your downloads.");
  }

  async function load(event: React.ChangeEvent<HTMLInputElement>) {
    const input = event.currentTarget;
    const file = input.files?.[0];
    // Cleared so that choosing the same file twice still counts as a change.
    input.value = "";
    if (!file) return;
    const result = importProgress(await file.text().catch(() => ""));
    if (!result.ok) return setSaid(`That file did not work. ${result.error}`);
    if (!window.confirm("Replace the progress in this browser with the one in the file?")) return;
    $progress.set(result.state);
    saveProgress(result.state);
    setSaid(storageAvailable() ? "Loaded." : "Loaded, but this browser will not keep it after you close the page.");
  }

  return (
    <section className="mt-14 border-t border-line-1 pt-8">
      <h2 className="t-title">Your data</h2>
      <p className="mt-2 max-w-[42rem] text-ink-2">
        Your progress is kept in this browser and nowhere else. To carry on somewhere else, save it as a file here and
        load it there.
      </p>
      {erasing ? (
        <div className="mt-5 max-w-[42rem] rounded-card bg-err-fill px-5 py-5">
          <p>
            <b>This erases everything:</b> every run, score, and mistake in this browser. It cannot be undone, so save a
            copy first if you may want it back.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <button type="button" autoFocus onClick={() => setErasing(false)} className="btn btn-primary">
              Keep it
            </button>
            <button type="button" onClick={save} className="btn btn-secondary">
              Save a copy
            </button>
            <button
              type="button"
              onClick={() => {
                startOver();
                setErasing(false);
                setSaid("Erased. Day 1 is waiting.");
              }}
              className="btn btn-danger"
            >
              Erase everything
            </button>
          </div>
        </div>
      ) : (
        <div className="mt-5 flex flex-wrap gap-2">
          <button type="button" onClick={save} className="btn btn-secondary">
            Save a copy
          </button>
          <label className="btn btn-secondary cursor-pointer focus-within:outline-3 focus-within:outline-offset-2 focus-within:outline-ink-1">
            Load a copy
            <input type="file" accept="application/json" onChange={load} className="sr-only" />
          </label>
          <button type="button" onClick={() => setErasing(true)} className="btn btn-quiet">
            Start over
          </button>
        </div>
      )}
      <p role="status" className="mt-3 min-h-6 text-ink-2">
        {said}
      </p>
    </section>
  );
}
