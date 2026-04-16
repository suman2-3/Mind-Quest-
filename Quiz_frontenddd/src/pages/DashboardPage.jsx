// src/pages/DashboardPage.jsx

import React, { useState, useEffect } from "react";
import "./Dashboard.css";
import AdminDashboard from "../components/Dashboard/AdminDashboard";
import StudentDashboard from "../components/Dashboard/StudentDashboard";
import TeacherDashboard from "../components/Dashboard/TeacherDashboard";
import "./Dashboard.css";
import CoursesSidebar from "../components/Dashboard/CoursesSidebar";
import CoursesList from "../connections/CoursesList";
import axios from "axios";

// Import your CSS styles

// Dummy user data for demonstration; replace with real user context/auth
const dummyUser = {
  name: "Suman Kumari",
  email: "22bcs242@iiitdmj.ac.in",
  role: "student", // "admin" | "teacher" | "student"
};

// Sidebar navigation items per role
const navItems = {
  admin: [
    { icon: "🏠", label: "Dashboard" },
    { icon: "👥", label: "User Management" },
    { icon: "🏢", label: "Departments" },
    { icon: "📚", label: "Courses" },
    { icon: "📊", label: "Reports" },
    { icon: "⚙️", label: "Settings" },
  ],
  teacher: [
    { icon: "🏠", label: "Dashboard" },
    { icon: "📚", label: "Courses" },
    { icon: "📢", label: "Announcements" },
    { icon: "📊", label: "Results" },
  ],
  student: [
    { icon: "🏠", label: "Dashboard" },
    { icon: "📚", label: "Courses" },
    { icon: "📢", label: "Announcements" },
    { icon: "📅", label: "Calendar" },
    { icon: "❓", label: "Help" },
  ],
};

// Dummy dashboard content per role
function DashboardContent({
  user,
  role,
  selectedSection,
  announcements,
  addAnnouncement,
  courses,
  addCourse,
  inviteStudent,
  assignments,
  setAssignments,
}) {
  if (role === "teacher") {
    if (selectedSection === "Announcements")
      return (
        <TeacherDashboard
          section="Announcements"
          announcements={announcements}
          addAnnouncement={addAnnouncement}
          courses={courses}
          addCourse={addCourse}
          inviteStudent={inviteStudent}
          assignments={assignments}
          setAssignments={setAssignments}
        />
      );
    if (selectedSection === "Courses")
      return (
        <TeacherDashboard
          section="Courses"
          courses={courses}
          addCourse={addCourse}
          inviteStudent={inviteStudent}
          assignments={assignments}
          setAssignments={setAssignments}
        />
      );

    if (selectedSection === "Results")
      return (
        <TeacherDashboard
          section="Results"
          courses={courses}
          addCourse={addCourse}
          inviteStudent={inviteStudent}
          assignments={assignments}
          setAssignments={setAssignments}
        />
      );
    // Add more as needed
    return (
      <TeacherDashboard
        section="Dashboard"
        courses={courses}
        addCourse={addCourse}
        inviteStudent={inviteStudent}
        assignments={assignments}
        setAssignments={setAssignments}
      />
    );
  }
  if (role === "admin") return <AdminDashboard />;

  if (role === "student") {
    if (selectedSection === "Announcements")
      return (
        <StudentDashboard
          section="Announcements"
          announcements={announcements}
          courses={courses}
        />
      );
  }
  if (selectedSection === "Courses") {
    return (
      <StudentDashboard
        section="Courses"
        courses={courses}
        announcements={announcements}
      />
    );
  }
  return (
    <StudentDashboard
      studentId={user?.id}
      section={selectedSection}
      courses={courses}
      announcements={announcements}
      assignments={assignments}
    />
  );

  return <div>Unknown role</div>;
}

// Account sidebar (matches Canvas style)
function AccountSidebar({ user, onLogout }) {
  return (
    <div className="account-sidebar">
      <div className="account-header">
        <div className="account-avatar">
          {user.name
            .split(" ")
            .map((n) => n[0])
            .join("")
            .toUpperCase()}
        </div>
        <div className="account-name">{user.name}</div>
        <button className="logout-btn" onClick={onLogout}>
          Logout
        </button>
      </div>
      <ul className="account-links">
        <li>Notifications</li>
        <li>Profile</li>
        <li>Files</li>
        <li>Settings</li>
        <li>ePortfolios</li>
        <li>Global Announcements</li>
      </ul>
      <div style={{ marginTop: "2rem" }}>
        <label>
          <input type="checkbox" /> Use High Contrast UI
        </label>
      </div>
    </div>
  );
}

