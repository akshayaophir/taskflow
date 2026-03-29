import React, { useState, useEffect } from "react";

function TaskForm({ initialData, onSubmit, loading }) {
  const [formData, setFormData] = useState({
    taskName: "",
    description: "",
    status: "Pending",
  });

  useEffect(() => {
    if (initialData) {
      setFormData({
        taskName: initialData.title || "",
        description: initialData.description || "",
        status: initialData.status
          ? initialData.status
              .split(" ")
              .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
              .join(" ")
          : "Pending",
      });
    }
  }, [initialData]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    onSubmit({
      ...formData,
      taskName: formData.taskName.trim(),
      description: formData.description.trim(),
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-100 flex items-center justify-center p-4">
      
      <form
        onSubmit={handleSubmit}
        className="bg-white/80 backdrop-blur-md border border-gray-200 p-8 rounded-2xl shadow-xl w-full max-w-md"
      >
        <h2 className="text-2xl font-bold text-gray-800 mb-6">
          {initialData ? "Edit Task" : "Create Task"}
        </h2>

        {/* Task Name */}
        <input
          type="text"
          name="taskName"
          placeholder="Task Name"
          value={formData.taskName}
          onChange={handleChange}
          className="w-full border border-gray-300 p-3 rounded-xl mb-4 focus:outline-none focus:ring-2 focus:ring-blue-400"
          required
        />

        {/* Description */}
        <textarea
          name="description"
          placeholder="Task Description"
          value={formData.description}
          onChange={handleChange}
          rows={3}
          className="w-full border border-gray-300 p-3 rounded-xl mb-4 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />

        {/* Status */}
        <select
          name="status"
          value={formData.status}
          onChange={handleChange}
          className="w-full border border-gray-300 p-3 rounded-xl mb-6 focus:outline-none focus:ring-2 focus:ring-blue-400"
        >
          <option>Pending</option>
          <option>Completed</option>
        </select>

        {/* Submit */}
        <button
          type="submit"
          disabled={loading}
          className={`w-full py-3 rounded-xl text-white font-medium transition ${
            loading
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-gradient-to-r from-blue-600 to-indigo-600 hover:scale-105 shadow-md"
          }`}
        >
          {loading
            ? initialData
              ? "Updating..."
              : "Creating..."
            : initialData
            ? "Update Task"
            : "Create Task"}
        </button>
      </form>
    </div>
  );
}

export default TaskForm;