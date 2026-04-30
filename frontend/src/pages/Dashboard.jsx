import { LogOut } from "lucide-react";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import InsightCards from "../components/InsightCards.jsx";
import TaskForm from "../components/TaskForm.jsx";
import TaskList from "../components/TaskList.jsx";
import { logout } from "../redux/authSlice.js";
import { fetchInsights } from "../redux/insightSlice.js";
import { fetchTasks } from "../redux/taskSlice.js";
import { connectSocket } from "../services/socket.js";

const Dashboard = () => {
  const dispatch = useDispatch();
  const { user, token } = useSelector((state) => state.auth);
  const { items: tasks, loading } = useSelector((state) => state.tasks);
  const insights = useSelector((state) => state.insights.data);

  useEffect(() => {
    dispatch(fetchTasks());
    dispatch(fetchInsights());
    connectSocket(token, dispatch);
  }, [dispatch, token]);

  return (
    <main className="min-h-screen bg-[#f7f8fb]">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-medium text-mint">Mini SaaS</p>
            <h1 className="text-2xl font-semibold text-ink">Productivity Dashboard</h1>
            <p className="text-sm text-slate-500">Signed in as {user?.name}</p>
          </div>
          <button
            className="flex h-10 items-center justify-center gap-2 rounded-md border border-slate-300 bg-white px-3 font-medium text-slate-700 transition hover:border-slate-400"
            onClick={() => dispatch(logout())}
            type="button"
          >
            <LogOut size={18} />
            Logout
          </button>
        </div>
      </header>

      <section className="mx-auto max-w-7xl px-4 py-6">
        <InsightCards insights={insights} />

        <div className="mt-4 grid gap-4 lg:grid-cols-2">
          <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
            <p className="text-sm text-slate-500">You completed</p>
            <p className="mt-1 text-xl font-semibold text-ink">{insights.completedToday} tasks today</p>
          </div>
          <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
            <p className="text-sm text-slate-500">Most active category</p>
            <p className="mt-1 text-xl font-semibold text-ink">{insights.mostActiveCategory}</p>
          </div>
        </div>

        <div className="mt-6 grid gap-6 xl:grid-cols-[420px_1fr]">
          <TaskForm />
          <section>
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-ink">Tasks by priority</h2>
              {loading && <span className="text-sm text-slate-500">Loading</span>}
            </div>
            <TaskList tasks={tasks} />
          </section>
        </div>
      </section>
    </main>
  );
};

export default Dashboard;
