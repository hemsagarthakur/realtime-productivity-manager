import { Trash2 } from "lucide-react";
import { useDispatch } from "react-redux";
import { deleteTask, updateTask } from "../redux/taskSlice.js";

const statusStyles = {
  Pending: "bg-amber-50 text-amber-800",
  "In Progress": "bg-blue-50 text-blue-700",
  Completed: "bg-emerald-50 text-emerald-700"
};

const formatDeadline = (value) => {
  return new Intl.DateTimeFormat(undefined, {
    dateStyle: "medium",
    timeStyle: "short"
  }).format(new Date(value));
};

const TaskList = ({ tasks }) => {
  const dispatch = useDispatch();

  if (!tasks.length) {
    return (
      <div className="rounded-lg border border-dashed border-slate-300 bg-white p-8 text-center text-slate-500">
        No tasks yet.
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {tasks.map((task) => {
        const highPriority = task.priorityScore >= 240 || task.isOverdue;
        return (
          <article
            className={`rounded-lg border bg-white p-4 shadow-sm ${
              task.isOverdue
                ? "border-red-300 bg-red-50"
                : highPriority
                  ? "border-amber-300"
                  : "border-slate-200"
            }`}
            key={task._id}
          >
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="break-words text-base font-semibold text-ink">{task.title}</h3>
                  <span className={`rounded px-2 py-1 text-xs font-medium ${statusStyles[task.status]}`}>
                    {task.status}
                  </span>
                  {task.isOverdue && (
                    <span className="rounded bg-red-600 px-2 py-1 text-xs font-medium text-white">
                      Overdue
                    </span>
                  )}
                  {highPriority && !task.isOverdue && (
                    <span className="rounded bg-amber-100 px-2 py-1 text-xs font-medium text-amber-800">
                      High priority
                    </span>
                  )}
                </div>
                <p className="mt-2 break-words text-sm text-slate-600">{task.description || "No description"}</p>
                <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-500">
                  <span>Category: {task.category}</span>
                  <span>Deadline: {formatDeadline(task.deadline)}</span>
                  <span>Priority score: {task.priorityScore}</span>
                </div>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <select
                  className="h-9 rounded-md border border-slate-300 bg-white px-2 text-sm outline-none focus:border-mint"
                  value={task.status}
                  onChange={(event) =>
                    dispatch(updateTask({ id: task._id, updates: { status: event.target.value } }))
                  }
                >
                  <option>Pending</option>
                  <option>In Progress</option>
                  <option>Completed</option>
                </select>
                <button
                  className="flex h-9 w-9 items-center justify-center rounded-md border border-slate-300 bg-white text-slate-600 transition hover:border-red-300 hover:text-red-700"
                  aria-label={`Delete ${task.title}`}
                  onClick={() => dispatch(deleteTask(task._id))}
                  type="button"
                >
                  <Trash2 size={17} />
                </button>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
};

export default TaskList;
