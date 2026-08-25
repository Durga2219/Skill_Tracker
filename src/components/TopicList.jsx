import TopicCard from "./TopicCard";

function TopicList({
  topics,
  onEdit,
  onDelete,
  onToggleFavorite,
}) {
  if (topics.length === 0) {
    return (
      <div className="mt-6 rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">

        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-indigo-50 text-3xl">
          📚
        </div>

        <h3 className="mt-5 text-xl font-bold text-slate-800">
          No learning topics found
        </h3>

        <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">
          There are no topics matching your current search or filter.
          Try changing the filter or add a new learning topic.
        </p>

      </div>
    );
  }

  return (
    <div className="mt-6 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
      {topics.map((topic) => (
       <TopicCard
  key={topic.id}
  topic={topic}
  onEdit={onEdit}
  onDelete={onDelete}
  onToggleFavorite={onToggleFavorite}
/>
      ))}
    </div>
  );
}

export default TopicList;