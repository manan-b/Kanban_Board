import { API_BASE_URL } from '../utils/constants';
import { getTasks as getLocalTasks, saveTasks as saveLocalTasks } from './storageService';

/**
 * Check if backend API is available
 * Used to toggle between API and localStorage mode
 */
let isApiAvailable = false;

/**
 * Fetch all tasks from the API
 * Falls back to localStorage if API is unavailable
 * @returns {Promise<Array>} Array of tasks
 */
export async function fetchTasks() {
    try {
        // Attempt to fetch from API
        const response = await fetch(`${API_BASE_URL}/tasks`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
            },
        });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const tasks = await response.json();
        // Mark API as available if successful
        isApiAvailable = true;

        // Normalize _id to id for consistency between MongoDB and frontend
        return tasks.map(task => ({
            ...task,
            id: task._id || task.id,
        }));
    } catch (error) {
        // Log warning and fall back to localStorage
        console.warn('API not available, using localStorage:', error.message);
        isApiAvailable = false;
        return getLocalTasks();
    }
}

/**
 * Create a new task
 * Uses API if available, otherwise saves to localStorage
 * @param {Object} taskData - Task data (title, description, status)
 * @returns {Promise<Object>} Created task
 */
export async function createTask(taskData) {
    if (!isApiAvailable) {
        // Fallback to localStorage logic
        const tasks = getLocalTasks();
        const newTask = {
            ...taskData,
            // Generate a temporary ID
            id: `task_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
        };
        tasks.push(newTask);
        saveLocalTasks(tasks);
        return newTask;
    }

    try {
        // Send create request to API
        const response = await fetch(`${API_BASE_URL}/tasks`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(taskData),
        });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const task = await response.json();
        return {
            ...task,
            id: task._id || task.id,
        };
    } catch (error) {
        console.error('Error creating task via API, using localStorage:', error);
        // Fallback to localStorage if API call fails
        const tasks = getLocalTasks();
        const newTask = {
            ...taskData,
            id: `task_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
        };
        tasks.push(newTask);
        saveLocalTasks(tasks);
        return newTask;
    }
}

/**
 * Update an existing task
 * Uses API if available, otherwise updates in localStorage
 * @param {string} taskId - Task ID
 * @param {Object} updates - Fields to update
 * @returns {Promise<Object>} Updated task
 */
export async function updateTask(taskId, updates) {
    if (!isApiAvailable) {
        // Fallback to localStorage logic
        const tasks = getLocalTasks();
        const taskIndex = tasks.findIndex(t => t.id === taskId);
        if (taskIndex !== -1) {
            tasks[taskIndex] = {
                ...tasks[taskIndex],
                ...updates,
                updatedAt: new Date().toISOString(),
            };
            saveLocalTasks(tasks);
            return tasks[taskIndex];
        }
        throw new Error('Task not found');
    }

    try {
        // Send update request to API
        const response = await fetch(`${API_BASE_URL}/tasks/${taskId}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(updates),
        });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const task = await response.json();
        return {
            ...task,
            id: task._id || task.id,
        };
    } catch (error) {
        console.error('Error updating task via API, using localStorage:', error);
        // Fallback to localStorage if API call fails
        const tasks = getLocalTasks();
        const taskIndex = tasks.findIndex(t => t.id === taskId);
        if (taskIndex !== -1) {
            tasks[taskIndex] = {
                ...tasks[taskIndex],
                ...updates,
                updatedAt: new Date().toISOString(),
            };
            saveLocalTasks(tasks);
            return tasks[taskIndex];
        }
        throw new Error('Task not found');
    }
}

/**
 * Delete a task
 * Uses API if available, otherwise deletes from localStorage
 * @param {string} taskId - Task ID
 * @returns {Promise<void>}
 */
export async function deleteTask(taskId) {
    if (!isApiAvailable) {
        // Fallback to localStorage logic
        const tasks = getLocalTasks();
        const filteredTasks = tasks.filter(t => t.id !== taskId);
        saveLocalTasks(filteredTasks);
        return;
    }

    try {
        // Send delete request to API
        const response = await fetch(`${API_BASE_URL}/tasks/${taskId}`, {
            method: 'DELETE',
            headers: {
                'Content-Type': 'application/json',
            },
        });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
    } catch (error) {
        console.error('Error deleting task via API, using localStorage:', error);
        // Fallback to localStorage if API call fails
        const tasks = getLocalTasks();
        const filteredTasks = tasks.filter(t => t.id !== taskId);
        saveLocalTasks(filteredTasks);
    }
}
