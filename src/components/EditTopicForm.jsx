import { useState } from "react";

function EditTopicForm({ topic, onUpdateTopic, onClose }) {
  const [title, setTitle] = useState(topic.title);
  const [status, setStatus] = useState(topic.status);
  const [progress, setProgress] = useState(topic.progress);
  const [error, setError] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();

    const trimmedTitle = title.trim();
    const numericProgress = Number(progress);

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

    const updatedTopic = {
      ...topic,
      title: trimmedTitle,
      status,
      progress: numericProgress,
    };

    onUpdateTopic(updatedTopic);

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
              Edit Learning Topic
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Update your learning progress.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-full text-slate-500 hover:bg-slate-100"
          >
            ✕
          </button>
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
          <div className="mb-6">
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

          {/* Validation Error */}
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
              Save Changes
            </button>

          </div>

        </form>
      </div>
    </div>
  );
}

export default EditTopicForm;