import { useEffect, useState } from "react";

import Header from "./components/Header";
import Stats from "./components/Stats";
import SearchFilter from "./components/SearchFilter";
import TopicList from "./components/TopicList";
import TopicForm from "./components/TopicForm";
import EditTopicForm from "./components/EditTopicForm";

const defaultTopics = [];

function App() {
  const [topics, setTopics] = useState(() => {
    const savedTopics = localStorage.getItem("skilltrack_topics");

    if (savedTopics) {
      return JSON.parse(savedTopics);
    }

    return defaultTopics;
  });

  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("newest");

  const [showForm, setShowForm] = useState(false);

  const [editingTopic, setEditingTopic] = useState(null);

  // Save Topics
  useEffect(() => {
    localStorage.setItem(
      "skilltrack_topics",
      JSON.stringify(topics)
    );
  }, [topics]);

  // Add Topic
  const handleAddTopic = (newTopic) => {
    setTopics((currentTopics) => [
      ...currentTopics,
      newTopic,
    ]);
  };

  // Delete Topic
  const handleDeleteTopic = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this topic?"
    );

    if (!confirmDelete) {
      return;
    }

    setTopics((currentTopics) =>
      currentTopics.filter((topic) => topic.id !== id)
    );
  };

  // Toggle Favorite
  const handleToggleFavorite = (id) => {
    setTopics((currentTopics) =>
      currentTopics.map((topic) =>
        topic.id === id
          ? {
              ...topic,
              favorite: !topic.favorite,
            }
          : topic
      )
    );
  };

  // Edit Topic
  const handleEditTopic = (topic) => {
    setEditingTopic(topic);
  };

  // Update Topic
  const handleUpdateTopic = (updatedTopic) => {
    setTopics((currentTopics) =>
      currentTopics.map((topic) =>
        topic.id === updatedTopic.id
          ? updatedTopic
          : topic
      )
    );

    setEditingTopic(null);
  };

  // Reset Topics
  const handleResetTopics = () => {
    const confirmReset = window.confirm(
      "Are you sure you want to reset all topics?"
    );

    if (!confirmReset) {
      return;
    }

    setTopics([]);
    setSearch("");
    setSortBy("newest");
  };

  // Search
  const filteredTopics = topics.filter((topic) =>
    topic.title
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  // Sort
  const sortedTopics = [...filteredTopics].sort(
    (a, b) => {
      if (sortBy === "newest") {
        return b.id - a.id;
      }

      if (sortBy === "oldest") {
        return a.id - b.id;
      }

      if (sortBy === "az") {
        return a.title.localeCompare(b.title);
      }

      if (sortBy === "progress-high") {
        return b.progress - a.progress;
      }

      if (sortBy === "progress-low") {
        return a.progress - b.progress;
      }

      return 0;
    }
  );

  return (
    <div className="min-h-screen bg-slate-50">

      <Header />

      <main className="mx-auto max-w-7xl px-6 py-8">

        {/* Page Heading */}
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">

          <div>
            <h2 className="text-3xl font-bold text-slate-900">
              Learning Dashboard
            </h2>

            <p className="mt-2 text-slate-500">
              Keep track of what you're learning and how far you've come.
            </p>
          </div>

          <button
            onClick={handleResetTopics}
            className="w-fit rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-100"
          >
            Reset Topics
          </button>

        </div>

        {/* Statistics */}
        <Stats topics={topics} />

        {/* Search + Sort */}
        <SearchFilter
          search={search}
          setSearch={setSearch}
          sortBy={sortBy}
          setSortBy={setSortBy}
        />

        {/* Topics Header */}
        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

          <div>
            <h2 className="text-xl font-bold text-slate-900">
              My Learning Topics
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              {sortedTopics.length} topics found
            </p>
          </div>

          <button
            onClick={() => setShowForm(true)}
            className="w-fit rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700"
          >
            + Add Topic
          </button>

        </div>

        {/* Topic List */}
        <TopicList
          topics={sortedTopics}
          onEdit={handleEditTopic}
          onDelete={handleDeleteTopic}
          onToggleFavorite={handleToggleFavorite}
        />

      </main>

      {/* Add Topic Modal */}
      {showForm && (
        <TopicForm
          onAddTopic={handleAddTopic}
          onClose={() => setShowForm(false)}
        />
      )}

      {/* Edit Topic Modal */}
      {editingTopic && (
        <EditTopicForm
          topic={editingTopic}
          onUpdateTopic={handleUpdateTopic}
          onClose={() => setEditingTopic(null)}
        />
      )}

    </div>
  );
}

export default App;