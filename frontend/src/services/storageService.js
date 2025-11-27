import { STORAGE_KEY } from '../utils/constants';

/**
 * Get tasks from localStorage
 * Retrieves and parses the JSON string from localStorage
 * @returns {Array} Array of tasks or empty array if none found/error
 */
export function getTasks() {
    try {
        const tasksJson = localStorage.getItem(STORAGE_KEY);
        return tasksJson ? JSON.parse(tasksJson) : [];
    } catch (error) {
        console.error('Error getting tasks from localStorage:', error);
        return [];
    }
}

/**
 * Save tasks to localStorage
 * Serializes and stores the tasks array to localStorage
 * @param {Array} tasks - Array of tasks to save
 */
export function saveTasks(tasks) {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    } catch (error) {
        console.error('Error saving tasks to localStorage:', error);
    }
}

/**
 * Generate a unique ID for a new task
 * Creates a string based on timestamp and random characters
 * @returns {string} Unique ID
 */
export function generateId() {
    return `task_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}
