import { db } from "../db.js";

export async function getAllAssignments() {
  const [rows] = await db.execute("SELECT * FROM assignments");
  return rows;
}

export async function addSolution(assignmentId, studentName, filePath) {
  await db.execute(
    "INSERT INTO solutions (assignment_id, student_name, file_path) VALUES (?, ?, ?)",
    [assignmentId, studentName, filePath]
  );
}