// Main Dashboard Page
export default function DashboardPage(props) {
  const [user, setUser] = useState(dummyUser);
  const [assignments, setAssignments] = useState([]);
  const [showAccount, setShowAccount] = useState(false);
  const [courses, setCourses] = useState([]);
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [grades, setGrades] = useState([]);

  const [showCoursesSidebar, setShowCoursesSidebar] = useState(false);

  const [sidebarSelectedCourse, setSidebarSelectedCourse] = useState(null);

  useEffect(() => {
    const saved = localStorage.getItem("courses");
    if (saved) setCourses(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem("courses", JSON.stringify(courses));
  }, [courses]);

  // Fetch courses from backend
  const fetchCourses = () => {
    axios
      .get("http://localhost:5000/api/courses")
      .then((res) => setCourses(res.data))
      .catch((err) => console.error("Error fetching courses:", err));
  };
  // Add course handler
  const addCourse = (courseName, description = "", teacher_id = 1) => {
    axios
      .post("http://localhost:5000/api/courses", {
        name: courseName,
        description,
        teacher_id,
      })
      .then((res) => {
        // Optionally, fetch courses again or add to state
        setCourses((prev) => [...prev, res.data]);
        console.log("Course added:", res.data);
      })
      .catch((err) => {
        console.error("Error adding course:", err);
      });
  };

  useEffect(() => {
    fetchCourses();
  }, []);

  //for adding the assignment
  useEffect(() => {
    axios
      .get("http://localhost:5000/api/assignments")
      .then((res) => setAssignments(res.data))
      .catch((err) => console.error("Error fetching assignments:", err));
  }, []);

  const addAssignment = (assignmentData) => {
    axios
      .post("http://localhost:5000/api/assignments", assignmentData)
      .then((res) => setAssignments((prev) => [...prev, res.data]))
      .catch((err) => console.error("Error adding assignment:", err));
  };

  //for enrolling students
  const enrollStudent = (user_id, course_id) => {
    axios
      .post("http://localhost:5000/api/enrollments", { user_id, course_id })
      .then((res) => {
        /* handle success */
      })
      .catch((err) => {
        /* handle error */
      });
  };

  const inviteStudent = (course, email) => {
    alert(`Invited ${email} to ${course}`);
  };

  const [selectedSection, setSelectedSection] = useState("Dashboard");
  const [announcements, setAnnouncements] = useState([
    // Example initial announcement
    {
      text: "Welcome to the course!",
      type: "info",
      date: new Date().toLocaleString(),
    },
  ]);

  // Function to add a new announcement
  useEffect(() => {
    axios
      .get("http://localhost:5000/api/announcements?course_id=1")
      .then((res) => setAnnouncements(res.data))
      .catch((err) => console.error("Error fetching announcements:", err));
  }, []);

  const addAnnouncement = (announcementData) => {
    const dataWithCourseId = {
      ...announcementData,
      course_id: 1, // <-- Replace 1 with the actual course id if available
    };
    axios
      .post("http://localhost:5000/api/announcements", dataWithCourseId)
      .then((res) => setAnnouncements((prev) => [res.data, ...prev]))
      .catch((err) => console.error("Error adding announcement:", err));
  };

  //for fethcing and  adding grades
  useEffect(() => {
    axios
      .get("http://localhost:5000/api/grades?student_id=1")
      .then((res) => setGrades(res.data))
      .catch((err) => console.error("Error fetching grades:", err));
  }, []);

  const addGrade = (gradeData) => {
    axios
      .post("http://localhost:5000/api/grades", gradeData)
      .then((res) => setGrades((prev) => [...prev, res.data]))
      .catch((err) => console.error("Error adding grade:", err));
  };

  // For demonstration, allow role switch
  const handleRoleChange = (e) => setUser({ ...user, role: e.target.value });

  const handleLogout = () => {
    // Implement logout logic
    alert("Logged out!");
  };
  return (
    <div className="dashboard-root">
      {/* Top Bar */}
      <div className="topbar">
        <div className="logo">
          MINDQUEST <span className="logo-lms">LMS</span>
        </div>
        <div className="topbar-actions">
          <select
            value={user.role}
            onChange={handleRoleChange}
            className="role-switcher"
          >
            <option value="admin">Admin</option>
            <option value="teacher">Teacher</option>
            <option value="student">Student</option>
          </select>
          <button
            className="account-btn"
            onClick={() => setShowAccount(!showAccount)}
          >
            <span className="account-avatar">
              {user.name
                .split(" ")
                .map((n) => n[0])
                .join("")
                .toUpperCase()}
            </span>
            Account
          </button>
        </div>
      </div>

      {/* Main Layout */}
      <div className="main-layout">
        {/* Sidebar */}
        <nav className="sidebar">
          {showCoursesSidebar && (
            <CoursesSidebar
              courses={courses}
              selectedCourse={selectedCourse}
              setSelectedCourse={setSelectedCourse}
              onClose={() => setShowCoursesSidebar(false)}
            />
          )}
          <ul>
            {navItems[user.role].map((item) => (
              <li
                key={item.label}
                className={selectedSection === item.label ? "active" : ""}
                onClick={() => {
                  setSelectedSection(item.label);
                  if (item.label === "Courses") setShowCoursesSidebar(true);
                  else setShowCoursesSidebar(false);
                  setSelectedCourse(null);
                }}
                style={{ cursor: "pointer" }}
              >
                <span className="nav-icon">{item.icon}</span>
                <span className="nav-label">{item.label}</span>
              </li>
            ))}
          </ul>
        </nav>
        {sidebarSelectedCourse && (
          <div
            style={{
              position: "fixed",
              top: 0,
              left: 260, // adjust if your sidebar is wider/narrower
              width: 350,
              height: "100vh",
              background: "#fff",
              borderRight: "1px solid #e3e6e8",
              boxShadow: "2px 0 8px rgba(0,0,0,0.04)",
              zIndex: 1200,
              padding: "0",
              display: "flex",
              flexDirection: "column",
            }}
          >
            {/* Header */}
            <div
              style={{
                borderBottom: "1px solid #e3e6e8",
                padding: "1.2rem 1.5rem 0.5rem 1.5rem",
                fontSize: "1.1rem",
                color: "#2d7bb6",
              }}
            >
              <span style={{ fontWeight: 500 }}>
                {sidebarSelectedCourse.name}
              </span>
              <span style={{ color: "#222", marginLeft: 8, fontWeight: 400 }}>
                &gt; Modules
              </span>
              <button
                style={{
                  float: "right",
                  background: "none",
                  border: "none",
                  fontSize: 20,
                  cursor: "pointer",
                  color: "#888",
                }}
                onClick={() => setSidebarSelectedCourse(null)}
                aria-label="Close"
              >
                ×
              </button>
            </div>
            {/* Links */}
            <div style={{ padding: "1.5rem", flex: 1 }}>
              <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                <li style={{ marginBottom: 8 }}>
                  <a
                    href="#"
                    style={{ color: "#2d7bb6", textDecoration: "underline" }}
                  >
                    Assignments
                  </a>
                </li>
                <li style={{ marginBottom: 8 }}>
                  <a
                    href="#"
                    style={{ color: "#2d7bb6", textDecoration: "underline" }}
                  >
                    Grades
                  </a>
                </li>
                <li style={{ marginBottom: 8 }}>
                  <a
                    href="#"
                    style={{ color: "#2d7bb6", textDecoration: "underline" }}
                  >
                    People
                  </a>
                </li>
                <li style={{ marginBottom: 8 }}>
                  <a
                    href="#"
                    style={{ color: "#2d7bb6", textDecoration: "underline" }}
                  >
                    Syllabus
                  </a>
                </li>
                <li style={{ marginBottom: 8 }}>
                  <a
                    href="#"
                    style={{ color: "#2d7bb6", textDecoration: "underline" }}
                  >
                    Quizzes
                  </a>
                </li>
                <li style={{ marginBottom: 8 }}>
                  <a
                    href="#"
                    style={{ color: "#2d7bb6", textDecoration: "underline" }}
                  >
                    Collaborations
                  </a>
                </li>
                <li style={{ marginBottom: 8 }}>
                  <a
                    href="#"
                    style={{ color: "#2d7bb6", textDecoration: "underline" }}
                  >
                    Lucid (Whiteboard)
                  </a>
                </li>
              </ul>
              <div
                style={{
                  marginTop: "2rem",
                  color: "#222",
                  fontSize: "1.05rem",
                }}
              >
                No modules have been defined for this course.
              </div>
            </div>
          </div>
        )}

        {/* Main Content */}
        <main className="dashboard-content">
          <DashboardContent
            user={user}
            role={user.role}
            selectedSection={selectedSection}
            announcements={announcements}
            addAnnouncement={addAnnouncement}
            courses={courses}
            addCourse={addCourse}
            inviteStudent={inviteStudent}
            assignments={assignments}
            setAssignments={setAssignments}
          />
          {selectedCourse && (
            <div className="course-content-links" style={{ marginTop: "2rem" }}>
              <h2>{selectedCourse.name} &gt; Modules</h2>
              <ul>
                <li>
                  <a href="#">Assignments</a>
                </li>
                <li>
                  <a href="#">Grades</a>
                </li>
                <li>
                  <a href="#">People</a>
                </li>
                <li>
                  <a href="#">Syllabus</a>
                </li>
                <li>
                  <a href="#">Quizzes</a>
                </li>
                <li>
                  <a href="#">Collaborations</a>
                </li>
                <li>
                  <a href="#">Lucid (Whiteboard)</a>
                </li>
              </ul>
              <div style={{ marginTop: "1rem", color: "#555" }}>
                No modules have been defined for this course.
              </div>
            </div>
          )}
        </main>
      </div>

      {showCoursesSidebar && (
        <CoursesSidebar
          userRole={user.role}
          courses={courses}
          onClose={() => setShowCoursesSidebar(false)}
        />
      )}

      {/* Account Sidebar Overlay */}
      {showAccount && (
        <div className="account-overlay" onClick={() => setShowAccount(false)}>
          <div
            className="account-sidebar-container"
            onClick={(e) => e.stopPropagation()}
          >
            <AccountSidebar user={user} onLogout={handleLogout} />
          </div>
        </div>
      )}
    </div>
  );
}
