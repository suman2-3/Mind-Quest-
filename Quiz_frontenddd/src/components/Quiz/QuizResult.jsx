import React from "react";

export default function QuizResult({ results = [] }) {
  return (
    <div>
      <h2>Quiz Results</h2>
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr>
            <th>Quiz</th>
            <th>Date</th>
            <th>Score</th>
            <th>Feedback</th>
          </tr>
        </thead>
        <tbody>
          {results.map((r) => (
            <tr key={r.id}>
              <td>{r.quiz}</td>
              <td>{r.date}</td>
              <td>{r.score}</td>
              <td>{r.feedback}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
