import React, { useState, useEffect } from "react";
import QuizCreate from "../Quiz/QuizCreate";
import QuizList from "../Quiz/QuizList";
import "../Dashboard/TeacherDashboard.css";
import CreateAssignment from "../Quiz/CreateAssignment";
import AssignmentList from "../Quiz/AssignmentList";
import axios from "axios";
import ModuleUpload from "../Module/ModuleUpload";

// Simple Courses component for teachers
const Courses = ({ courses, addCourse, inviteStudent }) => {
  const [courseName, setCourseName] = useState("");
  const [inviteEmail, setInviteEmail] = useState("");
  const [selectedCourse, setSelectedCourse] = useState("");
  const [showPopup, setShowPopup] = useState(false);

  const handleAddCourse = (e) => {
    e.preventDefault();
    if (courseName.trim()) {
      addCourse(courseName);
      setCourseName("");
      setShowPopup(true);
      setTimeout(() => setShowPopup(false), 2000);
    }
  };

  const handleInvite = (e) => {
    e.preventDefault();
    if (inviteEmail.trim() && selectedCourse) {
      axios
        .post("http://localhost:5000/api/invite", {
          courseName: selectedCourse,
          email: inviteEmail,
        })
        .then(() => alert("Invitation sent!"))
        .catch(() => alert("Failed to send invitation."));
      setInviteEmail("");
    }
  };

  return (
    <section className="dashboard-section">
      <h3>Courses</h3>
      {showPopup && (
        <div
          className="popup-success"
          style={{
            background: "#4BB543",
            color: "#fff",
            padding: "8px 16px",
            borderRadius: "5px",
            marginBottom: "10px",
            display: "inline-block",
          }}
        >
          Course added successfully!
        </div>
      )}

      <form onSubmit={handleAddCourse} style={{ marginBottom: "1rem" }}>
        <input
          type="text"
          placeholder="New Course Name"
          value={courseName}
          onChange={(e) => setCourseName(e.target.value)}
          required
        />
        <button type="submit">Add Course</button>
      </form>
      <form onSubmit={handleInvite} style={{ marginTop: "1rem" }}>
        <select
          value={selectedCourse}
          onChange={(e) => setSelectedCourse(e.target.value)}
          required
        >
          <option value="">Select Course</option>
          {courses.map((c, idx) => (
            <option key={idx} value={c.name}>
              {c.name}
            </option>
          ))}
        </select>
        <input
          type="email"
          placeholder="Invite student by email"
          value={inviteEmail}
          onChange={(e) => setInviteEmail(e.target.value)}
          required
        />
        <button type="submit">Invite</button>
      </form>
      <ul>
        {courses.map((c, idx) => (
          <li key={idx}>{c.name}</li>
        ))}
      </ul>
    </section>
  );
};
//announcement component
const Announcements = ({ announcements, canAdd, onAdd }) => {
  const [text, setText] = useState("");
  const [type, setType] = useState("General");

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Submitting assignment");
    const formData = new FormData();
    if (!text.trim()) return;
    onAdd({
      text,
      type,
      date: new Date().toISOString().slice(0, 19).replace("T", " "),
    });
    setText("");
    setType("General");
    console.log("Submitting quiz:", Object.fromEntries(formData.entries()));
    if (onCreate) onCreate(formData);
    sssss;
  };
  return (
    <section className="dashboard-section">
      <h3>Announcements</h3>
      {canAdd && (
        <form onSubmit={handleSubmit} style={{ marginBottom: "1rem" }}>
          <select value={type} onChange={(e) => setType(e.target.value)}>
            <option value="Quiz">Quiz on this date</option>
            <option value="Module Uploaded">Module Uploaded</option>
            <option value="Module Updated">Module Updated</option>
            <option value="Lab Cancelled">Lab Cancelled</option>
            <option value="General">General</option>
          </select>
          <input
            type="text"
            placeholder="Write announcement..."
            value={text}
            onChange={(e) => setText(e.target.value)}
            required
            style={{ marginLeft: "0.5rem" }}
          />
          <button type="submit" style={{ marginLeft: "0.5rem" }}>
            Add
          </button>
        </form>
      )}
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
};

