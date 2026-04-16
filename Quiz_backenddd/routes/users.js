import express from "express";
import { registerUser, loginUser, fetchUsers } from "../controllers/usersController.js";
const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/", fetchUsers);

export default router;