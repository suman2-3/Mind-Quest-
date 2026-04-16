import React from "react";
import "./CoursesSidebar.css"; // Create this CSS for styling

const CoursesSidebar = ({ courses, onClose }) => {
  console.log("Sidebar courses:", courses); // <-- Move here!
  return (
    <div className="courses-sidebar-overlay" onClick={onClose}>
      <div className="courses-sidebar" onClick={(e) => e.stopPropagation()}>
        <button className="close-btn" onClick={onClose}>
          ×
        </button>
        <h2 style={{ marginBottom: "1rem" }}>Courses</h2>
        <div className="courses-list">
          <a
            href="#"
            style={{
              fontWeight: "bold",
              color: "#1a73e8",
              display: "block",
              marginBottom: "1rem",
            }}
          >
            All Courses
          </a>
          <ul style={{ listStyle: "none", padding: 0 }}>
            {courses.length === 0 && <li>No courses yet.</li>}
            {courses.map((course) => (
              //   <li key={idx} style={{ marginBottom: "0.5rem" }}>
              //     <a
              //       href="#"
              //       style={{
              //         color: "#1a73e8",
              //         textDecoration: "underline",
              //         fontSize: "1em",
              //         cursor: "pointer",
              //       }}
              //     >
              //       {c.name}
              //     </a>
              //   </li>
              <li
                key={course.name}
                style={{
                  cursor: "pointer",
                  color: "#2d7bb6",
                  textDecoration: "underline",
                  margin: "8px 0",
                }}
                onClick={() => setSidebarSelectedCourse(course)}
              >
                {course.name}
              </li>
            ))}
          </ul>
          <div style={{ marginTop: "2rem", color: "#444", fontSize: "0.95em" }}>
            Welcome to your courses! To customize the list of courses, click on
            the "All Courses" link and star the courses to display.
          </div>
        </div>
      </div>
    </div>
  );
};

export default CoursesSidebar;
