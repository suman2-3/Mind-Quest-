import { db } from "../db.js";

export async function enrollUser(user_id, course_id) {
  const [result] = await db.execute(
    "INSERT INTO enrollments (user_id, course_id) VALUES (?, ?)",
    [user_id, course_id]
  );
  return result.insertId;
}

export async function removeEnrollment(user_id, course_id) {
  await db.execute(
    "DELETE FROM enrollments WHERE user_id = ? AND course_id = ?",
    [user_id, course_id]
  );
}

export async function getEnrollmentsByUser(user_id) {
  const [rows] = await db.execute(
    "SELECT * FROM enrollments WHERE user_id = ?",
    [user_id]
  );
  return rows;
}