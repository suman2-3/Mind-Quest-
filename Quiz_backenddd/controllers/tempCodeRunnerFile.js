import { getAllCourses, addCourse } from "../models/courseModel.js";

export const fetchCourses = async (req, res) => {
  try {
    const courses = await getAllCourses();
    res.json(courses);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch courses" });
  }
};

export const createCourse = async (req, res) => {
  try {
    const { name, description, teacher_id } = req.body;
    if (!name || !teacher_id) {
      return res.status(400).json({ error: "Name and teacher_id required" });
    }
    const id = await addCourse(name, description, teacher_id);
    res.json({ id, name, description, teacher_id });
  } catch (err) {
    res.status(500).json({ error: "Failed to create course" });
  }
};