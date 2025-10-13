const nodemailer = require("nodemailer");
const path = require("path");

const db = require("../models");
const User = db.users;
const env = process.env.NODE_ENV || "staging";
const config = require(__dirname + "/../config/default.json")[env];
const { smtpUser, smtpPassword, smtpPort, smtpServer, mailFrom } = config.smtp;
var https = require("https");

// Generate random strings.
const generateRandom = (length = 32, alphanumeric = true) => {
  let data = "",
    keys = "";
  if (alphanumeric) {
    keys = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
  } else {
    keys = "0123456789";
  }
  for (let i = 0; i < length; i++) {
    data += keys.charAt(Math.floor(Math.random() * keys.length));
  }
  return data;
};

// Send email
const sendEmail = async (emailTo, emailSubject, emailContent) => {
  const transporter = nodemailer.createTransport({
    host: smtpServer,
    port: smtpPort,
    secure: true, // Use `true` for port 465, `false` for all other ports
    auth: {
      user: smtpUser,
      pass: smtpPassword,
    },
  });

  const info = await transporter.sendMail({
    from: mailFrom, 
    to: emailTo, 
    subject: emailSubject, 
    html: emailContent, 
  });

  return info.messageId;
};

module.exports = {
  generateRandom,
  sendEmail
};
