import React, { useState, useEffect, useRef } from "react";
import QuizList from "../Quiz/QuizList";
import QuizResult from "../Quiz/QuizResult";
import "../Dashboard/TeacherDashboard.css";
import StudentAssignments from "../Quiz/StudentAssignments";
import axios from "axios";
import TakeQuiz from "../Quiz/TakeQuiz";

const API_BASE_URL = "http://localhost:5000";
import "../Quiz/quiz.css";

// Placeholder components for demonstration
const CourseMaterials = () => (
  <section className="dashboard-section">
    <h3>Course Materials</h3>
    <ul>
      <li>
        <a href="#">Lecture 1 Slides.pdf</a>
      </li>
      <li>
        <a href="#">Assignment 1.pdf</a>
      </li>
      <li>
        <a href="#">Syllabus.docx</a>
      </li>
    </ul>
  </section>
);

//for fetching and adding  announcements
const Announcements = ({ announcements = [] }) => (
  <section className="dashboard-section">
    <h3>Announcements</h3>
    <ul>
      {announcements.length === 0 && <li>No announcements yet.</li>}
      {announcements.map((a, idx) => (
        <li key={idx}>
          <strong>{a.type}:</strong> {a.text}{" "}
          <em style={{ color: "#888" }}>({a.date})</em>
        </li>
      ))}
    </ul>
  </section>
);

//Assignment component to show assignments and allow submission

const Assignments = () => (
  <section className="dashboard-section">
    <h3>Assignments</h3>
    <button>Submit Assignment</button>
    <p>You have 2 assignments due this week.</p>
  </section>
);

// Grades component to show grades and feedback
const Grades = () => (
  <section className="dashboard-section">
    <h3>Grades & Feedback</h3>
    <ul>
      <li>Quiz 1: 8/10</li>
      <li>Assignment 1: 15/20</li>
    </ul>
  </section>
);

// Communication component for messaging and discussions

const Communication = () => (
  <section className="dashboard-section">
    <h3>Messages & Discussions</h3>
    <button>Message Instructor</button>
    <button>Join Discussion</button>
  </section>
);

// Calendar component to show upcoming deadlines and events
//
const Calendar = () => (
  <section className="dashboard-section">
    <h3>Calendar</h3>
    <ul>
      <li>Quiz 2: Friday, 10:00 AM</li>
      <li>Assignment 2 Due: Next Monday</li>
    </ul>
  </section>
);

// const StudentDashboard = ({ section, announcements }) => {
//   const normalizedSection = section ? section.toLowerCase() : "";
//   if (normalizedSection === "announcements") {
//     return (
//       <div>
//         <h2>Student Dashboard - Announcements</h2>
//         <Announcements announcements={announcements} />
//       </div>
//     );
//   }
//   return (
//     <div>
//       <h2>Student Dashboard</h2>
//       <Announcements announcements={announcements} />
//       {/* ...other widgets/components... */}
//     </div>
//   );
// };

//Main component for student dashboard

