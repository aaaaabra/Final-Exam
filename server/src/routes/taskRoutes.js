const express = require('express');
const authenticate = require('../middleware/auth');
const {
  listTasks,
  createTask,
  updateTask,
  deleteTask,
  syncTasks,
} = require('../controllers/taskController');

const router = express.Router();

router.use(authenticate);

router.get('/', listTasks);
router.post('/', createTask);
router.post('/sync/offline', syncTasks);
router.put('/:id', updateTask);
router.delete('/:id', deleteTask);

module.exports = router;


