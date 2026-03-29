import React, { useState, useEffect } from "react";
import TaskTable from "../components/TaskTable";
import ConfirmModal from "../components/ConfirmModal";
import Loader from "../components/Loader";
import EmptyState from "../components/EmptyState";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { getTasks, deleteTask } from "../services/TaskService";

function TaskList() {
  const [tasks, setTasks] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState(null); 
  const navigate = useNavigate();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedTaskId, setSelectedTaskId] = useState(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [currentPage, setCurrentPage] = useState(1);
  const tasksPerPage = 5;

  const fetchTasks = async () => {
    setLoading(true);
    setError(null);

    try {
      const data = await getTasks();
      if (Array.isArray(data)) {
        setTasks(data);
      } else {
        setTasks([]);
        setError("Invalid data format from server");
      }
    } catch (error) {
      setError("Unable to fetch tasks. Please try again.");
      toast.error("Unable to fetch tasks ❌");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const filteredTasks = tasks
    .filter((task) =>
      task.title?.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .sort((a, b) => {
      if (!sortBy) return 0;
      if (sortBy === "title") return a.title.localeCompare(b.title);
      if (sortBy === "status") return a.status.localeCompare(b.status);
      return 0;
    });

  const indexOfLastTask = currentPage * tasksPerPage;
  const currentTasks = filteredTasks.slice(
    indexOfLastTask - tasksPerPage,
    indexOfLastTask
  );

  const totalPages = Math.ceil(filteredTasks.length / tasksPerPage);

  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm]);

  const handleDeleteClick = (id) => {
    setSelectedTaskId(id);
    setIsModalOpen(true);
  };

  const handleConfirmDelete = async () => {
    try {
      await deleteTask(selectedTaskId);
      toast.success("Task Deleted Successfully 🗑️");
      fetchTasks();
    } catch {
      toast.error("Unable to delete task ❌");
    } finally {
      setIsModalOpen(false);
      setSelectedTaskId(null);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-200 via-white to-indigo-300 flex items-center justify-center p-4">
      
      <div className="bg-white/80 backdrop-blur-md border border-gray-200 p-8 rounded-2xl shadow-xl w-full max-w-6xl">

        {/* HEADER */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-800 tracking-tight">
              Task Dashboard
            </h1>
            <p className="text-sm text-black-500 mt-1">
              Stay organized and boost productivity 🚀
            </p>
          </div>

          <button
            onClick={() => navigate("/create")}
            className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-2.5 rounded-xl shadow-md hover:scale-105 hover:shadow-lg transition"
          >
            + Create Task
          </button>
        </div>

        {/* SEARCH */}
        <div className="mb-5">
          <input
            type="text"
            placeholder="🔍 Search tasks..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full border border-black p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400 shadow-sm"
          />
        </div>

        {/* SORT */}
        <div className="flex flex-wrap gap-3 mb-6">
          <button
            onClick={() => setSortBy("title")}
            className="px-4 py-1.5 text-sm bg-gray-100 rounded-full hover:bg-gray-200 transition"
          >
            Sort by Name
          </button>

          <button
            onClick={() => setSortBy("status")}
            className="px-4 py-1.5 text-sm bg-gray-100 rounded-full hover:bg-gray-200 transition"
          >
            Sort by Status
          </button>

          <button
            onClick={() => setSortBy(null)}
            className="px-4 py-1.5 text-sm bg-red-100 text-red-600 rounded-full hover:bg-red-200 transition"
          >
            Reset
          </button>
        </div>

        {/* STATES */}
        {loading ? (
          <Loader />
        ) : error ? (
          <div className="text-center py-16">
            <p className="text-5xl mb-3">⚠️</p>
            <p className="text-lg font-semibold text-red-500">{error}</p>
            <button
              onClick={fetchTasks}
              className="mt-4 px-5 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
            >
              Retry
            </button>
          </div>
        ) : tasks.length === 0 ? (
          <EmptyState />
        ) : filteredTasks.length === 0 ? (
          <EmptyState
            title="No matching tasks 🔍"
            subtitle="Try a different keyword"
            showButton={false}
          />
        ) : (
          <>
            <TaskTable tasks={currentTasks} onDelete={handleDeleteClick} />

            {/* PAGINATION */}
            <div className="flex justify-center mt-8 gap-2 flex-wrap">
              <button
                onClick={() => setCurrentPage((p) => p - 1)}
                disabled={currentPage === 1}
                className="px-4 py-1.5 bg-white border rounded-full shadow-sm hover:shadow transition disabled:opacity-50"
              >
                Prev
              </button>

              {[...Array(totalPages)].map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentPage(index + 1)}
                  className={`px-4 py-1.5 rounded-full transition ${
                    currentPage === index + 1
                      ? "bg-blue-600 text-white shadow-md"
                      : "bg-white border hover:shadow"
                  }`}
                >
                  {index + 1}
                </button>
              ))}

              <button
                onClick={() => setCurrentPage((p) => p + 1)}
                disabled={currentPage === totalPages || totalPages === 0}
                className="px-4 py-1.5 bg-white border rounded-full shadow-sm hover:shadow transition disabled:opacity-50"
              >
                Next
              </button>
            </div>
          </>
        )}

        {/* MODAL */}
        <ConfirmModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onConfirm={handleConfirmDelete}
        />
      </div>
    </div>
  );
}

export default TaskList;