export default function StudentDashboard({
  studentId,
  courses = [],
  section,
  announcements: propAnnouncements = [],
  assignments: propAssignments = [],
}) {
  //State management
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [selectedModule, setSelectedModule] = useState("");
  const normalizedSection = section ? section.toLowerCase() : "";

  //Stores data fetched from backend
  const [announcements, setAnnouncements] = useState(propAnnouncements);
  const [grades, setGrades] = useState([]);
  const [assignments, setAssignments] = useState(propAssignments);
  const [quizzes, setQuizzes] = useState([]);
  //if user is currently taking a quiz
  const [takingQuiz, setTakingQuiz] = useState(null);
  const quizAnswersRef = useRef({});
  const quizSubmittedRef = useRef(false);

  console.log("section:", section);
  console.log("Assignments:", assignments);
  console.log("Courses:", courses);
  console.log(
    "Selected course name:",
    selectedCourse ? selectedCourse.name : "None",
  );

  // Fetch all quizzes when component mounts
  useEffect(() => {
    console.log("Fetching all quizzes");
    axios
      .get(`http://localhost:5000/api/quizzes`)
      .then((res) => {
        console.log("Fetched quizzes:", res.data);
        setQuizzes(res.data);
      })
      .catch((err) => console.error("Error fetching quizzes:", err));
  }, []);

  // Fetch assignments for the student when component mounts
  useEffect(() => {
    axios
      .get("http://localhost:5000/api/assignments")
      .then((res) => setAssignments(res.data))
      .catch((err) => console.error("Error fetching assignments:", err));
  }, []);

  //auto submit handler for quizzes
  const handleAutoSubmit = () => {
    if (takingQuiz && !quizSubmittedRef.current) {
      quizSubmittedRef.current = true;
      axios
        .post("http://localhost:5000/api/quizzes/submit", {
          quizId: takingQuiz.id,
          answers: quizAnswersRef.current,
          studentId: 1,
        })
        .then(() => {
          alert(
            "Quiz auto-submitted due to leaving fullscreen or changing tab!",
          );
          //remove that quiz
          setQuizzes((prev) => prev.filter((q) => q.id !== takingQuiz.id));
          setTakingQuiz(null);
        });
    }
  };

  // Event listeners for fullscreen and visibility changes
  useEffect(() => {
    if (!takingQuiz) return;

    const handleFullscreen = () => {
      if (!document.fullscreenElement) handleAutoSubmit();
    };
    const handleVisibility = () => {
      if (document.visibilityState !== "visible") handleAutoSubmit();
    };
    const handleBlur = () => {
      handleAutoSubmit();
    };

    //continuously monitor user behavior
    document.addEventListener("fullscreenchange", handleFullscreen);
    document.addEventListener("visibilitychange", handleVisibility);
    window.addEventListener("blur", handleBlur);

    return () => {
      document.removeEventListener("fullscreenchange", handleFullscreen);
      document.removeEventListener("visibilitychange", handleVisibility);
      window.removeEventListener("blur", handleBlur);
    };
  }, [takingQuiz]);

  // send assignment data to backend
  const addAssignment = (assignmentData) => {
    axios
      .post("http://localhost:5000/api/assignments", assignmentData)
      .then((res) => setAssignments((prev) => [...prev, res.data]))
      .catch((err) => console.error("Error adding assignment:", err));
  };

  // Fetch grades for the student when component mounts
  useEffect(() => {
    axios
      .get("http://localhost:5000/api/grades?student_id=1")
      .then((res) => setGrades(res.data))
      .catch((err) => console.error("Error fetching grades:", err));
  }, []);

  // Function to add a grade
  const addGrade = (gradeData) => {
    axios
      .post("http://localhost:5000/api/grades", gradeData)
      .then((res) => setGrades((prev) => [...prev, res.data]))
      .catch((err) => console.error("Error adding grade:", err));
  };

  //  Fetch announcements from backend when component mounts
  useEffect(() => {
    if (section && section.toLowerCase() === "announcements") {
      axios
        .get("http://localhost:5000/api/announcements?course_id=1")
        .then((res) => setAnnouncements(res.data))
        .catch((err) => console.error("Error fetching announcements:", err));
    }
    //fetch only when section is annoucement to avoid unnecessary fetching
  }, [section]);

  //if Quiz is active
  if (takingQuiz) {
    const handleQuizSubmit = (answers) => {
      axios
        .post("http://localhost:5000/api/quizzes/submit", {
          quizId: takingQuiz.id,
          answers,
          studentId: 1,
        })
        .then(() => {
          alert("Quiz submitted!");
          setQuizzes((prev) => prev.filter((q) => q.id !== takingQuiz.id));
          setTakingQuiz(null);
        });
    };
    const handleQuizClose = () => {
      setTakingQuiz(null); //close quiz screen
    };

    return (
      <div className="quiz-fullscreen-modal">
        {/* Passing props to child component */}
        <TakeQuiz
          quiz={takingQuiz}
          onSubmit={handleQuizSubmit}
          onClose={handleQuizClose}
        />
      </div>
    );
  }

  //  Function to add an announcement
  const addAnnouncement = (announcementData) => {
    axios
      .post("http://localhost:5000/api/announcements", announcementData)
      .then((res) => setAnnouncements((prev) => [res.data, ...prev]))
      .catch((err) => console.error("Error adding announcement:", err));
  };
  //annoucement section
  if (normalizedSection === "announcements") {
    return (
      <div className="student-dashboard-main">
        <h2>Student Dashboard - Announcements</h2>
        <Announcements announcements={announcements} />
      </div>
    );
  }

  // Only show the course list in the "Courses" section
  if (normalizedSection === "courses") {
    if (selectedCourse) {
      return (
        <div className="student-dashboard-main" style={{ padding: "2rem" }}>
          <h2>
            {selectedCourse.name}{" "}
            <span style={{ color: "#222", fontWeight: 400 }}>&gt; Modules</span>
          </h2>
          <ul style={{ marginTop: "2rem", fontSize: "1.1rem" }}>
            <li>
              <a
                href="#"
                style={{ color: "#2d7bb6", textDecoration: "underline" }}
                onClick={() => setSelectedModule("assignments")}
              >
                Assignments
              </a>
            </li>
            <li>
              <a
                href="#"
                style={{ color: "#2d7bb6", textDecoration: "underline" }}
                onClick={() => setSelectedModule("grades")}
              >
                Grades
              </a>
            </li>
            <li>
              <a
                href="#"
                style={{ color: "#2d7bb6", textDecoration: "underline" }}
              >
                People
              </a>
            </li>
            <li>
              <a
                href="#"
                style={{ color: "#2d7bb6", textDecoration: "underline" }}
              >
                Syllabus
              </a>
            </li>

            <li>
              <a
                href="#"
                style={{ color: "#2d7bb6", textDecoration: "underline" }}
                onClick={() => setSelectedModule("quizzes")}
              >
                Quizzes
              </a>
            </li>

            <li>
              <a
                href="#"
                style={{ color: "#2d7bb6", textDecoration: "underline" }}
              >
                Collaborations
              </a>
            </li>
            <li>
              <a
                href="#"
                style={{ color: "#2d7bb6", textDecoration: "underline" }}
              >
                Lucid (Whiteboard)
              </a>
            </li>
          </ul>

          <div
            style={{ marginTop: "2rem", color: "#222", fontSize: "1.05rem" }}
          >
            {selectedModule === "assignments" && (
              <StudentAssignments
                assignments={assignments}
                onClose={() => setSelectedModule("")}
              />
            )}

            {/* to put full screen the whole web  */}
            {/* <button
              className="quiz-back-btn"
              style={{ marginBottom: "1rem" }}
              onClick={() => {
                document.documentElement.requestFullscreen();
              }}
            >
              Enter Fullscreen
            </button> */}

            {selectedModule === "quizzes" && (
              <div
                className="quiz-content-section"
                style={{ position: "relative" }}
              >
                <button
                  onClick={() => setSelectedModule("")}
                  className="close-btn"
                  style={{
                    position: "absolute",
                    top: "20px",
                    right: "20px",
                    background: "#dc3545",
                    color: "#fff",
                    border: "none",
                    padding: "8px 16px",
                    borderRadius: "6px",
                    fontWeight: "bold",
                    fontSize: "1.2rem",
                    cursor: "pointer",
                    zIndex: 2,
                  }}
                  aria-label="Close"
                >
                  ✕
                </button>
                <div className="quiz-section-header">
                  <h3>Available Quizzes</h3>
                </div>
                {quizzes.length === 0 ? (
                  <p>No quizzes available.</p>
                ) : (
                  <div className="quiz-grid">
                    {quizzes.map((quiz, idx) => (
                      <div key={quiz.id || idx} className="quiz-card">
                        <h4 className="quiz-title">{quiz.title}</h4>
                        <div className="quiz-card-content">
                          <button
                            className="take-quiz-btn"
                            onClick={() => setTakingQuiz(quiz)}
                          >
                            Start Quiz
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
            {selectedModule === "grades" && <Grades />}
            {/* Add similar blocks for People, Syllabus, etc. */}
            {!selectedModule && "No modules have been defined for this course."}
          </div>
          <button
            style={{
              marginTop: "2rem",
              background: "#2d7bb6",
              color: "#fff",
              border: "none",
              padding: "0.5rem 1rem",
              borderRadius: "4px",
              cursor: "pointer",
            }}
            onClick={() => setSelectedCourse(null)}
          >
            Back to Courses
          </button>
        </div>
      );
    }

    return (
      <div className="student-dashboard-main" style={{ padding: "2rem" }}>
        <h2>Your Courses</h2>
        <ul>
          {courses.map((course, idx) => (
            <li
              key={idx}
              style={{
                cursor: "pointer",
                color: "#2d7bb6",
                textDecoration: "underline",
                margin: "8px 0",
                fontSize: "1.1em",
              }}
              onClick={() => setSelectedCourse(course)}
            >
              {course.name}
            </li>
          ))}
        </ul>
      </div>
    );
  }

  return (
    <div className="student-dashboard-main">
      <h2>Student Dashboard</h2>
      <Announcements announcements={announcements} />
      <p>Welcome! Select "Courses" to view your courses.</p>
    </div>
  );
}
