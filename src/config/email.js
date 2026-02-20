import nodemailer from "nodemailer";

let transporter = null;

function getTransporter() {
  if (!transporter) {
    transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });
  }
  return transporter;
}

// Call after dotenv has loaded
export const verifyEmailTransporter = () => {
  getTransporter().verify((err) => {
    if (err) {
      console.error("❌ Email transporter verification failed:", err.message);
    } else {
      console.log("📧 Email transporter is ready");
    }
  });
};

export const sendEmail = async (to, subject, text, html) => {
  const mailOptions = {
    from: `"BidMatrix" <${process.env.EMAIL_USER}>`,
    to,
    subject,
    text,
  };

  if (html) {
    mailOptions.html = html;
  }

  const info = await getTransporter().sendMail(mailOptions);
  console.log(
    "📧 Email sent successfully to",
    to,
    "| messageId:",
    info.messageId,
  );
  return info;
};
