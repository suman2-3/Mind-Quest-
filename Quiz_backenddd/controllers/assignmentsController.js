import { getAllAssignments, addSolution } from "../models/assignmentModel.js";

export const fetchAssignments = async (req, res) => {
  try {
    const assignments = await getAllAssignments();
    res.json(assignments);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch assignments" });
  }
};

export const uploadSolution = async (req, res) => {
  try {
    const { assignmentId, studentName } = req.body;
    if (!req.file) return res.status(400).json({ error: "No file uploaded" });
    await addSolution(assignmentId, studentName, req.file.path);
    res.json({ message: "Solution uploaded successfully" });
  } catch (err) {
    res.status(500).json({ error: "Failed to upload solution" });
  }
};