import nodemailer from "nodemailer";

export const inviteStudent = async (req, res) => {
  const { courseName, email } = req.body;
  if (!courseName || !email) {
    return res.status(400).json({ error: "Missing courseName or email" });
  }

  // Configure your email transport (use your real credentials)
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: "22bcs242@iiitdmj.ac.in",
      pass: "sdgq ejqo hebd dpvh", // App Password
    },
  });

  const mailOptions = {
    from: '"Canvas LMS" <22bcs242@iiitdmj.ac.in>',
    to: email,
    subject: `Invitation to join course: ${courseName}`,
    text: `You have been invited to join the course "${courseName}". Please log in to your account to accept the invitation.`,
  };

  try {
    await transporter.sendMail(mailOptions);
    res.json({ message: "Invitation sent!" });
  } catch (err) {
    console.error("Error sending email:", err);
    res.status(500).json({ error: "Failed to send invitation email." });
  }
};