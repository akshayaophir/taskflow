import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import TaskForm from "../components/TaskForm";
import Loader from "../components/Loader";
import toast from "react-hot-toast";
import { getTaskById, updateTask } from "../services/TaskService";

function EditTask() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [taskData, setTaskData] = useState(null);
  const [loading, setLoading] = useState(false);

  // ✅ STATUS FORMAT FIX
  const formatStatus = (status) => {
    if (status === "In Progress") return "in-progress";
    return status.toLowerCase();
  };

  // ✅ Fetch task by ID
  useEffect(() => {
    const fetchTask = async () => {
      try {
        const data = await getTaskById(id);
        setTaskData(data);
      } catch (error) {
        toast.error("Unable to Update tasks. Please try again.");
      }
    };

    fetchTask();
  }, [id]);

  // ✅ Update task
  const handleUpdate = async (data) => {
    if (!data.taskName?.trim()) {
      toast.error("Task name is required ❗");
      return;
    }

    setLoading(true);

    try {
      await updateTask(id, {
      title: data.taskName,
      description: data.description || "No description",
      status: data.status.toLowerCase().replace(" ", "_")
      });
      toast.success("Your Task Updated Successfully ✅");
      navigate("/");
    } catch (error) {
      toast.error("Failed to update task ❌");
    } finally {
      setLoading(false);
    }
  };

  // ✅ Loading state
  if (!taskData) {
    return <Loader />;
  }

  return (
    <TaskForm
      initialData={taskData}
      onSubmit={handleUpdate}
      loading={loading}
    />
  );
}

export default EditTask;