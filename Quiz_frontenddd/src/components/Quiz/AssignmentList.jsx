import React from "react";
import "./quiz.css";
import axios from "axios";

function AssignmentsList({ assignments, onClose = () => {} }) {
  if (!assignments || assignments.length === 0) {
    return <div>No assignments available.</div>;
  }

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/assignments")
      .then((res) => setAssignments(res.data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <ul>
      {assignments.map((a) => (
        <li key={a.id}>{a.title}</li>
      ))}
    </ul>
  );
}

const AssignmentList = ({ assignments, onClose }) => (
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
            }}
          >
            <div style={{ color: "#2d7bb6", fontWeight: "bold" }}>
              <strong>Title:</strong> {a.title}
            </div>
            <div style={{ color: "#2d7bb6", fontWeight: "bold" }}>
              <strong>Course:</strong> {a.course}
            </div>
            <div style={{ color: "#2d7bb6", fontWeight: "bold" }}>
              <strong>Due Date:</strong> {a.dueDate}
            </div>
            <div style={{ color: "#2d7bb6", fontWeight: "bold" }}>
              <strong>Description:</strong> {a.description}
            </div>

            {typeof a.questionPaper === "string" && a.questionPaper && (
              <div>
                <strong>Question Paper:</strong>
                <a
                  href={`http://localhost:5000${a.questionPaper}`}
                  download
                  style={{ marginLeft: "0.5rem", color: "#2d7bb6" }}
                >
                  {a.questionPaper.split("/").pop()}
                </a>
              </div>
            )}
          </li>
        ))}
      </ul>
    )}
    <button
      className="create-assignment-btn"
      onClick={onClose}
      style={{ marginTop: "1rem" }}
    >
      Close
    </button>
  </div>
);

export default AssignmentList;
