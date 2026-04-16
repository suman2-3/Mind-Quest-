import { db } from "../db.js";

export async function addQuiz(quizData) {
      const { title, instructions, questions, quizFile, course_id, date, duration } = quizData;
  const [result] = await db.query(
    `INSERT INTO quizzes (title, instructions, questions, quizFile, course_id, date, duration)
     VALUES (?, ?, ?, ?, ?, ?, ?)`,
    [title, instructions, questions, quizFile, course_id, date, duration]
  );
  return result.insertId;
};

export const getAllQuizzes = async () => {
  const [results] = await db.query(`
    SELECT q.*, c.name as course_name 
    FROM quizzes q
    LEFT JOIN courses c ON q.course_id = c.id
    ORDER BY q.date DESC`);
  results.forEach(q => {
    try {
      if (q.questions && typeof q.questions === "string" && q.questions.trim() !== "") {
        q.questions = JSON.parse(q.questions);
      } else {
        q.questions = [];
      }
    } catch (e) {
      q.questions = [];
    }
  });
  return results;
};

export const getQuizById = async (id) => {
  const [results] = await db.query("SELECT * FROM quizzes WHERE id = ?", [id]);
  if (results.length === 0) return null;
  const quiz = results[0];
  try {
    if (quiz.questions && typeof quiz.questions === "string" && quiz.questions.trim() !== "") {
      quiz.questions = JSON.parse(quiz.questions);
    } else {
      quiz.questions = [];
    }
  } catch (e) {
    quiz.questions = [];
  }
  return quiz;
};

// Get quizzes for a student based on enrollments
export const getQuizzesForStudent = async (studentId) => {
  const [results] = await db.query(
    `SELECT q.* FROM quizzes q
     JOIN enrollments e ON q.course_id = e.course_id
     WHERE e.student_id = ?`, [studentId]
  );
  results.forEach(q => {
    try {
      if (q.questions && typeof q.questions === "string" && q.questions.trim() !== "") {
        q.questions = JSON.parse(q.questions);
      } else {
        q.questions = [];
      }
    } catch (e) {
      q.questions = [];
    }
  });
  return results;
};

