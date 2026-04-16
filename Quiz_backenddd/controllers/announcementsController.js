import { createAnnouncement, getAnnouncementsByCourse } from "../models/announcementModel.js";

export const addAnnouncement = async (req, res) => {
  const { course_id, text, type, date } = req.body;
  const id = await createAnnouncement(course_id, text, type, date);
  res.json({ id, course_id, text, type, date });
};

export const fetchAnnouncements = async (req, res) => {
  const { course_id } = req.query;
  const announcements = await getAnnouncementsByCourse(course_id);
  res.json(announcements);
};