const Database = require('better-sqlite3');
const path = require('path');

const db = new Database(path.join(__dirname, '../database.sqlite'));

const initializeDatabase = () => {
  // Create tasks table
  const createTasksTable = `
    CREATE TABLE IF NOT EXISTS tasks (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      description TEXT NOT NULL,
      createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `;

  // Create logs table
  const createLogsTable = `
    CREATE TABLE IF NOT EXISTS logs (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      timestamp DATETIME DEFAULT CURRENT_TIMESTAMP,
      action TEXT NOT NULL,
      taskId INTEGER,
      updatedContent TEXT
    )
  `;

  db.exec(createTasksTable);
  db.exec(createLogsTable);

  console.log('Database initialized successfully');
};

module.exports = { db, initializeDatabase };