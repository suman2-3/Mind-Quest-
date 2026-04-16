import React, { useState } from "react";

export default function QuizUpload({ quizId, onUpload }) {
  const [file, setFile] = useState(null);

  const handleChange = (e) => setFile(e.target.files[0]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (file && onUpload) onUpload(quizId, file);
  };

  return (
    <form onSubmit={handleSubmit}>
      <h3>Upload Answer Sheet</h3>
      <input
        type="file"
        accept=".pdf,.docx,.jpg,.png"
        onChange={handleChange}
        required
      />
      <button type="submit" style={{ marginLeft: 8 }}>
        Upload
      </button>
      {file && <span style={{ marginLeft: 8 }}>{file.name}</span>}
    </form>
  );
}
