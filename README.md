<<<<<<< HEAD
📘 TaskFlow UI

A clean and modern Task Management Dashboard built using React, designed to consume backend CRUD APIs and deliver a smooth user experience.

🎯 Objective

This project was developed as part of a frontend internship task to demonstrate:

Clean UI/UX design

Proper component structure

API integration

Real-world frontend development practices

🧩 Features
✅ Task Management

View all tasks in a structured table

Create new tasks

Edit existing tasks

Delete tasks with confirmation modal

🔍 Search & Filter

Search tasks by name in real-time

🔃 Sorting

Sort tasks by:

Name

Status

📄 Pagination

Paginated task list for better usability

⚡ UI States

Loading spinner while fetching data

Empty state when no tasks exist

Error handling with retry option

🎨 UI/UX Enhancements

Responsive layout

Hover effects and transitions

Clean card-based design

Action icons (Edit/Delete)

🛠️ Tech Stack

React.js

Tailwind CSS

Axios (API calls)

React Router DOM (Navigation)

React Hot Toast (Notifications)

React Icons

📁 Folder Structure
src/
 ├── components/
 │    ├── TaskTable.jsx
 │    ├── TaskForm.jsx
 │    ├── ConfirmModal.jsx
 │    ├── Loader.jsx
 │    ├── EmptyState.jsx
 │
 ├── pages/
 │    ├── TaskList.jsx
 │    ├── CreateTask.jsx
 │    ├── EditTask.jsx
 │
 ├── api/
 │    ├── index.js
 │
 ├── App.jsx
 └── main.jsx
🔗 API Integration

The application integrates with backend APIs for full CRUD operations.

Base URL
https://task-manager-api-5qj7.onrender.com/api
Endpoints Used

GET /tasks → Fetch all tasks

GET /tasks/:id → Fetch single task

POST /tasks → Create task

PUT /tasks/:id → Update task

DELETE /tasks/:id → Delete task

⚙️ Setup Instructions
1. Clone the repository
git clone <your-repo-link>
cd taskflow-ui
2. Install dependencies
npm install
3. Run the project
npm run dev
4. Open in browser
http://localhost:5173
⚠️ Important Notes

The backend is hosted on Render, so the server may take a few seconds to wake up on first request.

Some status values depend on backend support (e.g., pending, completed).

🧠 Challenges Faced

Handling delayed API responses (cold start issue)

Debugging API response structure

Managing consistent status formatting between frontend and backend

Implementing smooth UI states (loading, error, empty)

🚀 Future Improvements

Add authentication (login/signup)

Advanced filtering & sorting

Dark mode support

Better state management (Redux/Context API)

Unit testing

💡 Final Note

This project focuses not just on functionality, but on building a production-ready frontend application with:

Clean code

Reusable components

Good user experience

Real-world development practices

🙌 Acknowledgement

Thanks to the backend team for providing the APIs and support during development.
=======
# taskflow
>>>>>>> 7f841dd75f8c726304b746a58238a89bbdc21c65
