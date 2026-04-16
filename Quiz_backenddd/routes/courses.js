import express from "express";
import { fetchCourses, createCourse } from "../controllers/coursesController.js";
const router = express.Router();

router.get("/", fetchCourses);
router.post("/", createCourse);

export default router;