import React from "react";

export default function QuizDetailsPage({ quiz }) {
  if (!quiz) return <div>No quiz selected.</div>;
  return (
    <div className="quiz-details-container">
      <h2>{quiz.title}</h2>
      <p>{quiz.instructions}</p>
      <ul>
        {quiz.questions.map((q, idx) => (
          <li key={idx} style={{ marginBottom: 16 }}>
            <strong>
              Q{idx + 1} ({q.type}):
            </strong>{" "}
            {q.stem}
            {q.options && q.options.length > 0 && (
              <ul>
                {q.options.map((opt, oidx) => (
                  <li key={oidx}>{opt}</li>
                ))}
              </ul>
            )}
            {q.answer && <div>Answer: {q.answer}</div>}
            {q.points && <div>Points: {q.points}</div>}
          </li>
        ))}
      </ul>
    </div>
  );
}
