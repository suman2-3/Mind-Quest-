import { db } from "../db.js";

export async function addGrade(solution_id, grade, feedback) {
  const [result] = await db.execute(
    "INSERT INTO grades (solution_id, grade, feedback) VALUES (?, ?, ?)",
    [solution_id, grade, feedback]
  );
  return result.insertId;
}

export async function getGradesByStudent(student_id) {
  const [rows] = await db.execute(
    `SELECT g.*, s.assignment_id
     FROM grades g
     JOIN solutions s ON g.solution_id = s.id
     WHERE s.student_id = ?`,
    [student_id]
  );
  return rows;
}