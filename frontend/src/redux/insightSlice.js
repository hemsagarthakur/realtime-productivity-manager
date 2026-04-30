import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import api from "../services/api.js";

export const fetchInsights = createAsyncThunk("insights/fetch", async (_, thunkApi) => {
  try {
    const { data } = await api.get("/insights");
    return data;
  } catch (error) {
    return thunkApi.rejectWithValue(error.response?.data?.message || "Could not load insights");
  }
});

const emptyInsights = {
  totalTasks: 0,
  completedTasks: 0,
  pendingTasks: 0,
  completedToday: 0,
  mostActiveCategory: "None",
  categoryDistribution: {},
  dailyActivityCount: 0
};

const insightSlice = createSlice({
  name: "insights",
  initialState: {
    data: emptyInsights,
    loading: false,
    error: null
  },
  reducers: {
    setInsights: (state, action) => {
      state.data = action.payload;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchInsights.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchInsights.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(fetchInsights.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  }
});

export const { setInsights } = insightSlice.actions;
export default insightSlice.reducer;
