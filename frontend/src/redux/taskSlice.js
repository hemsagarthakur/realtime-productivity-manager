import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import api from "../services/api.js";

const HOUR = 1000 * 60 * 60;
const DAY = HOUR * 24;

const calculatePriorityScore = (task) => {
  const now = Date.now();
  const createdAt = new Date(task.createdAt).getTime();
  const deadline = new Date(task.deadline).getTime();
  const ageWeight = Math.max(0, now - createdAt) / HOUR;
  const msUntilDeadline = deadline - now;

  if (msUntilDeadline <= 0 && task.status !== "Completed") {
    return Math.round(10000 + Math.abs(msUntilDeadline) / HOUR + ageWeight);
  }

  const daysUntilDeadline = msUntilDeadline / DAY;
  const proximityWeight = Math.max(0, 240 - daysUntilDeadline * 24);
  const completionPenalty = task.status === "Completed" ? -5000 : 0;
  return Math.round(ageWeight + proximityWeight + completionPenalty);
};

const enrichAndSort = (tasks) => {
  return tasks
    .map((task) => ({
      ...task,
      priorityScore: calculatePriorityScore(task),
      isOverdue: new Date(task.deadline).getTime() < Date.now() && task.status !== "Completed"
    }))
    .sort((a, b) => {
      if (b.priorityScore !== a.priorityScore) return b.priorityScore - a.priorityScore;
      return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
    });
};

export const fetchTasks = createAsyncThunk("tasks/fetch", async (_, thunkApi) => {
  try {
    const { data } = await api.get("/tasks");
    return data;
  } catch (error) {
    return thunkApi.rejectWithValue(error.response?.data?.message || "Could not load tasks");
  }
});

export const createTask = createAsyncThunk("tasks/create", async (payload, thunkApi) => {
  try {
    const { data } = await api.post("/tasks", payload);
    return data;
  } catch (error) {
    return thunkApi.rejectWithValue(error.response?.data?.message || "Could not create task");
  }
});

export const updateTask = createAsyncThunk("tasks/update", async ({ id, updates }, thunkApi) => {
  try {
    const { data } = await api.put(`/tasks/${id}`, updates);
    return data;
  } catch (error) {
    return thunkApi.rejectWithValue(error.response?.data?.message || "Could not update task");
  }
});

export const deleteTask = createAsyncThunk("tasks/delete", async (id, thunkApi) => {
  try {
    await api.delete(`/tasks/${id}`);
    return id;
  } catch (error) {
    return thunkApi.rejectWithValue(error.response?.data?.message || "Could not delete task");
  }
});

const taskSlice = createSlice({
  name: "tasks",
  initialState: {
    items: [],
    loading: false,
    error: null
  },
  reducers: {
    upsertTaskRealtime: (state, action) => {
      const index = state.items.findIndex((task) => task._id === action.payload._id);
      if (index >= 0) state.items[index] = action.payload;
      else state.items.push(action.payload);
      state.items = enrichAndSort(state.items);
    },
    removeTaskRealtime: (state, action) => {
      state.items = state.items.filter((task) => task._id !== action.payload);
    },
    resortTasks: (state) => {
      state.items = enrichAndSort(state.items);
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchTasks.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchTasks.fulfilled, (state, action) => {
        state.loading = false;
        state.items = enrichAndSort(action.payload);
      })
      .addCase(fetchTasks.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(createTask.fulfilled, (state, action) => {
        const next = state.items.filter((task) => task._id !== action.payload._id);
        state.items = enrichAndSort([...next, action.payload]);
      })
      .addCase(updateTask.fulfilled, (state, action) => {
        const next = state.items.filter((task) => task._id !== action.payload._id);
        state.items = enrichAndSort([...next, action.payload]);
      })
      .addCase(deleteTask.fulfilled, (state, action) => {
        state.items = state.items.filter((task) => task._id !== action.payload);
      });
  }
});

export const { removeTaskRealtime, resortTasks, upsertTaskRealtime } = taskSlice.actions;
export default taskSlice.reducer;
