import express from "express";
import cors from "cors";
import assignmentsRoutes from "./routes/assignments.js";
import coursesRoutes from "./routes/courses.js";
import usersRoutes from "./routes/users.js";
import enrollmentsRoutes from "./routes/enrollments.js";
import announcementsRoutes from "./routes/announcements.js";
import gradesRoutes from "./routes/grades.js";
import inviteRoutes from "./routes/invite.js";
import quizzesRoutes from "./routes/quizzes.js";
import modulesRoutes from "./routes/modules.js";

const app = express();
// const quizzesRoutes = require('./routes/quizzes');


app.use(cors());
app.use(express.json());
app.use("/uploads", express.static("uploads"));

app.use("/api/assignments", assignmentsRoutes);
app.use("/api/courses", coursesRoutes);
app.use("/api/users", usersRoutes);
app.use("/api/enrollments", enrollmentsRoutes);
app.use("/api/announcements", announcementsRoutes);
app.use("/api/grades", gradesRoutes);
app.use("/api", inviteRoutes);
app.use('/uploads', express.static('uploads'));
app.use("/api/quizzes", quizzesRoutes);
app.use("/api/modules", modulesRoutes);

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

app.use((err, req, res, next) => {
  console.error("Global error:", err);
  res.status(500).json({ error: err.message || "Unknown error" });
});