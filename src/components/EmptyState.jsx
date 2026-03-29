import React from "react";
import { useNavigate } from "react-router-dom";

function EmptyState({
  title = "No tasks yet",
  subtitle = "Start by creating your first task",
  showButton = true,
}) {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center justify-center py-16 text-gray-500">
      
      {/* Icon */}
      <div className="text-6xl mb-4">📋</div>

      {/* Title */}
      <p className="text-xl font-semibold mb-2 text-gray-700">
        {title}
      </p>

      {/* Subtitle */}
      <p className="text-sm mb-4 text-gray-500">
        {subtitle}
      </p>

      {/* Button (optional now) */}
      {showButton && (
        <button
          onClick={() => navigate("/create")}
          className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600 transition"
        >
          + Create Task
        </button>
      )}
    </div>
  );
}

export default EmptyState;