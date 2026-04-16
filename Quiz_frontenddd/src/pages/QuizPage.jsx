import React, { useState, useEffect } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";

const QuizPage = () => {
  const [quizzes, setQuizzes] = useState([]);
  const { courseId } = useParams();

  useEffect(() => {
    const fetchQuizzes = async () => {
      try {
        const response = await axios.get(
          `http://localhost:5000/api/quizzes?course_id=${courseId}`
        );
        setQuizzes(response.data);
      } catch (error) {
        console.error("Error fetching quizzes:", error);
      }
    };

    if (courseId) {
      fetchQuizzes();
    }
  }, [courseId]);

  if (!quizzes.length) {
    return (
      <div className="no-quizzes">No quizzes available for this course.</div>
    );
  }

  return (
    <div className="quiz-page">
      <h2>Course Quizzes</h2>
      <div className="quiz-list">
        {quizzes.map((quiz) => (
          <div key={quiz.id} className="quiz-card">
            <h3>{quiz.title}</h3>
            <p>{quiz.instructions}</p>
            <div className="quiz-details">
              <span>Date: {new Date(quiz.date).toLocaleDateString()}</span>
              <span>Duration: {quiz.duration} minutes</span>
            </div>
            {quiz.quizFile && (
              <div className="quiz-file">
                <a
                  href={`http://localhost:5000/uploads/${quiz.quizFile}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View Quiz File
                </a>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default QuizPage;
