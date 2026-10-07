import nodemailer from 'nodemailer';

export async function sendOTPEmail(to, otp) {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, NODE_ENV } = process.env;

  const hasCredentials = SMTP_HOST && SMTP_USER && SMTP_PASS;

  if (!hasCredentials) {
    if (NODE_ENV === 'development' || NODE_ENV === 'test') {
      // Professional Fallback for Development: Log directly to terminal
      console.log('\n=================================================');
      console.log('                 DEVELOPMENT MODE                ');
      console.log('=================================================');
      console.log(`To: ${to}`);
      console.log(`Subject: Your Veda Garden Verification Code`);
      console.log(`OTP CODE: >>>  ${otp}  <<<`);
      console.log('-------------------------------------------------');
      console.log('To send real emails, add SMTP credentials to .env.local');
      console.log('=================================================\n');
      return { simulated: true, messageId: 'simulated_dev_id' };
    } else {
      // In production, missing credentials should throw an error to prevent silent failures
      throw new Error("SMTP credentials are required in production to send emails.");
    }
  }

  // We have real credentials, send the email!
  const transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port: Number(SMTP_PORT) || 587,
    secure: Number(SMTP_PORT) === 465,
    auth: {
      user: SMTP_USER,
      pass: SMTP_PASS,
    },
  });

  const mailOptions = {
    from: `"Veda Garden" <${SMTP_USER}>`,
    to,
    subject: "Your Veda Garden Verification Code",
    text: `Your verification code is: ${otp}. It will expire in 5 minutes.`,
    html: `
      <div style="font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; padding: 30px; max-width: 600px; margin: 0 auto; background-color: #fff8f5; border-radius: 8px; border: 1px solid #e5d5ce;">
        <h2 style="color: #a13916; text-align: center; margin-bottom: 30px;">Veda Garden</h2>
        <p style="color: #57423b; font-size: 16px;">Hello,</p>
        <p style="color: #57423b; font-size: 16px;">Thank you for choosing Veda Garden! Use the following code to verify your email address. This code is valid for 5 minutes.</p>
        <div style="text-align: center; margin: 40px 0;">
          <span style="font-size: 40px; font-weight: bold; letter-spacing: 8px; color: #d4af37; background: white; padding: 15px 30px; border-radius: 8px; display: inline-block; box-shadow: 0 4px 6px rgba(0,0,0,0.05);">${otp}</span>
        </div>
        <p style="color: #8b716a; font-size: 14px; text-align: center;">If you didn't request this, you can safely ignore this email.</p>
      </div>
    `,
  };

  const info = await transporter.sendMail(mailOptions);
  return info;
}
