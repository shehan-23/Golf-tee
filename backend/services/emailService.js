import nodemailer from 'nodemailer';

export const sendEmail = async (to, subject, message, attachments = []) => {
  try {
    console.log('📧 Preparing to send email to:', to); // add debug log

    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    const mailOptions = {
      from: process.env.EMAIL_USER,
      to,
      subject,
      text: message,
      attachments,
    };

    const info = await transporter.sendMail(mailOptions);
    console.log('✅ Email sent:', info.response);
  } catch (error) {
    console.error('❌ Email failed:', error.message);
  }
};
