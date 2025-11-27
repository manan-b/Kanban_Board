import Task from '../models/Task.js';

/**
 * Get all tasks
 * GET /api/tasks
 * Retrieves all tasks from the database, sorted by creation date (newest first)
 */
export const getAllTasks = async (req, res) => {
    try {
        // Fetch tasks from MongoDB and sort by createdAt descending
        const tasks = await Task.find().sort({ createdAt: -1 });
        // Return tasks as JSON
        res.json(tasks);
    } catch (error) {
        // Handle database errors
        console.error('Error fetching tasks:', error);
        res.status(500).json({ message: 'Error fetching tasks', error: error.message });
    }
};

/**
 * Create a new task
 * POST /api/tasks
 * Validates input and creates a new task document
 */
export const createTask = async (req, res) => {
    try {
        // Extract task data from request body
        const { title, description, status } = req.body;

        // Validate required fields
        if (!title || !title.trim()) {
            return res.status(400).json({ message: 'Title is required' });
        }

        // Create new Task instance
        const task = new Task({
            title: title.trim(),
            description: description?.trim() || '',
            status: status || 'TODO',
        });

        // Save to database
        const savedTask = await task.save();
        // Return created task with 201 Created status
        res.status(201).json(savedTask);
    } catch (error) {
        console.error('Error creating task:', error);
        res.status(500).json({ message: 'Error creating task', error: error.message });
    }
};

/**
 * Update a task
 * PUT /api/tasks/:id
 * Updates an existing task by ID
 */
export const updateTask = async (req, res) => {
    try {
        const { id } = req.params;
        const updates = req.body;

        // Validate title if provided in updates
        if (updates.title !== undefined && !updates.title.trim()) {
            return res.status(400).json({ message: 'Title cannot be empty' });
        }

        // Find task by ID and update
        // { new: true } returns the updated document
        // { runValidators: true } ensures updates adhere to schema rules
        const task = await Task.findByIdAndUpdate(
            id,
            { ...updates, updatedAt: new Date() },
            { new: true, runValidators: true }
        );

        // Check if task existed
        if (!task) {
            return res.status(404).json({ message: 'Task not found' });
        }

        res.json(task);
    } catch (error) {
        console.error('Error updating task:', error);
        res.status(500).json({ message: 'Error updating task', error: error.message });
    }
};

/**
 * Delete a task
 * DELETE /api/tasks/:id
 * Removes a task from the database by ID
 */
export const deleteTask = async (req, res) => {
    try {
        const { id } = req.params;

        // Find task by ID and delete
        const task = await Task.findByIdAndDelete(id);

        // Check if task existed
        if (!task) {
            return res.status(404).json({ message: 'Task not found' });
        }

        res.json({ message: 'Task deleted successfully', id });
    } catch (error) {
        console.error('Error deleting task:', error);
        res.status(500).json({ message: 'Error deleting task', error: error.message });
    }
};
