import { useEffect, useRef } from 'react';

// ConfirmDialog component for delete confirmations
export default function ConfirmDialog({ isOpen, onClose, onConfirm, title, message }) {
    // Reference for the dialog container to manage focus
    const dialogRef = useRef(null);

    // Effect to handle focus trapping and keyboard navigation
    useEffect(() => {
        // Only run if dialog is open and ref exists
        if (isOpen && dialogRef.current) {
            // Focus trap: get all focusable elements within the dialog
            const focusableElements = dialogRef.current.querySelectorAll(
                'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
            );
            // Get first and last focusable elements
            const firstElement = focusableElements[0];
            const lastElement = focusableElements[focusableElements.length - 1];

            // Focus the first element when dialog opens
            firstElement?.focus();

            // Handle Tab key for focus trapping
            const handleTab = (e) => {
                if (e.key === 'Tab') {
                    // If Shift+Tab (backward navigation)
                    if (e.shiftKey) {
                        // If on first element, move to last
                        if (document.activeElement === firstElement) {
                            lastElement?.focus();
                            e.preventDefault();
                        }
                    } else {
                        // If on last element, move to first
                        if (document.activeElement === lastElement) {
                            firstElement?.focus();
                            e.preventDefault();
                        }
                    }
                }
            };

            // Handle Escape key to close dialog
            const handleEscape = (e) => {
                if (e.key === 'Escape') {
                    onClose();
                }
            };

            // Add event listeners for keyboard navigation
            document.addEventListener('keydown', handleTab);
            document.addEventListener('keydown', handleEscape);

            // Cleanup event listeners on unmount or when dialog closes
            return () => {
                document.removeEventListener('keydown', handleTab);
                document.removeEventListener('keydown', handleEscape);
            };
        }
    }, [isOpen, onClose]);

    // Don't render anything if not open
    if (!isOpen) return null;

    return (
        // Overlay background with click handler to close
        <div className="modal-overlay" onClick={onClose}>
            {/* Dialog content container */}
            <div
                ref={dialogRef}
                className="modal-content p-6"
                // Prevent click propagation to overlay so clicking content doesn't close
                onClick={(e) => e.stopPropagation()}
                role="alertdialog"
                aria-labelledby="dialog-title"
                aria-describedby="dialog-message"
            >
                {/* Dialog Title */}
                <h2 id="dialog-title" className="text-xl font-bold text-white mb-2">
                    {title}
                </h2>
                {/* Dialog Message */}
                <p id="dialog-message" className="text-gray-300 mb-6">
                    {message}
                </p>
                {/* Action Buttons */}
                <div className="flex gap-3 justify-end">
                    {/* Cancel Button */}
                    <button
                        onClick={onClose}
                        className="btn-secondary"
                        aria-label="Cancel deletion"
                    >
                        Cancel
                    </button>
                    {/* Delete/Confirm Button */}
                    <button
                        onClick={() => {
                            onConfirm();
                            onClose();
                        }}
                        className="btn-danger"
                        aria-label="Confirm deletion"
                    >
                        Delete
                    </button>
                </div>
            </div>
        </div>
    );
}
