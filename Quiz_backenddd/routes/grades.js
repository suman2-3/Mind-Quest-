import express from "express";
import { createGrade, fetchGrades } from "../controllers/gradesController.js";
const router = express.Router();

router.post("/", createGrade);
router.get("/", fetchGrades);

export default router;