import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import TaskList from "./pages/TaskList";
import CreateTask from "./pages/CreateTask";
import EditTask from "./pages/EditTask";
import { Toaster } from "react-hot-toast";

function App() {
  return (
    <BrowserRouter>
      <Toaster position="top-right" />

      <Routes>
        {/* GET ALL TASKS */}
        <Route path="/" element={<TaskList />} />

        {/* CREATE TASK */}
        <Route path="/create" element={<CreateTask />} />

        {/* GET SINGLE + UPDATE */}
        <Route path="/edit/:id" element={<EditTask />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;