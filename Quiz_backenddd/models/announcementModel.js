import { db } from "../db.js";

export async function createAnnouncement(course_id, text, type, date) {
  const sql = "INSERT INTO announcements (text, type, date, course_id) VALUES (?, ?, ?, ?)";
  const [result] = await db.execute(sql, [text, type, date, course_id]);
  return result.insertId;
}

export async function getAnnouncementsByCourse(course_id) {
  const [rows] = await db.execute(
    "SELECT * FROM announcements WHERE course_id = ?",
    [course_id]
  );
  return rows;
}