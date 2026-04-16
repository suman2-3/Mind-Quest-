import { addGrade, getGradesByStudent } from "../models/gradeModel.js";

export const createGrade = async (req, res) => {
  const { solution_id, grade, feedback } = req.body;
  const id = await addGrade(solution_id, grade, feedback);
  res.json({ id, solution_id, grade, feedback });
};

export const fetchGrades = async (req, res) => {
  const { student_id } = req.query;
  const grades = await getGradesByStudent(student_id);
  res.json(grades);
};