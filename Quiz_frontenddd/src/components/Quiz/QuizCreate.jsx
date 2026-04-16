import React, { useState } from "react";
import "./quiz.css";

const QUESTION_TYPES = [
  { value: "multiple-choice", label: "Multiple Choice" },
  { value: "true-false", label: "True/False" },
  { value: "short-answer", label: "Short Answer" },
  { value: "essay", label: "Essay/Open-ended" },
  { value: "fill-blank", label: "Fill in the Blank" },
  { value: "matching", label: "Matching" },
  { value: "ordering", label: "Ordering/Sequencing" },
  { value: "image", label: "Image-based" },
  { value: "numerical", label: "Numerical/Formula" },
];

const defaultQuestion = {
  type: "multiple-choice",
  stem: "",
  options: ["", "", "", ""],
  correct: 0,
  answer: "",
  points: 1,
  matchPairs: [["", ""]],
  orderItems: ["", ""],
  image: null,
  file: null,
};

export default function QuizCreate({ onCreate, onCancel, courses }) {
  const [title, setTitle] = useState("");
  const [instructions, setInstructions] = useState("");
  const [questions, setQuestions] = useState([{ ...defaultQuestion }]);
  const [quizFile, setQuizFile] = useState(null);
  const [selectedCourse, setSelectedCourse] = useState("");
  const [quizDate, setQuizDate] = useState("");
  const [quizDuration, setQuizDuration] = useState(30);

  const addQuestion = () =>
    setQuestions([...questions, { ...defaultQuestion }]);

  const updateQuestion = (idx, field, value) => {
    const updated = [...questions];
    updated[idx][field] = value;
    setQuestions(updated);
  };

  const updateOption = (qIdx, optIdx, value) => {
    const updated = [...questions];
    updated[qIdx].options[optIdx] = value;
    setQuestions(updated);
  };

  const updateMatchPair = (qIdx, pairIdx, side, value) => {
    const updated = [...questions];
    updated[qIdx].matchPairs[pairIdx][side === "left" ? 0 : 1] = value;
    setQuestions(updated);
  };

  const addMatchPair = (qIdx) => {
    const updated = [...questions];
    updated[qIdx].matchPairs.push(["", ""]);
    setQuestions(updated);
  };

  const updateOrderItem = (qIdx, itemIdx, value) => {
    const updated = [...questions];
    updated[qIdx].orderItems[itemIdx] = value;
    setQuestions(updated);
  };

  const addOrderItem = (qIdx) => {
    const updated = [...questions];
    updated[qIdx].orderItems.push("");
    setQuestions(updated);
  };

  const handleImageUpload = (qIdx, file) => {
    const updated = [...questions];
    updated[qIdx].image = file;
    setQuestions(updated);
  };

  const handleFileUpload = (e) => setQuizFile(e.target.files[0]);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Quiz form submitted");
    if (!selectedCourse) {
      alert("Please select a subject/course for this quiz.");
      return;
    }
    if (!quizDate) {
      alert("Please select a date for the quiz.");
      return;
    }
    if (!quizDuration || quizDuration < 1) {
      alert("Please set a valid duration (in minutes) for the quiz.");
      return;
    }
    // Prepare quiz data for backend
    const formData = new FormData();
    formData.append("title", title);
    formData.append("instructions", instructions);
    formData.append("course_id", selectedCourse);
    formData.append("date", quizDate);
    formData.append("duration", quizDuration);
    formData.append(
      "questions",
      JSON.stringify(
        questions.map((q) => {
          const { image, ...rest } = q;
          return rest;
        })
      )
    );
    if (quizFile) formData.append("quizFile", quizFile);
    questions.forEach((q, idx) => {
      if (q.image) formData.append(`questionImage${idx}`, q.image);
    });
    if (onCreate) onCreate(formData);
  };

  return (
    <div className="quiz-builder-modal">
      <h3>Create Quiz</h3>
      <form onSubmit={handleSubmit} style={{ paddingBottom: 80 }}>
        <select
          className="quiz-input"
          value={selectedCourse}
          onChange={(e) => setSelectedCourse(e.target.value)}
          required
        >
          <option value="">Select Subject/Course</option>
          {courses.map((c, idx) => (
            <option
              key={c.id || c.course_id || idx}
              value={c.id || c.course_id || c.name}
            >
              {c.name}
            </option>
          ))}
        </select>
        <input
          className="quiz-input"
          type="text"
          placeholder="Quiz Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
        <textarea
          className="quiz-input"
          placeholder="Instructions (optional)"
          value={instructions}
          onChange={(e) => setInstructions(e.target.value)}
        />
        <div style={{ marginBottom: 12 }}>
          <label style={{ fontWeight: "bold", color: "#1976d2" }}>
            Quiz Date:&nbsp;
            <input
              className="quiz-input"
              type="date"
              value={quizDate}
              onChange={(e) => setQuizDate(e.target.value)}
              required
              style={{ width: 180 }}
            />
          </label>
        </div>
        <div style={{ marginBottom: 12 }}>
          <label style={{ fontWeight: "bold", color: "#1976d2" }}>
            Quiz Duration (minutes):&nbsp;
            <input
              className="quiz-input"
              type="number"
              min={1}
              value={quizDuration}
              onChange={(e) => setQuizDuration(e.target.value)}
              required
              style={{ width: 120 }}
            />
          </label>
        </div>
        <div className="quiz-upload-section">
          <label>
            Upload Question Paper (PDF/Image):{" "}
            <input
              type="file"
              accept=".pdf,.jpg,.jpeg,.png"
              onChange={handleFileUpload}
            />
          </label>
          {quizFile && <span style={{ marginLeft: 8 }}>{quizFile.name}</span>}
        </div>
        {questions.map((q, idx) => (
          <div key={idx} className="quiz-question-block">
            <div>
              <label
                style={{
                  color: "#1976d2",
                  fontWeight: "bold",
                  fontSize: "1.1em",
                }}
              >
                Question {idx + 1}:
              </label>
              <input
                className="quiz-input"
                type="text"
                placeholder="Question stem"
                value={q.stem}
                onChange={(e) => updateQuestion(idx, "stem", e.target.value)}
                required
              />
            </div>
            <div>
              <label style={{ color: "#388e3c", fontWeight: "bold" }}>
                Type:
              </label>
              <select
                value={q.type}
                onChange={(e) => updateQuestion(idx, "type", e.target.value)}
                className="quiz-type-select"
              >
                {QUESTION_TYPES.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
            {/* Question Type Inputs */}
            {q.type === "multiple-choice" && (
              <div>
                {q.options.map((opt, oidx) => (
                  <div
                    key={oidx}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      marginBottom: 4,
                    }}
                  >
                    <input
                      className="quiz-input"
                      type="text"
                      placeholder={`Option ${oidx + 1}`}
                      value={opt}
                      onChange={(e) => updateOption(idx, oidx, e.target.value)}
                      required
                      style={{ flex: 1 }}
                    />
                    <input
                      type="radio"
                      name={`correct-${idx}`}
                      checked={q.correct === oidx}
                      onChange={() => updateQuestion(idx, "correct", oidx)}
                      style={{ marginLeft: 8 }}
                    />
                    <span style={{ marginLeft: 4 }}>Correct</span>
                  </div>
                ))}
                <button
                  type="button"
                  className="quiz-mini-btn"
                  onClick={() =>
                    updateQuestion(idx, "options", [...q.options, ""])
                  }
                >
                  + Option
                </button>
              </div>
            )}
            {q.type === "true-false" && (
              <div>
                <label>
                  <input
                    type="radio"
                    name={`tf-${idx}`}
                    checked={q.correct === 0}
                    onChange={() => updateQuestion(idx, "correct", 0)}
                  />{" "}
                  True
                </label>
                <label style={{ marginLeft: 16 }}>
                  <input
                    type="radio"
                    name={`tf-${idx}`}
                    checked={q.correct === 1}
                    onChange={() => updateQuestion(idx, "correct", 1)}
                  />{" "}
                  False
                </label>
              </div>
            )}
            {q.type === "short-answer" && (
              <div>
                <input
                  className="quiz-input"
                  type="text"
                  placeholder="Correct answer"
                  value={q.answer}
                  onChange={(e) =>
                    updateQuestion(idx, "answer", e.target.value)
                  }
                />
              </div>
            )}
            {q.type === "essay" && (
              <div>
                <textarea
                  className="quiz-input"
                  placeholder="Sample answer or notes (optional)"
                  value={q.answer}
                  onChange={(e) =>
                    updateQuestion(idx, "answer", e.target.value)
                  }
                />
              </div>
            )}
            {q.type === "fill-blank" && (
              <div>
                <input
                  className="quiz-input"
                  type="text"
                  placeholder="Correct answer"
                  value={q.answer}
                  onChange={(e) =>
                    updateQuestion(idx, "answer", e.target.value)
                  }
                />
              </div>
            )}
            {q.type === "matching" && (
              <div>
                {q.matchPairs.map((pair, pidx) => (
                  <div
                    key={pidx}
                    style={{ display: "flex", gap: 8, marginBottom: 4 }}
                  >
                    <input
                      className="quiz-input"
                      type="text"
                      placeholder="Left"
                      value={pair[0]}
                      onChange={(e) =>
                        updateMatchPair(idx, pidx, "left", e.target.value)
                      }
                    />
                    <span>↔</span>
                    <input
                      className="quiz-input"
                      type="text"
                      placeholder="Right"
                      value={pair[1]}
                      onChange={(e) =>
                        updateMatchPair(idx, pidx, "right", e.target.value)
                      }
                    />
                  </div>
                ))}
                <button
                  type="button"
                  className="quiz-mini-btn"
                  onClick={() => addMatchPair(idx)}
                >
                  + Pair
                </button>
              </div>
            )}
            {q.type === "ordering" && (
              <div>
                {q.orderItems.map((item, oidx) => (
                  <div
                    key={oidx}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      marginBottom: 4,
                    }}
                  >
                    <input
                      className="quiz-input"
                      type="text"
                      placeholder={`Item ${oidx + 1}`}
                      value={item}
                      onChange={(e) =>
                        updateOrderItem(idx, oidx, e.target.value)
                      }
                    />
                  </div>
                ))}
                <button
                  type="button"
                  className="quiz-mini-btn"
                  onClick={() => addOrderItem(idx)}
                >
                  + Item
                </button>
              </div>
            )}
            {q.type === "image" && (
              <div>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleImageUpload(idx, e.target.files[0])}
                />
                {q.image && (
                  <span style={{ marginLeft: 8 }}>{q.image.name}</span>
                )}
                <input
                  className="quiz-input"
                  type="text"
                  placeholder="Correct answer"
                  value={q.answer}
                  onChange={(e) =>
                    updateQuestion(idx, "answer", e.target.value)
                  }
                />
              </div>
            )}
            {q.type === "numerical" && (
              <div>
                <input
                  className="quiz-input"
                  type="text"
                  placeholder="Correct answer (number/formula)"
                  value={q.answer}
                  onChange={(e) =>
                    updateQuestion(idx, "answer", e.target.value)
                  }
                />
              </div>
            )}
            <div>
              <label>Points:</label>
              <input
                className="quiz-input"
                type="number"
                min={1}
                value={q.points}
                onChange={(e) =>
                  updateQuestion(idx, "points", Number(e.target.value))
                }
                style={{ width: 60, marginLeft: 8 }}
              />
            </div>
          </div>
        ))}
        <button type="button" className="quiz-add-btn" onClick={addQuestion}>
          + Add Question
        </button>
        <div
          style={{
            position: "sticky",
            bottom: 0,
            background: "#fff",
            padding: "16px 0 0 0",
            display: "flex",
            justifyContent: "flex-end",
            zIndex: 10,
            borderTop: "1px solid #eee",
            marginTop: 12,
          }}
        >
          <button type="submit">Create Quiz</button>
          <button type="button" onClick={onCancel} style={{ marginLeft: 8 }}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
