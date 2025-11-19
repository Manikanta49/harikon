const express = require('express');
const router = express.Router();
const Contact = require('../models/Contact');
const nodemailer = require('nodemailer');

module.exports = (io) => {
  // create transporter
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 587),
    secure: false,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS
    }
  });

  router.post('/', async (req, res) => {
    try {
      const { name, email, service, message } = req.body;
      if (!name || !email || !message) return res.status(400).json({ error: "Missing fields" });

      // Save to DB
      const doc = await Contact.create({ name, email, service, message });

      // Send email to admin
      const mailOptions = {
        from: process.env.SMTP_USER,
        to: process.env.ADMIN_EMAIL,
        subject: `New contact from ${name}`,
        text: `Name: ${name}\nEmail: ${email}\nService: ${service}\n\nMessage:\n${message}`
      };
      transporter.sendMail(mailOptions, (err, info) => {
        if (err) console.error("Mail error:", err);
        else console.log("Mail sent:", info.response);
      });

      // Emit to connected admin clients in real-time
      io.emit('newMessage', { id: doc._id, name, email, service, message, createdAt: doc.createdAt });

      return res.json({ ok: true, id: doc._id });
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: "Server error" });
    }
  });

  return router;
};
