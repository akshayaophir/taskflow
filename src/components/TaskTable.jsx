import React from "react";
import { useNavigate } from "react-router-dom";
import { FaEdit, FaTrash } from "react-icons/fa";

function TaskTable({ tasks = [], onDelete }) {
  const navigate = useNavigate();

  const getStatusStyle = (status) => {
    switch (status?.toLowerCase()) {
      case "completed":
        return "bg-green-100 text-green-700";
      case "pending":
        return "bg-yellow-100 text-yellow-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  return (
    <div className="overflow-x-auto rounded-xl border border-gray-900">
      <table className="w-full text-sm">
        
        {/* HEADER */}
        <thead className="bg-gray-100 text-black-600">
          <tr>
            <th className="p-4 text-left font-medium">Task</th>
            <th className="p-4 text-left font-medium">Description</th>
            <th className="p-4 text-left font-medium">Status</th>
            <th className="p-4 text-center font-medium">Actions</th>
          </tr>
        </thead>

        {/* BODY */}
        <tbody>
          {tasks.map((task) => (
            <tr
              key={task._id}
              className="border-t hover:bg-gray-100 transition"
            >
              <td className="p-4 font-medium text-black-800">
                {task.title}
              </td>

              <td className="p-4 text-black-800">
                {task.description || "No description"}
              </td>

              <td className="p-4">
                <span
                  className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusStyle(
                    task.status
                  )}`}
                >
                  {task.status}
                </span>
              </td>

              <td className="p-4 text-center space-x-3">
                <button
                  onClick={() => navigate(`/edit/${task._id}`)}
                  className="text-black-500 hover:text-blue-600 transition p-2 rounded hover:bg-gray-100"
                >
                  <FaEdit size={14} />
                </button>

                <button
                  onClick={() => onDelete(task._id)}
                  className="text-black-500 hover:text-red-600 transition p-2 rounded hover:bg-gray-100"
                >
                  <FaTrash size={14} />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default TaskTable;