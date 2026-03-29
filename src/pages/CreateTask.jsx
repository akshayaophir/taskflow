import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import TaskForm from "../components/TaskForm";
import toast from "react-hot-toast";
import { createTask } from "../services/TaskService";

function CreateTask() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  // ✅ STATUS FORMAT FIX
  const formatStatus = (status) => {
    if (status === "In Progress") return "in-progress";
    return status.toLowerCase();
  };

  const handleCreate = async (data) => {
    console.log("FORM DATA:", data);

    // ✅ Validation
    if (!data.taskName?.trim()) {
      toast.error("Task name is required ❗");
      return;
    }

    setLoading(true);

    try {
      await createTask({
    title: data.taskName,
    description: data.description || "No description",
    status: data.status.toLowerCase().replace(" ", "_")
    });

      toast.success("Task created successfully!");
      navigate("/");
    } catch (error) {
      console.error("CREATE ERROR:", error.response?.data || error.message);
      toast.error("Unable to create task. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <TaskForm 
      onSubmit={handleCreate} 
      loading={loading}
    />
  );
}

export default CreateTask;