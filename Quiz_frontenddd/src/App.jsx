import React, { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import LoginPage from "./pages/LoginPage";
import SignupPage from "./pages/SignupPage";
import DashboardPage from "./pages/DashboardPage";
import ProtectedRoute from "./components/Common/ProtectedRoute";
import TeacherDashboard from "./components/Dashboard/TeacherDashboard";
import StudentDashboard from "./components/Dashboard/StudentDashboard";
import AssignmentList from "./components/Quiz/AssignmentList";
import axios from "axios";

function App() {
  const [user, setUser] = useState(null); // { email, role }
  const [assignments, setAssignments] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/assignments")
      .then((res) => {
        setAssignments(res.data);
        console.log("Fetched assignments in App.jsx:", res.data);
      })
      .catch((err) => console.error(err));
  }, []);

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/teacher"
          element={
            <TeacherDashboard
              assignments={assignments}
              setAssignments={setAssignments}
              section="dashboard"
            />
          }
        />

        <Route path="/" element={<Navigate to="/login" />} />

        <Route path="/login" element={<LoginPage onLogin={setUser} />} />
        <Route path="/signup" element={<SignupPage onSignup={setUser} />} />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute
              allowedRoles={["admin", "teacher", "student"]}
              userRole={user?.role}
            >
              <DashboardPage
                user={user}
                assignments={assignments}
                setAssignments={setAssignments}
              />
            </ProtectedRoute>
          }
        />
        {/* Add more routes as needed */}
        <Route
          path="/assignments"
          element={
            <AssignmentList
              assignments={assignments}
              courses={[{ name: "Mathematics" }]}
            />
          }
        />
        <Route
          path="/student"
          element={
            <StudentDashboard
              studentId={user?.id}
              assignments={assignments}
              courses={[
                ...Array.from(new Set(assignments.map((a) => a.course))).map(
                  (courseName) => ({ name: courseName })
                ),
              ]} // <-- Add at least one course here
            />
          }
        />
      </Routes>
    </BrowserRouter>
  );
}
export default App;
