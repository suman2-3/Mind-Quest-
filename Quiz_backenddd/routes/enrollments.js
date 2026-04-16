import express from "express";
import { enroll, unenroll, fetchEnrollments } from "../controllers/enrollmentsController.js";
const router = express.Router();

router.post("/", enroll);
router.delete("/", unenroll);
router.get("/", fetchEnrollments);

export default router;