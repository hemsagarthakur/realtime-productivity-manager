import Task from "../models/Task.js";

export const getUserInsights = async (userId) => {
  const tasks = await Task.find({ userId });
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const completedTasks = tasks.filter((task) => task.status === "Completed");
  const pendingTasks = tasks.filter((task) => task.status === "Pending");
  const completedToday = completedTasks.filter(
    (task) => new Date(task.updatedAt).getTime() >= today.getTime()
  );

  const categoryCount = tasks.reduce((acc, task) => {
    acc[task.category] = (acc[task.category] || 0) + 1;
    return acc;
  }, {});

  const mostActiveCategory =
    Object.entries(categoryCount).sort((a, b) => b[1] - a[1])[0]?.[0] || "None";

  return {
    totalTasks: tasks.length,
    completedTasks: completedTasks.length,
    pendingTasks: pendingTasks.length,
    completedToday: completedToday.length,
    mostActiveCategory,
    categoryDistribution: categoryCount,
    dailyActivityCount: completedToday.length
  };
};
