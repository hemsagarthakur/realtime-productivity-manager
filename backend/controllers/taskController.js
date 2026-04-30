import Task from "../models/Task.js";
import { getUserInsights } from "../services/analytics.js";
import { enrichTask, sortTasksByPriority } from "../services/priority.js";

const emitUserUpdate = async (req, event, payload) => {
  const room = `user:${req.user._id}`;
  req.io.to(room).emit(event, payload);
  req.io.to(room).emit("insights:updated", await getUserInsights(req.user._id));
};

export const createTask = async (req, res, next) => {
  try {
    const { title, description, category, status, deadline } = req.body;

    if (!title || !category || !deadline) {
      return res.status(400).json({ message: "Title, category, and deadline are required" });
    }

    const task = await Task.create({
      userId: req.user._id,
      title,
      description,
      category,
      status,
      deadline
    });

    const enrichedTask = enrichTask(task);
    await emitUserUpdate(req, "task:created", enrichedTask);

    res.status(201).json(enrichedTask);
  } catch (error) {
    next(error);
  }
};

export const getTasks = async (req, res, next) => {
  try {
    const tasks = await Task.find({ userId: req.user._id });
    res.json(sortTasksByPriority(tasks));
  } catch (error) {
    next(error);
  }
};

export const updateTask = async (req, res, next) => {
  try {
    const task = await Task.findOne({ _id: req.params.id, userId: req.user._id });

    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    const allowedFields = ["title", "description", "category", "status", "deadline"];
    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) task[field] = req.body[field];
    });

    const updatedTask = await task.save();
    const enrichedTask = enrichTask(updatedTask);
    await emitUserUpdate(req, "task:updated", enrichedTask);

    res.json(enrichedTask);
  } catch (error) {
    next(error);
  }
};

export const deleteTask = async (req, res, next) => {
  try {
    const task = await Task.findOneAndDelete({ _id: req.params.id, userId: req.user._id });

    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    await emitUserUpdate(req, "task:deleted", { id: req.params.id });
    res.json({ id: req.params.id, message: "Task deleted" });
  } catch (error) {
    next(error);
  }
};
