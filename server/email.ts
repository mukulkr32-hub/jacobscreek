import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_APP_PASSWORD,
  },
});

export function generateOtp(): string {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

export async function sendOtpEmail(to: string, otp: string): Promise<boolean> {
  if (!process.env.GMAIL_USER || !process.env.GMAIL_APP_PASSWORD) {
    console.log("Email not configured. OTP for", to, "is:", otp);
    return true;
  }
  
  try {
    await transporter.sendMail({
      from: `"Maeri" <${process.env.GMAIL_USER}>`,
      to,
      subject: "Your Maeri Verification Code",
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 480px; margin: 0 auto; padding: 24px; background: #0a0a0a; color: #fff;">
          <div style="text-align: center; margin-bottom: 24px;">
            <div style="display: inline-block; width: 48px; height: 48px; background: #FF5722; border-radius: 12px; line-height: 48px; font-size: 24px; font-weight: bold; color: #000;">M</div>
          </div>
          <h1 style="text-align: center; font-size: 24px; margin-bottom: 8px;">Verification Code</h1>
          <p style="text-align: center; color: #999; margin-bottom: 24px;">Enter this code to verify your email</p>
          <div style="background: #111; border: 1px solid #333; border-radius: 12px; padding: 24px; text-align: center; margin-bottom: 24px;">
            <span style="font-size: 36px; font-weight: bold; letter-spacing: 8px; color: #FF5722;">${otp}</span>
          </div>
          <p style="color: #666; font-size: 14px; text-align: center;">This code expires in 10 minutes.</p>
          <p style="color: #666; font-size: 14px; text-align: center;">If you didn't request this, please ignore this email.</p>
        </div>
      `,
    });
    console.log("OTP email sent successfully to", to);
    return true;
  } catch (error) {
    console.error("Email send error:", error);
    console.log("📧 FALLBACK - OTP for", to, "is:", otp);
    return true;
  }
}

export async function sendOrderConfirmation(to: string, orderDetails: any): Promise<boolean> {
  if (!process.env.GMAIL_USER || !process.env.GMAIL_APP_PASSWORD) {
    console.log("Email not configured. Order confirmation for", to);
    return true;
  }
  
  try {
    await transporter.sendMail({
      from: `"Maeri" <${process.env.GMAIL_USER}>`,
      to,
      subject: "Order Confirmed - Maeri",
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 480px; margin: 0 auto; padding: 24px; background: #0a0a0a; color: #fff;">
          <div style="text-align: center; margin-bottom: 24px;">
            <div style="display: inline-block; width: 48px; height: 48px; background: #FF5722; border-radius: 12px; line-height: 48px; font-size: 24px; font-weight: bold; color: #000;">M</div>
          </div>
          <h1 style="text-align: center; font-size: 24px; margin-bottom: 8px;">Order Confirmed!</h1>
          <p style="text-align: center; color: #999; margin-bottom: 24px;">Thank you for your order</p>
          <div style="background: #111; border: 1px solid #333; border-radius: 12px; padding: 24px; margin-bottom: 24px;">
            <p style="margin: 0 0 8px;"><strong>Order ID:</strong> ${orderDetails.id}</p>
            <p style="margin: 0 0 8px;"><strong>Total:</strong> ₹${orderDetails.totalAmount}</p>
            <p style="margin: 0;"><strong>Status:</strong> ${orderDetails.status}</p>
          </div>
          <p style="color: #666; font-size: 14px; text-align: center;">We'll notify you when your order ships.</p>
        </div>
      `,
    });
    return true;
  } catch (error) {
    console.error("Email send error:", error);
    return false;
  }
}
