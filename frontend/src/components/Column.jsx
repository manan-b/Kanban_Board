import TaskCard from './TaskCard';
import { COLUMN_LABELS } from '../utils/constants';

/**
 * Column component displays a column with its tasks
 * Renders a list of tasks for a specific status (TODO, IN_PROGRESS, DONE)
 */
export default function Column({ status, tasks, onEdit, onDelete, onMove }) {
    // Define background and border colors for each column type
    const columnColors = {
        TODO: 'bg-blue-600/10 border-blue-500',
        IN_PROGRESS: 'bg-yellow-600/10 border-yellow-500',
        DONE: 'bg-green-600/10 border-green-500',
    };

    // Define text colors for column headers
    const headerColors = {
        TODO: 'text-blue-400',
        IN_PROGRESS: 'text-yellow-400',
        DONE: 'text-green-400',
    };

    return (
        <div className={`min-h-[600px] p-5 rounded-2xl border-2 ${columnColors[status]} backdrop-blur-sm shadow-lg transition-all duration-300`}>
            {/* Column Header */}
            <div className="mb-4">
                <h2 className={`text-xl font-bold ${headerColors[status]} flex items-center justify-between`}>
                    {/* Column Title */}
                    {COLUMN_LABELS[status]}
                    {/* Task Count Badge */}
                    <span className="text-sm font-bold bg-gray-800 text-white px-3 py-1 rounded-full border-2 border-gray-700">
                        {tasks.length}
                    </span>
                </h2>
            </div>

            {/* Tasks List Container */}
            <div className="flex-1 overflow-y-auto">
                {tasks.length === 0 ? (
                    // Empty State
                    <div className="text-center py-8 text-gray-500">
                        <p>No tasks yet</p>
                    </div>
                ) : (
                    // Render Task Cards
                    tasks.map((task) => (
                        <TaskCard
                            key={task.id}
                            task={task}
                            onEdit={onEdit}
                            onDelete={onDelete}
                            onMove={onMove}
                        />
                    ))
                )}
            </div>
        </div>
    );
}
