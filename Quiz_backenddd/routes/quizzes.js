import express from "express";
import multer from "multer";
import { createQuiz, fetchQuizzes, fetchQuizById, getQuizzesByCourse, submitQuiz } from "../controllers/quizzesController.js";
import * as quizzesController from '../controllers/quizzesController.js';

const router = express.Router();
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) => cb(null, Date.now() + "-" + file.originalname)
});
const upload = multer({ storage });

router.post("/", upload.single("quizFile"), createQuiz);

// Use one GET route for all quizzes
router.get("/", (req, res, next) => {
  if (req.query.course_id) {
    return getQuizzesByCourse(req, res, next);
  }
  return fetchQuizzes(req, res, next);
});

router.get("/:id", fetchQuizById);

// Add the quiz submission route
router.post("/submit", submitQuiz);

export default router;