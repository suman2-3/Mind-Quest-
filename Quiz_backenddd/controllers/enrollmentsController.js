import { enrollUser, removeEnrollment, getEnrollmentsByUser } from "../models/enrollmentModel.js";

export const enroll = async (req, res) => {
  const { user_id, course_id } = req.body;
  const id = await enrollUser(user_id, course_id);
  res.json({ id, user_id, course_id });
};

export const unenroll = async (req, res) => {
  const { user_id, course_id } = req.body;
  await removeEnrollment(user_id, course_id);
  res.json({ message: "Unenrolled" });
};

export const fetchEnrollments = async (req, res) => {
  const { user_id } = req.query;
  const enrollments = await getEnrollmentsByUser(user_id);
  res.json(enrollments);
};