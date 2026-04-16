import { db } from "../db.js";

export async function createUser(name, email, password, role) {
  const [result] = await db.execute(
    "INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)",
    [name, email, password, role]
  );
  return result.insertId;
}

export async function getUserByEmail(email) {
  const [rows] = await db.execute("SELECT * FROM users WHERE email = ?", [email]);
  return rows[0];
}

export async function getAllUsers() {
  const [rows] = await db.execute("SELECT * FROM users");
  return rows;
}