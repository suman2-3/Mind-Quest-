import express from "express";
import multer from "multer";
import { fetchAssignments, uploadSolution } from "../controllers/assignmentsController.js";
import { db } from "../db.js"; 

const router = express.Router();
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) => cb(null, Date.now() + "-" + file.originalname)
});
const upload = multer({ storage });

router.get("/", fetchAssignments);
router.post("/upload", upload.single("solution"), uploadSolution);

// --- Add this route for assignment creation ---
router.post("/", upload.single("questionPaper"), async (req, res) => {
  const { title, description, dueDate, course } = req.body;
  const questionPaperPath = req.file ? `/uploads/${req.file.filename}` : null;

  try {
    const [result] = await db.execute(
      "INSERT INTO assignments (title, description, dueDate, course, questionPaper) VALUES (?, ?, ?, ?, ?)",
      [title, description, dueDate, course, questionPaperPath]
    );

    res.json({
      id: result.insertId,
      title,
      description,
      dueDate,
      course,
      questionPaper: questionPaperPath,
    });
     } catch (err) {
    console.error("Error saving assignment:", err);
    res.status(500).json({ error: "Failed to save assignment" });
  }
});
// ----------------------------------------------

export default router;