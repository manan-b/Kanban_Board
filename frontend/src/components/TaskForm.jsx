import { useState, useEffect, useRef } from 'react';

// TaskForm component for adding/editing tasks
// Renders a modal with a form to create or update a task
export default function TaskForm({ isOpen, onClose, onSubmit, task = null }) {
    // State for form fields
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    // State for validation errors
    const [errors, setErrors] = useState({});
    // Ref for the title input to manage focus
    const titleInputRef = useRef(null);

    // Determine if we are in edit mode based on whether a task is provided
    const isEditing = task !== null;

    // Effect to reset form or populate with task data when modal opens
    useEffect(() => {
        if (isOpen) {
            if (task) {
                // Populate form with existing task data for editing
                setTitle(task.title || '');
                setDescription(task.description || '');
            } else {
                // Reset form for new task
                setTitle('');
                setDescription('');
            }
            // Clear any previous errors
            setErrors({});

            // Focus the title input when modal opens for better UX
            setTimeout(() => {
                titleInputRef.current?.focus();
            }, 100);
        }
    }, [isOpen, task]);

    // Validate form fields
    const validate = () => {
        const newErrors = {};
        if (!title.trim()) {
            newErrors.title = 'Title is required';
        }
        return newErrors;
    };

    // Handle form submission
    const handleSubmit = (e) => {
        e.preventDefault();

        // Run validation
        const validationErrors = validate();
        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            return;
        }

        // Submit form data
        onSubmit({
            title: title.trim(),
            description: description.trim(),
        });

        // Close the modal
        onClose();
    };

    // Handle Escape key to close modal
    const handleKeyDown = (e) => {
        if (e.key === 'Escape') {
            onClose();
        }
    };

    // Don't render anything if not open
    if (!isOpen) return null;

    return (
        // Modal Overlay
        <div className="modal-overlay" onClick={onClose} onKeyDown={handleKeyDown}>
            {/* Modal Content */}
            <div
                className="modal-content p-6"
                onClick={(e) => e.stopPropagation()}
                role="dialog"
                aria-labelledby="form-title"
                aria-modal="true"
            >
                {/* Form Title */}
                <h2 id="form-title" className="text-2xl font-bold text-white mb-6">
                    {isEditing ? 'Edit Task' : 'Add New Task'}
                </h2>

                {/* Task Form */}
                <form onSubmit={handleSubmit}>
                    {/* Title Input Field */}
                    <div className="mb-4">
                        <label htmlFor="task-title" className="block text-sm font-medium text-gray-300 mb-2">
                            Title <span className="text-red-400">*</span>
                        </label>
                        <input
                            ref={titleInputRef}
                            type="text"
                            id="task-title"
                            value={title}
                            onChange={(e) => {
                                setTitle(e.target.value);
                                // Clear error when user starts typing
                                if (errors.title) {
                                    setErrors({ ...errors, title: null });
                                }
                            }}
                            className={`input-field ${errors.title ? 'border-red-500' : ''}`}
                            placeholder="Enter task title"
                            aria-required="true"
                            aria-invalid={!!errors.title}
                            aria-describedby={errors.title ? 'title-error' : undefined}
                        />
                        {/* Error Message for Title */}
                        {errors.title && (
                            <p id="title-error" className="text-red-400 text-sm mt-1" role="alert">
                                {errors.title}
                            </p>
                        )}
                    </div>

                    {/* Description Textarea Field */}
                    <div className="mb-6">
                        <label htmlFor="task-description" className="block text-sm font-medium text-gray-300 mb-2">
                            Description
                        </label>
                        <textarea
                            id="task-description"
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            className="input-field resize-none"
                            rows="4"
                            placeholder="Enter task description (optional)"
                        />
                    </div>

                    {/* Form Actions (Cancel/Submit) */}
                    <div className="flex gap-3 justify-end">
                        <button
                            type="button"
                            onClick={onClose}
                            className="btn-secondary"
                            aria-label="Cancel"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="btn-primary"
                            aria-label={isEditing ? 'Save changes' : 'Add task'}
                        >
                            {isEditing ? 'Save Changes' : 'Add Task'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