const TeacherDashboard = ({
  section = "dashboard",
  announcements: propAnnouncements = [],
  addAnnouncement: propAddAnnouncement,
  courses = [],
  addCourse = () => {},
  inviteStudent = () => {},
  assignments: propAssignments = [],
  setAssignments: propSetAssignments,
}) => {
  const [showAssignmentForm, setShowAssignmentForm] = useState(false);
  const [showAssignmentsList, setShowAssignmentsList] = useState(false);
  const [announcements, setAnnouncements] = useState(propAnnouncements);
  const [grades, setGrades] = useState([]);
  const [assignments, setAssignments] = useState(propAssignments);
  const [showQuizBuilder, setShowQuizBuilder] = useState(false);
  const [showModuleUpload, setShowModuleUpload] = useState(false);
  const [showQuizSuccess, setShowQuizSuccess] = useState(false);
  //   const [quizzes, setQuizzes] = useState([]);

  console.log("setAssignments:", setAssignments);

  //remove for not listing
  //   useEffect(() => {
  //     axios
  //       .get("http://localhost:5000/api/quizzes")
  //       .then((res) => setQuizzes(res.data))
  //       .catch((err) => console.error("Error fetching quizzes:", err));
  //   }, []);

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/assignments")
      .then((res) => setAssignments(res.data))
      .catch((err) => console.error("Error fetching assignments:", err));
  }, []);

  //to create quiz
  const handleCreateQuiz = (formData) => {
    axios
      .post("http://localhost:5000/api/quizzes", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      })
      .then(() => {
        setShowQuizSuccess(true); // Show popup
        setTimeout(() => setShowQuizSuccess(false), 2000); // Hide after 2s
        setShowQuizBuilder(false);
        // Fetch quizzes again after creation
        // axios
        //   .get("http://localhost:5000/api/quizzes")
        //   .then((res) => setQuizzes(res.data));
      })
      .catch(() => alert("Failed to create quiz."));
  };

  // Function to add an assignment (if needed)
  const addAssignment = (assignmentData) => {
    axios
      .post("http://localhost:5000/api/assignments", assignmentData)
      .then((res) => setAssignments((prev) => [...prev, res.data]))
      .catch((err) => console.error("Error adding assignment:", err));
  };

  // 2. Fetch announcements from backend when component mounts
  useEffect(() => {
    if (section && section.toLowerCase() === "announcements") {
      axios
        .get("http://localhost:5000/api/announcements?course_id=1")
        .then((res) => setAnnouncements(res.data))
        .catch((err) => console.error("Error fetching announcements:", err));
    }
  }, [section]);

  // 3. Function to add an announcement
  const addAnnouncement = (announcementData) => {
    console.log("Adding announcement:", announcementData);
    const dataWithCourseId = {
      ...announcementData,
      course_id: 1, // <-- Replace 1 with the actual course id if available
    };
    axios
      .post("http://localhost:5000/api/announcements", dataWithCourseId)
      .then(() => {
        // Fetch latest announcements after adding
        axios
          .get("http://localhost:5000/api/announcements?course_id=1")
          .then((res) => setAnnouncements(res.data));
      })
      .catch((err) => console.error("Error adding announcement:", err));
  };
  // Fetch grades for the student when component mounts
  useEffect(() => {
    axios
      .get("http://localhost:5000/api/grades?student_id=1")
      .then((res) => setGrades(res.data))
      .catch((err) => console.error("Error fetching grades:", err));
  }, []);

  // Function to add a grade (if needed)
  const addGrade = (gradeData) => {
    axios
      .post("http://localhost:5000/api/grades", gradeData)
      .then((res) => setGrades((prev) => [...prev, res.data]))
      .catch((err) => console.error("Error adding grade:", err));
  };

  //   useEffect(() => {
  //     console.log("Assignments updated:", assignments);
  //   }, [assignments]);
  // Example: handle assignment creation (replace with your backend logic)

  // TeacherDashboard.jsx
  const handleCreateAssignment = (assignmentData) => {
    const formData = new FormData();
    formData.append("title", assignmentData.title);
    formData.append("description", assignmentData.description);
    formData.append("dueDate", assignmentData.dueDate);
    formData.append("course", assignmentData.course);
    formData.append("questionPaper", assignmentData.questionPaper); // file

    axios
      .post("http://localhost:5000/api/assignments", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      })
      .then((res) => {
        setAssignments((prev) => [...prev, res.data]);
      });
  };

  //   const handleCreateQuiz = (quiz) => {
  //     alert(`Quiz "${quiz.title}" created for ${quiz.course}!`);
  //   };

  // Normalize section to handle both "Courses" and "courses"
  const normalizedSection = section ? section.toLowerCase() : "";

  if (normalizedSection === "" || normalizedSection === "dashboard") {
    return (
      <div className="teacher-dashboard-main" style={{ padding: "2rem" }}>
        <h2 style={{ maxWidth: 400, marginTop: 0.1 }}>Teacher Dashboard</h2>
        <div style={{ display: "flex", alignItems: "flex-start", gap: "3rem" }}>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "1.5rem",
              maxWidth: 150,
            }}
          >
            <button
              className="create-assignment-btn primary"
              onClick={() => setShowAssignmentForm(true)}
            >
              Create Assignment
            </button>
            <button
              className="create-assignment-btn primary"
              onClick={() => setShowAssignmentsList(true)}
            >
              View Assignments
            </button>

            <button
              className="create-assignment-btn primary"
              onClick={() => setShowQuizBuilder(true)}
            >
              Create Quiz
            </button>

            {/* <button className="create-assignment-btn primary">
              Upload Module
            </button> */}
            <button
              className="create-assignment-btn primary"
              onClick={() => setShowModuleUpload(true)}
            >
              Upload Module
            </button>

            <button className="create-assignment-btn primary">
              Submit Grades
            </button>
          </div>

          <div style={{ flex: 1 }}>
            {showAssignmentForm && (
              //   <div style={{ display: "flex", gap: "2rem" }}>
              <CreateAssignment
                courses={courses}
                onCreate={handleCreateAssignment}
                onClose={() => setShowAssignmentForm(false)}
              />
            )}
            {/* {showAssignmentsList && (
              <div
                className="assignment-list-container"
                style={{
                  marginTop: "1.5rem",
                  background: "#fff",
                  borderRadius: "8px",
                  padding: "1rem",
                  maxWidth: 500,
                }}
              >
                <h3>Created Assignments</h3>
                {assignments.length === 0 ? (
                  <p>No assignments created yet.</p>
                ) : (
                  <ul style={{ listStyle: "none", padding: 0 }}>
                    {assignments.map((a, idx) => (
                      <li
                        key={idx}
                        style={{
                          marginBottom: "1.5rem",
                          borderBottom: "1px solid #eee",
                          paddingBottom: "1rem",
                          color: "#2d7bb6",
                        }}
                      >
                        <div>
                          <strong>Title:</strong> {a.title}
                        </div>
                        <div>
                          <strong>Course:</strong> {a.course}
                        </div>
                        <div>
                          <strong>Due Date:</strong> {a.dueDate}
                        </div>
                        <div>
                          <strong>Description:</strong> {a.description}
                        </div>
                        {a.questionPaper && (
                          <div>
                            <strong>Question Paper:</strong>
                            <a
                              href={URL.createObjectURL(a.questionPaper)}
                              download={a.questionPaper.name}
                              style={{ marginLeft: "0.5rem", color: "#2d7bb6" }}
                            >
                              {a.questionPaper.name}
                            </a>
                          </div>
                        )}
                      </li>
                    ))}
                  </ul>
                )} */}
            {/* <button
              className="create-assignment-btn primary"
              onClick={() => setShowQuizBuilder(true)}
            >
              Create Quiz
            </button> */}

            {/* {quizzes.length > 0 && <QuizList quizzes={quizzes} />} */}

            {showQuizBuilder && (
              <QuizCreate
                onCreate={handleCreateQuiz}
                onCancel={() => setShowQuizBuilder(false)}
                courses={courses}
              />
            )}

            {showQuizSuccess && (
              <div
                className="popup-success"
                style={{
                  background: "#4BB543",
                  color: "#fff",
                  padding: "8px 16px",
                  borderRadius: "5px",
                  marginBottom: "10px",
                  display: "inline-block",
                }}
              >
                Quiz created successfully!
              </div>
            )}

            {showModuleUpload && (
              <ModuleUpload
                courses={courses}
                onClose={() => setShowModuleUpload(false)}
              />
            )}

            {showAssignmentsList && (
              <AssignmentList
                assignments={assignments}
                onClose={() => setShowAssignmentsList(false)}
              />
            )}
            {/* <button
              className="create-assignment-btn"
              onClick={() => setShowAssignmentsList(false)}
              style={{ marginTop: "1rem" }}
            >
              Close
            </button> */}
          </div>
        </div>
      </div>
      //   </div>
    );
  }

  if (normalizedSection === "courses") {
    return (
      <Courses
        courses={courses}
        addCourse={addCourse}
        inviteStudent={inviteStudent}
      />
    );
  }

  if (normalizedSection === "announcements") {
    return (
      <Announcements
        announcements={announcements}
        canAdd={true}
        onAdd={addAnnouncement}
      />
    );
  }

  // Default fallback
  return <div>Section not found.</div>;
};

export default TeacherDashboard;
