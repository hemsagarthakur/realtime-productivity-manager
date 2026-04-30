import { io } from "socket.io-client";
import { fetchInsights, setInsights } from "../redux/insightSlice.js";
import {
  removeTaskRealtime,
  resortTasks,
  upsertTaskRealtime
} from "../redux/taskSlice.js";

let socket;
let priorityTimer;

export const connectSocket = (token, dispatch) => {
  if (!token || socket?.connected) return socket;

  socket = io(import.meta.env.VITE_SOCKET_URL || "http://localhost:5001", {
    auth: { token }
  });

  socket.on("task:created", (task) => dispatch(upsertTaskRealtime(task)));
  socket.on("task:updated", (task) => dispatch(upsertTaskRealtime(task)));
  socket.on("task:deleted", ({ id }) => dispatch(removeTaskRealtime(id)));
  socket.on("insights:updated", (insights) => dispatch(setInsights(insights)));
  socket.on("connect", () => dispatch(fetchInsights()));

  priorityTimer = window.setInterval(() => {
    dispatch(resortTasks());
  }, 30000);

  return socket;
};

export const disconnectSocket = () => {
  if (priorityTimer) window.clearInterval(priorityTimer);
  priorityTimer = undefined;
  if (socket) socket.disconnect();
  socket = undefined;
};
