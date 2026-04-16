import React, { useState } from "react";
import "./quiz.css";

export default function CreateAssignment({ courses, onCreate, onClose }) {
  const [selectedCourse, setSelectedCourse] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [questionPaper, setQuestionPaper] = useState(null);
  const [file, setFile] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("handleSubmit called");
    if (!selectedCourse || !title || !description || !dueDate) {
      alert("Please fill all required fields.");
      return;
    }
    onCreate({
      course: selectedCourse,
      title,
      description,
      dueDate,
      questionPaper: file,
    });
    setSelectedCourse("");
    setTitle("");
    setDescription("");
    setDueDate("");
    setQuestionPaper(null);
    onClose();
  };

  return (
    <div className="create-assignment-container">
      <h3>Create Assignment</h3>
      <form className="create-assignment-form" onSubmit={handleSubmit}>
        <div>
          <label>
            Course:
            <select
              value={selectedCourse}
              onChange={(e) => setSelectedCourse(e.target.value)}
              required
              className="create-assignment-input"
            >
              <option value="">Select Course</option>
              {courses.map((c, idx) => (
                <option key={idx} value={c.name}>
                  {c.name}
                </option>
              ))}
            </select>
          </label>
        </div>
        <div>
          <label>
            Title:
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              className="create-assignment-input"
            />
          </label>
        </div>
        <div>
          <label>
            Description:
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
              className="create-assignment-input"
            />
          </label>
        </div>
        <div>
          <label>
            Due Date:
            <input
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              required
              className="create-assignment-input"
            />
          </label>
        </div>
        <div>
          <label>
            Upload Question Paper:
            <input
              type="file"
              accept=".pdf,.doc,.docx,.txt"
              className="create-assignment-input"
              onChange={(e) => setQuestionPaper(e.target.files[0])}
            />
          </label>
        </div>

        <input
          type="file"
          accept=".pdf"
          onChange={(e) => setFile(e.target.files[0])}
          required
        />
        <button type="submit">Create</button>

        <button
          type="button"
          onClick={onClose}
          className="create-assignment-btn"
        >
          Cancel
        </button>
      </form>
    </div>
  );
}
