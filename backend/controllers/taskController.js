const { db } = require('../models/db');
const { sanitizeInput, validateTask } = require('../utils/sanitizer');
const { logAction } = require('./logController');

const getAllTasks = (req, res) => {
  try {
    const { q = '', page = 1 } = req.query;
    const perPage = 5;
    const offset = (parseInt(page) - 1) * perPage;

    let query = 'SELECT * FROM tasks';
    let countQuery = 'SELECT COUNT(*) as total FROM tasks';
    const params = [];

    if (q.trim()) {
      query += ' WHERE title LIKE ? OR description LIKE ?';
      countQuery += ' WHERE title LIKE ? OR description LIKE ?';
      const searchTerm = `%${q}%`;
      params.push(searchTerm, searchTerm);
    }

    query += ' ORDER BY createdAt DESC LIMIT ? OFFSET ?';
    params.push(perPage, offset);

    const tasks = db.prepare(query).all(...params);
    const totalResult = db.prepare(countQuery).get(...(q.trim() ? [`%${q}%`, `%${q}%`] : []));
    const total = totalResult.total;

    res.json({
      data: tasks,
      page: parseInt(page),
      perPage,
      total
    });
  } catch (error) {
    console.error('Error fetching tasks:', error);
    res.status(500).json({ error: 'Failed to fetch tasks' });
  }
};

const createTask = (req, res) => {
  try {
    const { title, description } = req.body;

    // Sanitize inputs
    const sanitizedTitle = sanitizeInput(title);
    const sanitizedDescription = sanitizeInput(description);

    // Validate inputs
    const errors = validateTask(sanitizedTitle, sanitizedDescription);
    if (errors.length > 0) {
      return res.status(400).json({ error: errors.join(', ') });
    }

    const stmt = db.prepare('INSERT INTO tasks (title, description) VALUES (?, ?)');
    const result = stmt.run(sanitizedTitle, sanitizedDescription);

    const newTask = db.prepare('SELECT * FROM tasks WHERE id = ?').get(result.lastInsertRowid);

    // Log the action
    logAction('Create Task', newTask.id, newTask);

    res.status(201).json(newTask);
  } catch (error) {
    console.error('Error creating task:', error);
    res.status(500).json({ error: 'Failed to create task' });
  }
};

const updateTask = (req, res) => {
  try {
    const { id } = req.params;
    const { title, description } = req.body;

    // Get existing task
    const existingTask = db.prepare('SELECT * FROM tasks WHERE id = ?').get(id);
    if (!existingTask) {
      return res.status(404).json({ error: 'Task not found' });
    }

    // Sanitize inputs
    const sanitizedTitle = sanitizeInput(title);
    const sanitizedDescription = sanitizeInput(description);

    // Validate inputs
    const errors = validateTask(sanitizedTitle, sanitizedDescription);
    if (errors.length > 0) {
      return res.status(400).json({ error: errors.join(', ') });
    }

    const stmt = db.prepare('UPDATE tasks SET title = ?, description = ? WHERE id = ?');
    stmt.run(sanitizedTitle, sanitizedDescription, id);

    const updatedTask = db.prepare('SELECT * FROM tasks WHERE id = ?').get(id);

    // Log only changed fields
    const changes = {};
    if (existingTask.title !== sanitizedTitle) changes.title = sanitizedTitle;
    if (existingTask.description !== sanitizedDescription) changes.description = sanitizedDescription;

    logAction('Update Task', parseInt(id), changes);

    res.json(updatedTask);
  } catch (error) {
    console.error('Error updating task:', error);
    res.status(500).json({ error: 'Failed to update task' });
  }
};

const deleteTask = (req, res) => {
  try {
    const { id } = req.params;

    const existingTask = db.prepare('SELECT * FROM tasks WHERE id = ?').get(id);
    if (!existingTask) {
      return res.status(404).json({ error: 'Task not found' });
    }

    const stmt = db.prepare('DELETE FROM tasks WHERE id = ?');
    stmt.run(id);

    // Log the action with null content
    logAction('Delete Task', parseInt(id), null);

    res.json({ message: 'Task deleted successfully' });
  } catch (error) {
    console.error('Error deleting task:', error);
    res.status(500).json({ error: 'Failed to delete task' });
  }
};

module.exports = {
  getAllTasks,
  createTask,
  updateTask,
  deleteTask
};