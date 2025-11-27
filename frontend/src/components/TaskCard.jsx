import { useState } from 'react';
import ConfirmDialog from './ConfirmDialog';
import { COLUMNS } from '../utils/constants';

/**
 * TaskCard component displays a single task with action buttons
 * Handles task movement, editing, and deletion
 */
export default function TaskCard({ task, onEdit, onDelete, onMove }) {
    // State to control the visibility of the delete confirmation dialog
    const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

    // Determine if the task can be moved left or right based on its current status
    const canMoveLeft = task.status !== COLUMNS.TODO;
    const canMoveRight = task.status !== COLUMNS.DONE;

    // Handler for moving task to the left (e.g., Done -> In Progress -> To Do)
    const handleMoveLeft = () => {
        if (task.status === COLUMNS.IN_PROGRESS) {
            onMove(task.id, COLUMNS.TODO);
        } else if (task.status === COLUMNS.DONE) {
            onMove(task.id, COLUMNS.IN_PROGRESS);
        }
    };

    // Handler for moving task to the right (e.g., To Do -> In Progress -> Done)
    const handleMoveRight = () => {
        if (task.status === COLUMNS.TODO) {
            onMove(task.id, COLUMNS.IN_PROGRESS);
        } else if (task.status === COLUMNS.IN_PROGRESS) {
            onMove(task.id, COLUMNS.DONE);
        }
    };

    // Determine left arrow color based on where it's going
    const leftArrowColor = task.status === COLUMNS.IN_PROGRESS
        ? 'bg-blue-600 hover:bg-blue-700 hover:scale-110' // Going to TODO
        : 'bg-yellow-600 hover:bg-yellow-700 hover:scale-110'; // Going to IN_PROGRESS (from DONE)

    // Determine right arrow color based on where it's going
    const rightArrowColor = task.status === COLUMNS.TODO
        ? 'bg-yellow-600 hover:bg-yellow-700 hover:scale-110' // Going to IN_PROGRESS
        : 'bg-green-600 hover:bg-green-700 hover:scale-110'; // Going to DONE

    // Card styling based on current status
    const cardStyles = {
        [COLUMNS.TODO]: 'bg-blue-900/30 border-blue-500 hover:bg-blue-800/40 hover:border-blue-400',
        [COLUMNS.IN_PROGRESS]: 'bg-yellow-900/30 border-yellow-500 hover:bg-yellow-800/40 hover:border-yellow-400',
        [COLUMNS.DONE]: 'bg-green-900/30 border-green-500 hover:bg-green-800/40 hover:border-green-400',
    };

    return (
        <>
            {/* Main Card Container */}
            <div className={`${cardStyles[task.status]} rounded-xl p-5 mb-4 border-2 transition-all duration-300 shadow-lg hover:shadow-xl`}>
                {/* Task Title */}
                <div className="flex justify-between items-start mb-3">
                    <h3 className="text-lg font-bold text-white flex-1 pr-2">
                        {task.title}
                    </h3>
                </div>

                {/* Task Description (if available) */}
                {task.description && (
                    <p className="text-gray-300 text-sm mb-4 leading-relaxed">
                        {task.description}
                    </p>
                )}

                {/* Action Buttons Container */}
                <div className="flex gap-3 items-center justify-between mt-4 pt-4 border-t border-gray-700">
                    {/* Movement Controls */}
                    <div className="flex gap-2">
                        {/* Move Left Button */}
                        {canMoveLeft && (
                            <button
                                onClick={handleMoveLeft}
                                className={`w-10 h-10 ${leftArrowColor} rounded-full flex items-center justify-center transition-all duration-300 shadow-lg hover:shadow-xl active:scale-95`}
                                aria-label={`Move task to ${task.status === COLUMNS.DONE ? 'In Progress' : 'To Do'}`}
                                title={task.status === COLUMNS.DONE ? 'Move to In Progress' : 'Move to To Do'}
                            >
                                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
                                </svg>
                            </button>
                        )}
                        {/* Move Right Button */}
                        {canMoveRight && (
                            <button
                                onClick={handleMoveRight}
                                className={`w-10 h-10 ${rightArrowColor} rounded-full flex items-center justify-center transition-all duration-300 shadow-lg hover:shadow-xl active:scale-95`}
                                aria-label={`Move task to ${task.status === COLUMNS.TODO ? 'In Progress' : 'Done'}`}
                                title={task.status === COLUMNS.TODO ? 'Move to In Progress' : 'Move to Done'}
                            >
                                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                                </svg>
                            </button>
                        )}
                    </div>

                    {/* Edit/Delete Actions */}
                    <div className="flex gap-2">
                        <button
                            onClick={() => onEdit(task)}
                            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-lg transition-all duration-300 shadow-md hover:shadow-lg hover:scale-105 active:scale-95"
                            aria-label="Edit task"
                        >
                            Edit
                        </button>
                        <button
                            onClick={() => setShowDeleteConfirm(true)}
                            className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white text-sm font-semibold rounded-lg transition-all duration-300 shadow-md hover:shadow-lg hover:scale-105 active:scale-95"
                            aria-label="Delete task"
                        >
                            Delete
                        </button>
                    </div>
                </div>
            </div>

            {/* Delete Confirmation Dialog */}
            <ConfirmDialog
                isOpen={showDeleteConfirm}
                onClose={() => setShowDeleteConfirm(false)}
                onConfirm={() => onDelete(task.id)}
                title="Delete Task"
                message={`Are you sure you want to delete "${task.title}"? This action cannot be undone.`}
            />
        </>
    );
}
