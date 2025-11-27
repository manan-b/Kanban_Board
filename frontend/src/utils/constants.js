// Enum for task statuses
export const COLUMNS = {
    TODO: 'TODO',
    IN_PROGRESS: 'IN_PROGRESS',
    DONE: 'DONE'
};

// Human-readable labels for columns
export const COLUMN_LABELS = {
    [COLUMNS.TODO]: 'To Do',
    [COLUMNS.IN_PROGRESS]: 'In Progress',
    [COLUMNS.DONE]: 'Done'
};

// Order in which columns should be displayed
export const COLUMN_ORDER = [
    COLUMNS.TODO,
    COLUMNS.IN_PROGRESS,
    COLUMNS.DONE
];

// Key used for localStorage persistence
export const STORAGE_KEY = 'kanban_tasks_v1';

// Base URL for backend API
// Uses environment variable if available, otherwise defaults to relative path for proxy
export const API_BASE_URL = import.meta.env.VITE_API_URL || '/api';
