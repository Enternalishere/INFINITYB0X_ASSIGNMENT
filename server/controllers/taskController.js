const Task = require('../models/Task');
const ActivityLog = require('../models/ActivityLog');

// Get all tasks with optional filters
const getTasks = async (req, res) => {
  try {
    const { status, priority } = req.query;
    let query = {};
    if (status && status !== 'All') query.status = status;
    if (priority && priority !== 'All') query.priority = priority;

    const tasks = await Task.find(query).sort({ createdAt: -1 });
    res.json(tasks);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Create a new task
const createTask = async (req, res) => {
  try {
    const task = new Task(req.body);
    const savedTask = await task.save();

    // Log activity
    await ActivityLog.create({
      action: 'CREATE',
      taskId: savedTask._id,
      details: `Task '${savedTask.title}' created`,
      newStatus: savedTask.status
    });

    res.status(201).json(savedTask);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Update a task
const updateTask = async (req, res) => {
  try {
    const { id } = req.params;
    const oldTask = await Task.findById(id);
    if (!oldTask) return res.status(404).json({ message: 'Task not found' });

    const updatedTask = await Task.findByIdAndUpdate(id, req.body, { new: true });

    // Check for status change
    if (oldTask.status !== updatedTask.status) {
      await ActivityLog.create({
        action: 'UPDATE_STATUS',
        taskId: updatedTask._id,
        oldStatus: oldTask.status,
        newStatus: updatedTask.status,
        details: `Task '${updatedTask.title}' status changed from ${oldTask.status} to ${updatedTask.status}`
      });
    } else {
       // Generic update log
       await ActivityLog.create({
        action: 'UPDATE',
        taskId: updatedTask._id,
        details: `Task '${updatedTask.title}' updated`
      });
    }

    res.json(updatedTask);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Delete a task
const deleteTask = async (req, res) => {
  try {
    const { id } = req.params;
    const task = await Task.findByIdAndDelete(id);
    if (!task) return res.status(404).json({ message: 'Task not found' });

    // Log activity
    await ActivityLog.create({
      action: 'DELETE',
      taskId: id,
      details: `Task '${task.title}' deleted`
    });

    res.json({ message: 'Task deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getTasks, createTask, updateTask, deleteTask };
