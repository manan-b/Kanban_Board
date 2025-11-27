import { useState, useEffect } from 'react';
import Board from './components/Board';
import { useLocalStorage } from './hooks/useLocalStorage';
import { saveTasks } from './services/storageService';
import { fetchTasks, createTask, updateTask, deleteTask } from './services/apiService';
import { STORAGE_KEY } from './utils/constants';

// Main App component
// Manages the global state of tasks and coordinates data persistence

function App() {
    // Initialize tasks state using custom hook for localStorage persistence
    const [tasks, setTasks] = useLocalStorage(STORAGE_KEY, []);
    // Loading state to prevent premature saving or rendering
    const [isLoading, setIsLoading] = useState(true);

    // Load tasks on component mount
    useEffect(() => {
        const loadTasks = async () => {
            try {
                // Attempt to fetch tasks from API (falls back to localStorage if API fails)
                const loadedTasks = await fetchTasks();
                setTasks(loadedTasks);
            } catch (error) {
                console.error('Error loading tasks:', error);
            } finally {
                // Set loading to false regardless of success or failure
                setIsLoading(false);
            }
        };

        loadTasks();
    }, []);

    // Save tasks to localStorage whenever they change
    // This ensures data persistence even if the API is unavailable
    useEffect(() => {
        if (!isLoading) {
            saveTasks(tasks);
        }
    }, [tasks, isLoading]);

    // Handler for adding a new task
    const handleAddTask = async (taskData) => {
        try {
            // Create task via API (or localStorage fallback)
            const newTask = await createTask(taskData);
            // Update local state with the new task
            setTasks([...tasks, newTask]);
        } catch (error) {
            console.error('Error adding task:', error);
        }
    };

    // Handler for editing an existing task
    const handleEditTask = async (taskId, updates) => {
        try {
            // Update task via API
            const updatedTask = await updateTask(taskId, updates);
            // Update local state by mapping over tasks and replacing the modified one
            setTasks(tasks.map((task) => (task.id === taskId ? { ...task, ...updatedTask } : task)));
        } catch (error) {
            console.error('Error updating task:', error);
        }
    };

    // Handler for deleting a task
    const handleDeleteTask = async (taskId) => {
        try {
            // Delete task via API
            await deleteTask(taskId);
            // Update local state by filtering out the deleted task
            setTasks(tasks.filter((task) => task.id !== taskId));
        } catch (error) {
            console.error('Error deleting task:', error);
        }
    };

    // Handler for moving a task to a different status/column
    const handleMoveTask = async (taskId, newStatus) => {
        try {
            // Update task status via API
            const updatedTask = await updateTask(taskId, { status: newStatus });
            // Update local state
            setTasks(tasks.map((task) => (task.id === taskId ? { ...task, ...updatedTask } : task)));
        } catch (error) {
            console.error('Error moving task:', error);
        }
    };

    // Show loading spinner while initial data is being fetched
    if (isLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
                    <p className="mt-4 text-gray-300">Loading tasks...</p>
                </div>
            </div>
        );
    }

    // Render the main board with task data and handlers
    return (
        <div className="min-h-screen">
            <Board
                tasks={tasks}
                onAddTask={handleAddTask}
                onEditTask={handleEditTask}
                onDeleteTask={handleDeleteTask}
                onMoveTask={handleMoveTask}
            />
        </div>
    );
}

export default App;
