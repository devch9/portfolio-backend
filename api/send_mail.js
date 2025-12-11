const express = require("express");
const router = express.Router();
const nodemailer = require("nodemailer");

// POST /api/send-mail
router.post("/send-mail", async (req, res) => {
  const { email, message } = req.body;

  if (!email || !message) {
    return res.status(400).json({ error: "Email and message are required" });
  }

  try {
    const transporter = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 587,
      secure: false,
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    await transporter.sendMail({
      from: email,
      to: "chdev819@gmail.com",
      subject: `New Mail from ${email}`,
      text: message,
    });

    res.json({ success: true, message: "Mail sent successfully!" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to send email" });
  }
});

// IMPORTANT: export router, not an app
module.exports = router;
