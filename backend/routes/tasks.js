const express = require('express');
const router = express.Router();
const basicAuth = require('../middleware/basicAuth');
const {
  getAllTasks,
  createTask,
  updateTask,
  deleteTask
} = require('../controllers/taskController');

// Apply basic auth to all routes
router.use(basicAuth);

router.get('/', getAllTasks);
router.post('/', createTask);
router.put('/:id', updateTask);
router.delete('/:id', deleteTask);

module.exports = router;