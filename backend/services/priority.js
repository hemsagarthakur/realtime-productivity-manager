const HOUR = 1000 * 60 * 60;
const DAY = HOUR * 24;

export const calculatePriorityScore = (task, now = new Date()) => {
  const createdAt = new Date(task.createdAt);
  const deadline = new Date(task.deadline);
  const ageWeight = Math.max(0, now.getTime() - createdAt.getTime()) / HOUR;
  const msUntilDeadline = deadline.getTime() - now.getTime();

  if (msUntilDeadline <= 0 && task.status !== "Completed") {
    const overdueHours = Math.abs(msUntilDeadline) / HOUR;
    return Math.round(10000 + overdueHours + ageWeight);
  }

  const daysUntilDeadline = msUntilDeadline / DAY;
  const proximityWeight = Math.max(0, 240 - daysUntilDeadline * 24);
  const completionPenalty = task.status === "Completed" ? -5000 : 0;

  return Math.round(ageWeight + proximityWeight + completionPenalty);
};

export const enrichTask = (task, now = new Date()) => {
  const raw = typeof task.toObject === "function" ? task.toObject() : task;
  const deadline = new Date(raw.deadline);
  return {
    ...raw,
    priorityScore: calculatePriorityScore(raw, now),
    isOverdue: deadline.getTime() < now.getTime() && raw.status !== "Completed"
  };
};

export const sortTasksByPriority = (tasks, now = new Date()) => {
  return tasks
    .map((task) => enrichTask(task, now))
    .sort((a, b) => {
      if (b.priorityScore !== a.priorityScore) return b.priorityScore - a.priorityScore;
      return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
    });
};
