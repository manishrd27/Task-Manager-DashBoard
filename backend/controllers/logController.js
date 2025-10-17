const { db } = require('../models/db');

const logAction = (action, taskId, updatedContent) => {
  try {
    const stmt = db.prepare('INSERT INTO logs (action, taskId, updatedContent) VALUES (?, ?, ?)');
    stmt.run(action, taskId, updatedContent ? JSON.stringify(updatedContent) : null);
  } catch (error) {
    console.error('Error logging action:', error);
  }
};

const getAllLogs = (req, res) => {
  try {
    const logs = db.prepare('SELECT * FROM logs ORDER BY timestamp DESC').all();
    
    // Parse updatedContent JSON for each log
    const parsedLogs = logs.map(log => ({
      ...log,
      updatedContent: log.updatedContent ? JSON.parse(log.updatedContent) : null
    }));

    res.json(parsedLogs);
  } catch (error) {
    console.error('Error fetching logs:', error);
    res.status(500).json({ error: 'Failed to fetch logs' });
  }
};

module.exports = {
  logAction,
  getAllLogs
};