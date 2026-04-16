import { db } from "../db.js";

// Get all courses
export async function getAllCourses() {
  const [rows] = await db.execute("SELECT * FROM courses");
  return rows;
}

// Add a new course
export async function addCourse(name, description, teacher_id) {
  const [result] = await db.execute(
    "INSERT INTO courses (name, description, teacher_id) VALUES (?, ?, ?)",
    [name, description, teacher_id]
  );
  return result.insertId;
}