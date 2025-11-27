import { useState } from 'react';
import Column from './Column';
import TaskForm from './TaskForm';
import { COLUMN_ORDER, COLUMNS } from '../utils/constants';

/**
 * Board component displays all columns and the add task button
 * Acts as the main layout container for the Kanban board
 */
export default function Board({ tasks, onAddTask, onEditTask, onDeleteTask, onMoveTask }) {
    // State to control the visibility of the task form modal
    const [showTaskForm, setShowTaskForm] = useState(false);
    // State to store the task currently being edited (null if adding a new task)
    const [editingTask, setEditingTask] = useState(null);

    // Wrapper for adding a task to ensure it starts in TODO status
    const handleAddTask = (taskData) => {
        onAddTask({
            ...taskData,
            status: COLUMNS.TODO,
        });
    };

    // Wrapper for editing a task to close the form after submission
    const handleEditTask = (taskData) => {
        onEditTask(editingTask.id, taskData);
        setEditingTask(null);
    };

    // Open the form in edit mode with the selected task
    const openEditForm = (task) => {
        setEditingTask(task);
        setShowTaskForm(true);
    };

    // Close the form and reset editing state
    const closeForm = () => {
        setShowTaskForm(false);
        setEditingTask(null);
    };

    // Filter tasks to get only those belonging to a specific status/column
    const getTasksByStatus = (status) => {
        return tasks.filter((task) => task.status === status);
    };

    return (
        <div className="min-h-screen flex items-start justify-center py-8 px-4">
            <div className="w-full max-w-7xl">
                {/* Header Section with Title and Add Button */}
                <header className="mb-8 animate-slide-in relative bg-gray-900/30 backdrop-blur-sm rounded-xl p-6 border border-gray-700/30">
                    <div className="flex flex-col items-center justify-center text-center mb-6 md:mb-0">
                        <div>
                            <h1 className="text-5xl font-bold text-white mb-2 tracking-tight">Kanban Board</h1>
                            <p className="text-gray-400 text-lg">Organize and track your tasks efficiently</p>
                        </div>
                    </div>
                    {/* Add Task Button positioned absolutely on desktop */}
                    <div className="flex justify-center md:absolute md:right-0 md:top-0 md:h-full md:items-center">
                        <button
                            onClick={() => {
                                setEditingTask(null);
                                setShowTaskForm(true);
                            }}
                            className="btn-primary flex items-center gap-2 hover:scale-105 active:scale-95 transition-all duration-300"
                            aria-label="Add new task"
                        >
                            <svg
                                className="w-5 h-5"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                                xmlns="http://www.w3.org/2000/svg"
                                aria-hidden="true"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M12 4v16m8-8H4"
                                />
                            </svg>
                            Add Task
                        </button>
                    </div>
                </header>

                {/* Main Board Grid */}
                <div className="bg-gray-900/40 backdrop-blur-xl rounded-3xl p-8 border border-gray-700/50 shadow-2xl shadow-black/50 animate-fade-in">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {/* Render a Column for each status in the defined order */}
                        {COLUMN_ORDER.map((status) => (
                            <Column
                                key={status}
                                status={status}
                                tasks={getTasksByStatus(status)}
                                onEdit={openEditForm}
                                onDelete={onDeleteTask}
                                onMove={onMoveTask}
                            />
                        ))}
                    </div>
                </div>

                {/* Task Form Modal (for adding or editing) */}
                <TaskForm
                    isOpen={showTaskForm}
                    onClose={closeForm}
                    onSubmit={editingTask ? handleEditTask : handleAddTask}
                    task={editingTask}
                />
            </div>
        </div>
    );
}
