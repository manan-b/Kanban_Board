import express from 'express';
import {
    getAllTasks,
    createTask,
    updateTask,
    deleteTask,
} from '../controllers/tasksController.js';

// Create Express router instance
const router = express.Router();

// Define routes for task operations

// GET /api/tasks - Get all tasks
// Retrieves a list of all tasks from the database
router.get('/', getAllTasks);

// POST /api/tasks - Create a new task
// Creates a new task with the provided data
router.post('/', createTask);

// PUT /api/tasks/:id - Update a task
// Updates an existing task identified by ID
router.put('/:id', updateTask);

// DELETE /api/tasks/:id - Delete a task
// Removes a task identified by ID
router.delete('/:id', deleteTask);

export default router;
