import React from "react";

export default function QuizList({
  quizzes = [],
  onSelect,
  onDownload,
  onUpload,
}) {
  return (
    <div>
      <h2>Quizzes</h2>
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr>
            <th>Quiz</th>
            <th>Due Date</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {quizzes.map((q) => (
            <tr key={q.id}>
              <td>
                <button
                  onClick={() => onSelect && onSelect(q)}
                  style={{
                    background: "none",
                    border: "none",
                    color: "#1976d2",
                    cursor: "pointer",
                  }}
                >
                  {q.title}
                </button>
              </td>
              <td>{q.dueDate}</td>
              <td>{q.status}</td>
              <td>
                <button onClick={() => onDownload && onDownload(q.id)}>
                  Download
                </button>
                <label style={{ marginLeft: 8 }}>
                  <input
                    type="file"
                    style={{ display: "none" }}
                    onChange={(e) =>
                      onUpload && onUpload(q.id, e.target.files[0])
                    }
                  />
                  <span style={{ cursor: "pointer", color: "#1976d2" }}>
                    Upload
                  </span>
                </label>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
