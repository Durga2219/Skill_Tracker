function TopicCard({ topic, onEdit, onDelete, onToggleFavorite }) {
  const getStatusStyle = () => {
    if (topic.status === "Completed") {
      return "bg-green-100 text-green-700";
    }

    if (topic.status === "In Progress") {
      return "bg-yellow-100 text-yellow-700";
    }

    return "bg-slate-100 text-slate-600";
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md">

      {/* Header */}
      <div className="flex items-start justify-between gap-4">

        <div>
          <h3 className="text-lg font-semibold text-slate-900">
            {topic.title}
          </h3>
        </div>

        <div className="flex items-center gap-2">

          <button
            onClick={() => onToggleFavorite(topic.id)}
            className="text-xl transition hover:scale-110"
            title="Toggle Favorite"
          >
            {topic.favorite ? "⭐" : "☆"}
          </button>

          <span
            className={`whitespace-nowrap rounded-full px-3 py-1 text-xs font-semibold ${getStatusStyle()}`}
          >
            {topic.status}
          </span>

        </div>

      </div>

      {/* Progress */}
      <div className="mt-5">

        <div className="mb-2 flex items-center justify-between">
          <span className="text-xs text-slate-500">
            Progress
          </span>

          <span className="text-xs font-semibold text-slate-700">
            {topic.progress}%
          </span>
        </div>

        <div className="h-2 overflow-hidden rounded-full bg-slate-100">
          <div
            className="h-full rounded-full bg-indigo-600 transition-all"
            style={{ width: `${topic.progress}%` }}
          ></div>
        </div>

      </div>

      {/* Actions */}
      <div className="mt-5 flex gap-2 border-t border-slate-100 pt-4">

        <button
          onClick={() => onEdit(topic)}
          className="flex-1 rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-50"
        >
          ✏️ Edit
        </button>

        <button
          onClick={() => onDelete(topic.id)}
          className="flex-1 rounded-lg border border-red-200 px-3 py-2 text-sm font-medium text-red-600 transition hover:bg-red-50"
        >
          🗑️ Delete
        </button>

      </div>

    </div>
  );
}

export default TopicCard;