import { createUser, getUserByEmail, getAllUsers } from "../models/userModel.js";
import bcrypt from "bcrypt";

export const registerUser = async (req, res) => {
  const { name, email, password, role } = req.body;
  if (!name || !email || !password || !role) return res.status(400).json({ error: "All fields required" });
  const hashed = await bcrypt.hash(password, 10);
  const id = await createUser(name, email, hashed, role);
  res.json({ id, name, email, role });
};

export const loginUser = async (req, res) => {
  const { email, password } = req.body;
  const user = await getUserByEmail(email);
  if (!user) return res.status(401).json({ error: "Invalid credentials" });
  const match = await bcrypt.compare(password, user.password);
  if (!match) return res.status(401).json({ error: "Invalid credentials" });
  res.json({ id: user.id, name: user.name, email: user.email, role: user.role });
};

export const fetchUsers = async (req, res) => {
  const users = await getAllUsers();
  res.json(users);
};