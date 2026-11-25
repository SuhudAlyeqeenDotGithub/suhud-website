import nodemailer from "nodemailer";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const name =
      typeof body.name === "string" ? body.name.trim().slice(0, 100) : "";
    const senderEmail =
      typeof body.senderEmail === "string" ? body.senderEmail.trim() : "";
    const message = typeof body.message === "string" ? body.message.trim() : "";

    if (!message || !senderEmail) {
      return Response.json(
        { message: "Email and message are required." },
        { status: 400 },
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (
      !emailRegex.test(senderEmail) ||
      senderEmail.length > 254 ||
      message.length > 5000
    ) {
      return Response.json(
        {
          message: "Enter a valid email and a message under 5,000 characters.",
        },
        { status: 400 },
      );
    }

    if (!process.env.EMAIL || !process.env.PASSWORD) {
      return Response.json(
        { message: "The contact form is not configured." },
        { status: 503 },
      );
    }

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL,
        pass: process.env.PASSWORD,
      },
    });

    const mailOptions = {
      from: process.env.EMAIL,
      replyTo: senderEmail,
      to: process.env.EMAIL,
      subject: `Portfolio message from ${name || senderEmail}`,
      text: `Hi Suhud. Please see the below message from ${name} || ${senderEmail}: \n\n${message}`,
    };

    await transporter.sendMail(mailOptions);
    return Response.json({ message: "Message sent successfully. Thank you." });
  } catch (error) {
    console.error("Error sending email:", error);
    return Response.json(
      { message: "Email not sent. Please try again later." },
      { status: 500 },
    );
  }
}
