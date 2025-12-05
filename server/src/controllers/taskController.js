const Task = require('../models/Task');

const emitToUser = (req, event, payload) => {
  const io = req.app.get('io');
  if (io) {
    io.to(req.user.id).emit(event, payload);
  }
};

const listTasks = async (req, res, next) => {
  try {
    const tasks = await Task.find({ user: req.user.id }).sort({ createdAt: -1 });
    return res.json({ tasks });
  } catch (error) {
    next(error);
  }
};

const createTask = async (req, res, next) => {
  try {
    if (!req.body.title) {
      return res.status(400).json({ message: 'Title is required' });
    }

    const payload = {
      user: req.user.id,
      title: req.body.title,
      description: req.body.description,
      status: req.body.status,
      priority: req.body.priority,
      dueDate: req.body.dueDate,
      tags: req.body.tags,
      offlineId: req.body.offlineId,
    };

    const task = await Task.create(payload);
    emitToUser(req, 'task:created', task);
    return res.status(201).json({ task });
  } catch (error) {
    next(error);
  }
};

const updateTask = async (req, res, next) => {
  try {
    const updates = { ...req.body };
    delete updates.user;

    const task = await Task.findOneAndUpdate({ _id: req.params.id, user: req.user.id }, updates, {
      new: true,
    });

    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    emitToUser(req, 'task:updated', task);
    return res.json({ task });
  } catch (error) {
    next(error);
  }
};

const deleteTask = async (req, res, next) => {
  try {
    const task = await Task.findOneAndDelete({ _id: req.params.id, user: req.user.id });
    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }
    emitToUser(req, 'task:deleted', { id: req.params.id });
    return res.json({ message: 'Task deleted' });
  } catch (error) {
    next(error);
  }
};

const syncTasks = async (req, res, next) => {
  try {
    const { outbox = [] } = req.body;
    const results = [];

    for (const entry of outbox) {
      const { offlineId, title, description, status, priority, dueDate, tags } = entry;

      if (!offlineId || !title) {
        continue;
      }

      let task = await Task.findOne({ offlineId, user: req.user.id });
      if (!task) {
        task = await Task.create({
          user: req.user.id,
          offlineId,
          title,
          description,
          status,
          priority,
          dueDate,
          tags,
        });
        emitToUser(req, 'task:created', task);
      } else {
        task.title = title;
        task.description = description;
        task.status = status;
        task.priority = priority;
        task.dueDate = dueDate;
        task.tags = tags;
        await task.save();
        emitToUser(req, 'task:updated', task);
      }

      results.push({ offlineId, persistedId: task._id });
    }

    return res.json({ synced: results });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  listTasks,
  createTask,
  updateTask,
  deleteTask,
  syncTasks,
};


