import React, { useRef, useState } from "react";
import "./studentAssignments.css";
import axios from "axios";

const StudentAssignments = ({ assignments, onClose }) => {
  const [attendIdx, setAttendIdx] = useState(null);
  const fileInputRefs = useRef([]);
  const [uploading, setUploading] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);

  const handleSolutionUpload = async (idx) => {
    if (!selectedFile) {
      // Example: upload to backend
      setUploading(true);
      const formData = new FormData();
      formData.append("solution", selectedFile);
      formData.append("assignmentId", assignments[idx].id); // adjust as needed

      try {
        await axios.post(
          "http://localhost:5000/api/assignments/upload",
          formData,
          {
            headers: { "Content-Type": "multipart/form-data" },
          }
        );
        alert(
          `Solution "${selectedfile.name}" uploaded for assignment "${assignments[idx].title}"`
        );
        setSelectedFile(null);
        if (fileInputRefs.current[idx]) fileInputRefs.current[idx].value = "";
      } catch (err) {
        alert("Failed to upload solution.");
      }
      setUploading(false);
    }
  };

  return (
    <div className="student-assignments-container">
      <button
        className="student-close-btn"
        style={{ marginBottom: "1rem", float: "right" }}
        onClick={onClose}
      >
        Close
      </button>

      <h2>Assignments</h2>
      {assignments.length === 0 ? (
        <p>No assignments available.</p>
      ) : (
        <ul className="student-assignment-list">
          {assignments.map((a, idx) => (
            <li key={idx} className="student-assignment-item">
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
              {typeof a.questionPaper === "string" && a.questionPaper && (
                <div>
                  <strong>Question Paper:</strong>
                  <button
                    className="student-view-btn"
                    onClick={() => setAttendIdx(idx)}
                  >
                    Attend Assignment
                  </button>
                  <a
                    href={`http://localhost:5000${a.questionPaper}`}
                    download
                    className="student-download-link"
                  >
                    Download Question Paper
                  </a>
                </div>
              )}
            </li>
          ))}
        </ul>
      )}

      {/* Attend Assignment Modal */}
      {attendIdx !== null && (
        <div
          className="student-viewer-modal"
          onClick={() => setAttendIdx(null)}
        >
          <div
            className="student-viewer-content"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="student-close-btn"
              onClick={() => setAttendIdx(null)}
            >
              Close
            </button>
            <h3>{assignments[attendIdx].title}</h3>
            <p>
              <strong>Description:</strong> {assignments[attendIdx].description}
            </p>
            {typeof assignments[attendIdx].questionPaper === "string" &&
              assignments[attendIdx].questionPaper && (
                <>
                  <iframe
                    src={`http://localhost:5000${assignments[attendIdx].questionPaper}`}
                    title="Question Paper"
                    width="100%"
                    height="400px"
                    style={{ border: "none", marginBottom: "1rem" }}
                  />
                  <div style={{ marginBottom: "1rem" }}>
                    <button
                      className="student-expand-btn"
                      onClick={() =>
                        window.open(
                          `http://localhost:5000${assignments[attendIdx].questionPaper}`,
                          "_blank"
                        )
                      }
                    >
                      Expand
                    </button>
                  </div>
                </>
              )}
            <div>
              <label className="student-upload-label">
                Upload Solution (PDF/DOC):
                <input
                  type="file"
                  accept=".pdf,.doc,.docx"
                  style={{ marginLeft: "0.5rem" }}
                  ref={(el) => (fileInputRefs.current[attendIdx] = el)}
                  onChange={(e) => setSelectedFile(e.target.files[0])}
                  disabled={uploading}
                />
              </label>
              <button
                className="student-submit-btn"
                style={{ marginLeft: "1rem" }}
                onClick={() => handleSolutionUpload(attendIdx)}
                disabled={uploading || !selectedFile}
              >
                {uploading ? "Submitting..." : "Submit"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default StudentAssignments;
