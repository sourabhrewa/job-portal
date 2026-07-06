const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  service: "gmail",

  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

const sendInterviewEmail = async ({
  to,
  candidateName,
  company,
  jobTitle,
  interviewDate,
  interviewTime,
  mode,
  meetingLink,
  location,
  message,
}) => {

  const html = `
      <h2>Interview Scheduled</h2>

      <p>Hello <b>${candidateName}</b>,</p>

      <p>Your interview has been scheduled.</p>

      <hr>

      <p><b>Company:</b> ${company}</p>

      <p><b>Role:</b> ${jobTitle}</p>

      <p><b>Date:</b> ${interviewDate}</p>

      <p><b>Time:</b> ${interviewTime}</p>

      <p><b>Mode:</b> ${mode}</p>

      ${
        mode === "Online"
          ? `<p><b>Meeting Link:</b> ${meetingLink}</p>`
          : `<p><b>Location:</b> ${location}</p>`
      }

      <p>${message}</p>

      <hr>

      <p>Regards</p>

      <b>HR Team</b>
    `;

  await transporter.sendMail({
    from: process.env.EMAIL_USER,
    to,
    subject: "Interview Scheduled",
    html,
  });

};

module.exports = {
  sendInterviewEmail,
};