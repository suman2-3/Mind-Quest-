import { addQuiz, getAllQuizzes, getQuizById } from "../models/quizModel.js";
import { db } from "../db.js";

export const createQuiz = async (req, res) => {
  try {
    // Get all fields from req.body (for multipart/form-data, all fields are strings)
    const {
      title,
      instructions,
      questions,
      course_id,
      date,
      duration,
    } = req.body;

    // If questions is a string, keep as string for DB storage
    // If you want to parse and validate, you can do: JSON.parse(questions)

    const quizFile = req.file ? `/uploads/${req.file.filename}` : null;

    const id = await addQuiz({
      title,
      instructions,
      questions,
      quizFile,
      course_id,
      date,
      duration,
    });
    console.log("Quiz created with ID:", id); // <-- Add this line
    res.json({
      id,
      title,
      instructions,
      questions,
      quizFile,
      course_id,
      date,
      duration,
    });
  } catch (err) {
    console.error("Quiz creation error:", err);
    res.status(500).json({ error: "Failed to create quiz" });
  }
};


export const fetchQuizzes = async (req, res) => {
  try {
    const quizzes = await getAllQuizzes();
    res.json(quizzes);
  } catch (err) {
    console.error("Error fetching quizzes:", err); // Add this line
    res.status(500).json({ error: "Failed to fetch quizzes" });
  }
};




export const fetchQuizById = async (req, res) => {
  try {
    const quiz = await getQuizById(req.params.id);
    if (!quiz) return res.status(404).json({ error: "Quiz not found" });
    res.json(quiz);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch quiz" });
  }
};




// export const getQuizzesByCourse = (req, res) => {
//   try {
//     const courseName = req.query.course;
//     if (!courseName) return res.status(400).json({ error: "Course name required" });

//     db.query('SELECT id FROM courses WHERE name = ?', [courseName], (err, results) => {
//       if (err) {
//         console.error("DB error (course lookup):", err);
//         return res.status(500).json({ error: "DB error (course lookup)" });
//       }
//       if (!results || results.length === 0) {
//         console.error("Course not found:", courseName);
//         return res.status(404).json({ error: "Course not found" });
//       }
//       const courseId = results[0].id;
//       db.query('SELECT * FROM quizzes WHERE course_id = ?', [courseId], (err, quizzes) => {
//         if (err) {
//           console.error("DB error (quiz lookup):", err);
//           return res.status(500).json({ error: "DB error (quiz lookup)" });
//         }
//         if (!Array.isArray(quizzes)) {
//           console.error("Quizzes result is not an array:", quizzes);
//           return res.status(500).json({ error: "Unexpected DB result" });
//         }
//         quizzes.forEach(q => { 
//           try {
//             if (q.questions && typeof q.questions === "string" && q.questions.trim() !== "") {
//               q.questions = JSON.parse(q.questions);
//             } else {
//               q.questions = [];
//             }
//           } catch (e) {
//             console.error("Error parsing questions for quiz id", q.id, e, "Raw questions:", q.questions);
//             q.questions = [];
//           }
//         });
//         res.json(quizzes);
//       });
//     });
//   } catch (err) {
//     console.error("Unexpected error in getQuizzesByCourse:", err);
//     res.status(500).json({ error: "Unexpected server error" });
//   }
// };


export const getQuizzesByCourse = (req, res) => {
  try {
    const courseId = req.query.course_id;
    if (!courseId) return res.status(400).json({ error: "Course ID required" });
    db.query('SELECT * FROM quizzes WHERE course_id = ?', [courseId], (err, quizzes) => {
      if (err) {
        console.error("DB error (quiz lookup):", err);
        return res.status(500).json({ error: "DB error (quiz lookup)" });
      }
      if (!Array.isArray(quizzes)) {
        console.error("Quizzes result is not an array:", quizzes);
        return res.status(500).json({ error: "Unexpected DB result" });
      }
      quizzes.forEach(q => {
        try {
          if (q.questions && typeof q.questions === "string" && q.questions.trim() !== "") {
            q.questions = JSON.parse(q.questions);
          } else {
            q.questions = [];
          }
        } catch (e) {
          console.error("Error parsing questions for quiz id", q.id, e, "Raw questions:", q.questions);
          q.questions = [];
        }
      });
      res.json(quizzes);
    });
  } catch (err) {
    console.error("Unexpected error in getQuizzesByCourse:", err);
    res.status(500).json({ error: "Unexpected server error" });
  }
};


// Example handler
export const submitQuiz = async (req, res) => {
  try {
    const { quizId, studentId, answers } = req.body;
    if (!quizId || !studentId || !answers) {
      return res.status(400).json({ error: "Missing quizId, studentId, or answers" });
    }
    // Fetch quiz questions for grading
    const [quizRows] = await db.query('SELECT questions FROM quizzes WHERE id = ?', [quizId]);
    if (!quizRows || quizRows.length === 0) {
      return res.status(404).json({ error: "Quiz not found" });
    }
    let questions;
    try {
      questions = typeof quizRows[0].questions === 'string' ? JSON.parse(quizRows[0].questions) : quizRows[0].questions;
    } catch (e) {
      return res.status(500).json({ error: "Invalid quiz questions format" });
    }
    // Calculate score and feedback
    let score = 0;
    let total = questions.length;
    let feedback = [];
    questions.forEach((q, idx) => {
      const qid = q.id || idx;
      let correct = false;
      let correctAnswer = q.type === "Multiple Choice" ? q.options[q.correct] : q.answer;
      if (q.type === "Multiple Choice" && answers[qid] === q.options[q.correct]) {
        score++;
        correct = true;
      } else if (q.type !== "Multiple Choice" && answers[qid] && q.answer && answers[qid].trim().toLowerCase() === q.answer.trim().toLowerCase()) {
        score++;
        correct = true;
      }
      feedback.push({
        question: q.stem,
        yourAnswer: answers[qid],
        correctAnswer,
        correct
      });
    });
    // Save the result to the database
    const submittedAt = new Date();
    const sql = `INSERT INTO quiz_results (quiz_id, student_id, answers, submitted_at, score, total) VALUES (?, ?, ?, ?, ?, ?)`;
    await db.query(sql, [quizId, studentId, JSON.stringify(answers), submittedAt, score, total]);
    console.log("Quiz submitted and graded:", { quizId, studentId, score, total, feedback });
    res.json({ success: true, score, total, feedback });
  } catch (err) {
    console.error("Quiz submission error:", err);
    res.status(500).json({ error: "Failed to submit quiz" });
  }
};
