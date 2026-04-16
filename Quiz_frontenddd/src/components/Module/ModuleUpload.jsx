import React, { useState } from "react";
import "./moduleUpload.css";

export default function ModuleUpload({ courses = [], onClose }) {
  const [selectedCourse, setSelectedCourse] = useState("");
  const [file, setFile] = useState(null);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedCourse || !file) {
      alert("Please select a course and choose a file.");
      return;
    }
    const formData = new FormData();
    formData.append("course_id", selectedCourse);
    formData.append("moduleFile", file);

    const res = await fetch("http://localhost:5000/api/modules", {
      method: "POST",
      body: formData,
    });
    if (res.ok) {
      setSuccess(true);
      setTimeout(() => {
        setSuccess(false);
        onClose();
      }, 1500);
    } else {
      alert("Failed to upload module.");
    }
  };

  return (
    <div className="module-upload-modal">
      <form onSubmit={handleSubmit}>
        <h3>Upload Module</h3>
        <select
          className="module-upload-input"
          value={selectedCourse}
          onChange={(e) => setSelectedCourse(e.target.value)}
          required
        >
          <option value="">Select Course</option>
          {courses.map((c) => (
            <option key={c.id || c.course_id} value={c.id || c.course_id}>
              {c.name}
            </option>
          ))}
        </select>
        <input
          className="module-upload-input"
          type="file"
          accept=".pdf,.doc,.docx,.ppt,.pptx,.zip,.rar"
          onChange={(e) => setFile(e.target.files[0])}
          required
        />
        <div style={{ marginTop: 16 }}>
          <button type="submit" className="primary">
            Upload
          </button>
          <button type="button" onClick={onClose} style={{ marginLeft: 8 }}>
            Cancel
          </button>
        </div>
        {success && (
          <div className="module-upload-success">
            Module uploaded successfully!
          </div>
        )}
      </form>
    </div>
  );
}
