import { BarChart3, CheckCircle2, Clock3, ListChecks } from "lucide-react";

const StatCard = ({ icon: Icon, label, value, tone = "text-ink" }) => (
  <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
    <div className="flex items-center justify-between gap-3">
      <p className="text-sm font-medium text-slate-500">{label}</p>
      <Icon className={tone} size={20} />
    </div>
    <p className="mt-3 text-3xl font-semibold text-ink">{value}</p>
  </div>
);

const InsightCards = ({ insights }) => {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <StatCard icon={ListChecks} label="Total tasks" value={insights.totalTasks} />
      <StatCard icon={CheckCircle2} label="Completed" value={insights.completedTasks} tone="text-mint" />
      <StatCard icon={Clock3} label="Pending" value={insights.pendingTasks} tone="text-coral" />
      <StatCard icon={BarChart3} label="Done today" value={insights.completedToday} tone="text-indigo-600" />
    </div>
  );
};

export default InsightCards;
