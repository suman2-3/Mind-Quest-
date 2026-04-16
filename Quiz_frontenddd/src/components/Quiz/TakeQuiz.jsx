import React, { useState, useEffect } from "react";
import FullScreenQuiz from "./fullScreen";
import "./quiz.css";

export default function TakeQuiz({ quiz, onSubmit, onClose, onChangeAnswers }) {
  const [answers, setAnswers] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [timeLeft, setTimeLeft] = useState(
    quiz.duration ? quiz.duration * 60 : 1800 // fallback 30 min
  );

  useEffect(() => {
    if (timeLeft <= 0 && !submitting) {
      handleSubmit();
    }
    const timer = setInterval(() => setTimeLeft((t) => t - 1), 1000);
    return () => clearInterval(timer);
  }, [timeLeft, submitting]);

  const formatTime = (t) => {
    const m = Math.floor(t / 60);
    const s = t % 60;
    return `${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
  };

  if (!quiz) return null;

  const handleChange = (questionId, value) => {
    setAnswers((prev) => {
      const updated = { ...prev, [questionId]: value };
      if (onChangeAnswers) onChangeAnswers(updated);
      return updated;
    });
  };

  const handleSubmit = async (e) => {
    if (e) e.preventDefault();
    if (submitting) return; // Prevent double submit
    setSubmitting(true);
    try {
      await onSubmit(answers);
    } catch (err) {
      console.error("Quiz submission error:", err);
    }
    setSubmitting(false);
  };

  console.log("TakeQuiz rendered", quiz);

  return (
    <FullScreenQuiz onSubmit={() => handleSubmit()} onClose={onClose}>
      {/* Quiz Info Section */}
      <div style={{
        background: '#f8f9fa',
        borderRadius: '10px',
        padding: '18px 24px',
        margin: '18px auto 18px auto',
        maxWidth: '700px',
        boxShadow: '0 2px 8px rgba(44,123,182,0.08)',
        textAlign: 'left',
        fontSize: '1.1rem',
      }}>
        <div style={{ fontWeight: 'bold', fontSize: '1.5rem', color: '#2d7bb6', marginBottom: '8px' }}>{quiz.title}</div>
        {quiz.instructions && (
          <div style={{ marginBottom: '8px', color: '#444' }}><strong>Instructions:</strong> {quiz.instructions}</div>
        )}
        {quiz.date && (
          <div style={{ color: '#888' }}><strong>Date:</strong> {new Date(quiz.date).toLocaleString()}</div>
        )}
      </div>
      <div
        style={{ fontWeight: "bold", color: "#2d7bb6", marginBottom: "1rem" }}
      >
        Time Left: {formatTime(timeLeft)}
      </div>
      <form onSubmit={handleSubmit}>
        {Array.isArray(quiz.questions) && quiz.questions.length > 0 ? (
          <>
            {quiz.questions.map((q, idx) => (
              <div className="quiz-question" key={q.id || idx}>
                <div className="quiz-question-title">
                  {idx + 1}. {q.stem}
                </div>
                {q.type === "Multiple Choice" ? (
                  <div className="quiz-options">
                    {q.options.map((opt, optIdx) => (
                      <label key={optIdx}>
                        <input
                          type="radio"
                          name={`question_${q.id || idx}`}
                          value={opt}
                          checked={answers[q.id || idx] === opt}
                          onChange={() => handleChange(q.id || idx, opt)}
                          required
                        />
                        <span>{opt}</span>
                      </label>
                    ))}
                  </div>
                ) : (
                  <input
                    className="quiz-text-input"
                    type="text"
                    value={answers[q.id || idx] || ""}
                    onChange={(e) => handleChange(q.id || idx, e.target.value)}
                    required
                  />
                )}
              </div>
            ))}
            <div className="quiz-actions">
              <button
                type="submit"
                className="quiz-submit-btn"
                disabled={submitting}
              >
                {submitting ? "Submitting..." : "Submit Quiz"}
              </button>
              <button
                type="button"
                className="quiz-cancel-btn"
                onClick={onClose}
                disabled={submitting}
              >
                Cancel
              </button>
            </div>
          </>
        ) : (
          <div>
            No questions in this quiz.
            <div className="quiz-actions">
              <button
                type="submit"
                className="quiz-submit-btn"
                disabled={submitting}
              >
                {submitting ? "Submitting..." : "Submit Quiz"}
              </button>
              <button
                type="button"
                className="quiz-cancel-btn"
                onClick={onClose}
              >
                Cancel
              </button>
            </div>
          </div>
        )}
      </form>
    </FullScreenQuiz>
  );
}
