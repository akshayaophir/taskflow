import API from "../api";

// ✅ GET ALL TASKS
export const getTasks = async () => {
  const res = await API.get("/tasks");
  return res.data;
};

// ✅ GET SINGLE TASK
export const getTaskById = async (id) => {
  const res = await API.get(`/tasks/${id}`);
  return res.data;
};

// ✅ CREATE TASK
export const createTask = async (data) => {
  const res = await API.post("/tasks", data);
  return res.data;
};

// ✅ UPDATE TASK
export const updateTask = async (id, data) => {
  const res = await API.put(`/tasks/${id}`, data);
  return res.data;
};

// ✅ DELETE TASK
export const deleteTask = async (id) => {
  const res = await API.delete(`/tasks/${id}`);
  return res.data;
};