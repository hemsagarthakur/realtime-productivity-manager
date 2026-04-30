import { Plus } from "lucide-react";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { createTask } from "../redux/taskSlice.js";

const emptyForm = {
  title: "",
  description: "",
  category: "",
  status: "Pending",
  deadline: ""
};

const TaskForm = () => {
  const dispatch = useDispatch();
  const [form, setForm] = useState(emptyForm);

  const submit = async (event) => {
    event.preventDefault();
    const result = await dispatch(createTask(form));
    if (createTask.fulfilled.match(result)) setForm(emptyForm);
  };

  const updateField = (field, value) => setForm((current) => ({ ...current, [field]: value }));

  return (
    <form className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm" onSubmit={submit}>
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-lg font-semibold text-ink">Create task</h2>
        <button
          className="flex h-9 w-9 items-center justify-center rounded-md bg-mint text-white transition hover:bg-emerald-700"
          aria-label="Create task"
          type="submit"
        >
          <Plus size={19} />
        </button>
      </div>
      <div className="grid gap-3">
        <input
          className="rounded-md border border-slate-300 px-3 py-2 outline-none focus:border-mint"
          placeholder="Title"
          value={form.title}
          onChange={(event) => updateField("title", event.target.value)}
          required
        />
        <textarea
          className="min-h-24 rounded-md border border-slate-300 px-3 py-2 outline-none focus:border-mint"
          placeholder="Description"
          value={form.description}
          onChange={(event) => updateField("description", event.target.value)}
        />
        <div className="grid gap-3 sm:grid-cols-3">
          <input
            className="rounded-md border border-slate-300 px-3 py-2 outline-none focus:border-mint"
            placeholder="Category"
            value={form.category}
            onChange={(event) => updateField("category", event.target.value)}
            required
          />
          <select
            className="rounded-md border border-slate-300 px-3 py-2 outline-none focus:border-mint"
            value={form.status}
            onChange={(event) => updateField("status", event.target.value)}
          >
            <option>Pending</option>
            <option>In Progress</option>
            <option>Completed</option>
          </select>
          <input
            className="rounded-md border border-slate-300 px-3 py-2 outline-none focus:border-mint"
            type="datetime-local"
            value={form.deadline}
            onChange={(event) => updateField("deadline", event.target.value)}
            required
          />
        </div>
      </div>
    </form>
  );
};

export default TaskForm;
