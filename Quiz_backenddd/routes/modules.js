import express from "express";
import multer from "multer";
import { db } from "../db.js";

const router = express.Router();
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) => cb(null, Date.now() + "-" + file.originalname),
});
const upload = multer({ storage });

router.post("/", upload.single("moduleFile"), async (req, res) => {
     console.log("BODY:", req.body);
  console.log("FILE:", req.file);
  const { course_id } = req.body;
  const filePath = req.file ? `/uploads/${req.file.filename}` : null;
  if (!course_id || !filePath) {
    return res.status(400).json({ error: "Missing course or file" });
  }
  try {
    await db.execute(
      "INSERT INTO modules (course_id, file_path, uploaded_at) VALUES (?, ?, NOW())",
      [course_id, filePath]
    );
    res.json({ message: "Module uploaded successfully" });
  } catch (err) {
    console.error("Module upload error:", err);
    res.status(500).json({ error:err.message || "Failed to upload module" });
  }
});

export default router;