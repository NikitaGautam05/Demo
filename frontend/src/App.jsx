import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

import Login from "./Components/Login/Login";
import Signup from "./Components/SignUp/Register";

import TaskAdd from "./Components/Task/taskadd";
// import TaskEdit from "./Components/Task/taskEdit";
import TaskListing from "./Components/Task/tasklisting";
import TaskTable from "./Components/Task/TaskTable";

// If you have App.css, keep it; otherwise remove this
// import './App.css';

function App() {
  return (
    <Router>
      <div className="app-container">
        <Routes>
          {/* Auth Routes */}
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />

          {/* Task Routes */}
          <Route path="/tasks/add" element={<TaskAdd />} />
          {/* <Route path="/tasks/edit/:id" element={<TaskEdit />} /> */}
          <Route path="/tasks/listing" element={<TaskListing />} />
          <Route path="/tasks/table" element={<TaskTable />} />

          {/* Default Redirect */}
          <Route path="*" element={<Navigate to="/login" />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
