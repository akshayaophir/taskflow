import React from "react";

function ConfirmModal({ isOpen, onClose, onConfirm }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/40 backdrop-blur-sm z-50">
      
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-sm p-6 animate-fadeIn">
        
        {/* Title */}
        <h2 className="text-lg font-semibold text-gray-800 mb-2">
          Delete Task
        </h2>

        {/* Message */}
        <p className="text-sm text-gray-500 mb-6">
          Are you sure you want to delete this task? This action cannot be undone.
        </p>

        {/* Actions */}
        <div className="flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg bg-gray-100 hover:bg-gray-200 transition"
          >
            Cancel
          </button>

          <button
            onClick={onConfirm}
            className="px-4 py-2 rounded-lg bg-red-500 text-white hover:bg-red-600 transition shadow"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}

export default ConfirmModal;