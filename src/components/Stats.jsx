function Stats({ topics }) {
  const total = topics.length;

  const completed = topics.filter(
    (topic) => topic.status === "Completed"
  ).length;

  const inProgress = topics.filter(
    (topic) => topic.status === "In Progress"
  ).length;

  const notStarted = topics.filter(
    (topic) => topic.status === "Not Started"
  ).length;

  const favoriteTopics = topics.filter(
    (topic) => topic.favorite
  ).length;

  const totalGoalHours = topics.reduce(
    (totalHours, topic) =>
      totalHours + (Number(topic.goalHours) || 0),
    0
  );

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const overdueTopics = topics.filter((topic) => {
    if (!topic.dueDate || topic.status === "Completed") {
      return false;
    }

    const dueDate = new Date(topic.dueDate);
    dueDate.setHours(0, 0, 0, 0);

    return dueDate < today;
  }).length;

  const upcomingTopics = topics.filter((topic) => {
    if (!topic.dueDate || topic.status === "Completed") {
      return false;
    }

    const dueDate = new Date(topic.dueDate);
    dueDate.setHours(0, 0, 0, 0);

    return dueDate >= today;
  }).length;

  const overallProgress =
    total === 0
      ? 0
      : Math.round(
          topics.reduce(
            (totalProgress, topic) =>
              totalProgress + topic.progress,
            0
          ) / total
        );

  // Study Streak
  const getStudyStreak = () => {
    if (topics.length === 0) {
      return 0;
    }

    const studyDates = [
      ...new Set(
        topics.map((topic) => {
          const date = new Date(topic.id);

          return new Date(
            date.getFullYear(),
            date.getMonth(),
            date.getDate()
          ).getTime();
        })
      ),
    ].sort((a, b) => b - a);

    let streak = 1;

    for (let i = 0; i < studyDates.length - 1; i++) {
      const difference =
        studyDates[i] - studyDates[i + 1];

      const oneDay = 24 * 60 * 60 * 1000;

      if (difference === oneDay) {
        streak++;
      } else {
        break;
      }
    }

    return streak;
  };

  const studyStreak = getStudyStreak();

  const stats = [
    {
      title: "Total Topics",
      value: total,
      description: "Topics you're learning",
    },
    {
      title: "Completed",
      value: completed,
      description: "Topics completed",
    },
    {
      title: "In Progress",
      value: inProgress,
      description: "Currently learning",
    },
    {
      title: "Not Started",
      value: notStarted,
      description: "Yet to begin",
    },
    {
      title: "Study Streak 🔥",
      value: `${studyStreak} Days`,
      description: "Consecutive learning days",
    },
    {
      title: "Favorites ⭐",
      value: favoriteTopics,
      description: "Favorite learning topics",
    },
    {
      title: "Learning Goals 🎯",
      value: `${totalGoalHours}h`,
      description: "Total goal hours",
    },
    {
      title: "Upcoming 📅",
      value: upcomingTopics,
      description: "Topics with due dates",
    },
    {
      title: "Overdue ⚠️",
      value: overdueTopics,
      description: "Topics past their due date",
    },
  ];
    return (
  <div>
    {/* Dashboard Analytics */}
    <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">

      {stats.map((stat) => (
        <div
          key={stat.title}
          className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
        >
          <p className="truncate text-xs font-medium text-slate-500">
            {stat.title}
          </p>

          <p className="mt-1 text-2xl font-bold text-slate-900">
            {stat.value}
          </p>

          <p className="mt-1 truncate text-xs text-slate-400">
            {stat.description}
          </p>
        </div>
      ))}

    </div>

    {/* Overall Progress */}
    <div className="mt-4 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">

      <div className="flex items-center justify-between gap-4">

        <div>
          <h3 className="text-sm font-semibold text-slate-900">
            Overall Progress
          </h3>

          <p className="mt-1 text-xs text-slate-500">
            Your average learning progress
          </p>
        </div>

        <span className="text-xl font-bold text-indigo-600">
          {overallProgress}%
        </span>

      </div>

      <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-100">
        <div
          className="h-full rounded-full bg-indigo-600 transition-all duration-500"
          style={{
            width: `${overallProgress}%`,
          }}
        ></div>
      </div>

    </div>
  </div>
);

}

export default Stats; 