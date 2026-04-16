import express from "express";
import { addAnnouncement, fetchAnnouncements } from "../controllers/announcementsController.js";
const router = express.Router();

router.post("/", addAnnouncement);
router.get("/", fetchAnnouncements);

export default router;