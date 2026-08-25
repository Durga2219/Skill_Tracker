import { useState } from "react";

function TopicForm({ onAddTopic, onClose }) {
  const [title, setTitle] = useState("");
  const [status, setStatus] = useState("Not Started");
  const [progress, setProgress] = useState(0);

  const [goalHours, setGoalHours] = useState("");
  const [dueDate, setDueDate] = useState("");

  const [error, setError] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();

    const trimmedTitle = title.trim();
    const numericProgress = Number(progress);
    const numericGoalHours = Number(goalHours);

    if (!trimmedTitle) {
      setError("Please enter a topic name.");
      return;
    }

    if (numericProgress < 0 || numericProgress > 100) {
      setError("Progress must be between 0 and 100.");
      return;
    }

    if (status === "Not Started" && numericProgress !== 0) {
      setError("Not Started topics must have 0% progress.");
      return;
    }

    if (status === "Completed" && numericProgress !== 100) {
      setError("Completed topics must have 100% progress.");
      return;
    }

    if (
      status === "In Progress" &&
      (numericProgress === 0 || numericProgress === 100)
    ) {
      setError(
        "In Progress topics must have progress between 1% and 99%."
      );
      return;
    }

    if (numericGoalHours < 0) {
      setError("Learning goal cannot be negative.");
      return;
    }

    const newTopic = {
      id: Date.now(),
      title: trimmedTitle,
      status,
      progress: numericProgress,
      goalHours: numericGoalHours,
      dueDate,
    };

    onAddTopic(newTopic);

    setTitle("");
    setStatus("Not Started");
    setProgress(0);
    setGoalHours("");
    setDueDate("");
    setError("");

    onClose();
  };

  const handleStatusChange = (event) => {
    const newStatus = event.target.value;

    setStatus(newStatus);
    setError("");

    if (newStatus === "Not Started") {
      setProgress(0);
    }

    if (newStatus === "Completed") {
      setProgress(100);
    }

    if (newStatus === "In Progress" && progress === 0) {
      setProgress(50);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 px-4">
      <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl">

        <div className="mb-6 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-slate-900">
              Add Learning Topic
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Add a new topic to your learning journey.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-full text-slate-500 hover:bg-slate-100 hover:text-slate-700"
          >
            X          </button>
        </div>

        <form onSubmit={handleSubmit}>

          {/* Topic Name */}
          <div className="mb-4">
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Topic Name
            </label>

            <input
              type="text"
              value={title}
              onChange={(event) => {
                setTitle(event.target.value);
                setError("");
              }}
              placeholder="Example: React Hooks"
              className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
            />
          </div>

          {/* Status */}
          <div className="mb-4">
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Status
            </label>

            <select
              value={status}
              onChange={handleStatusChange}
              className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
            >
              <option value="Not Started">Not Started</option>
              <option value="In Progress">In Progress</option>
              <option value="Completed">Completed</option>
            </select>
          </div>

          {/* Progress */}
          <div className="mb-4">
            <div className="mb-2 flex items-center justify-between">
              <label className="text-sm font-medium text-slate-700">
                Progress
              </label>

              <span className="text-sm font-semibold text-indigo-600">
                {progress}%
              </span>
            </div>

            <input
              type="range"
              min="0"
              max="100"
              value={progress}
              onChange={(event) => {
                setProgress(Number(event.target.value));
                setError("");
              }}
              className="w-full accent-indigo-600"
            />
          </div>

          {/* Learning Goal */}
          <div className="mb-4">
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Learning Goal
            </label>

            <div className="relative">
              <input
                type="number"
                min="0"
                value={goalHours}
                onChange={(event) => {
                  setGoalHours(event.target.value);
                  setError("");
                }}
                placeholder="Example: 10"
                className="w-full rounded-lg border border-slate-300 px-4 py-2.5 pr-16 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
              />

              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-sm text-slate-400">
                hours
              </span>
            </div>
          </div>

          {/* Due Date */}
          <div className="mb-6">
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Due Date
            </label>

            <input
              type="date"
              value={dueDate}
              onChange={(event) => {
                setDueDate(event.target.value);
                setError("");
              }}
              className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
            />
          </div>

          {/* Error */}
          {error && (
            <div className="mb-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
              {error}
            </div>
          )}

          {/* Buttons */}
          <div className="flex justify-end gap-3">

            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
            >
              Add Topic
            </button>

          </div>

        </form>
      </div>
    </div>
  );
}

export default TopicForm;