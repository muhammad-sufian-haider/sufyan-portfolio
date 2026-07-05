import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/contact-schema";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    // Validate input
    const result = contactSchema.safeParse(body);
    if (!result.success) {
      return NextResponse.json(
        { error: "Validation failed", details: result.error.flatten() },
        { status: 400 },
      );
    }

    const { name, email, subject, message } = result.data;

    // ── Resend integration ───────────────────────────────────────
    // To activate: add RESEND_API_KEY to .env.local (get it from resend.com)
    const apiKey = process.env.RESEND_API_KEY;

    if (apiKey) {
      const { Resend } = await import("resend");
      const resend = new Resend(apiKey);

      await resend.emails.send({
        from: "Portfolio Contact <onboarding@resend.dev>",
        to: ["sufyancreatives@gmail.com"],
        replyTo: email,
        subject: `[Portfolio] ${subject}`,
        html: `
          <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto;">
            <h2 style="color: #111;">New message from your portfolio</h2>
            <table style="width: 100%; border-collapse: collapse;">
              <tr><td style="padding: 8px 0; color: #555; font-weight: bold;">From:</td><td>${name} (${email})</td></tr>
              <tr><td style="padding: 8px 0; color: #555; font-weight: bold;">Subject:</td><td>${subject}</td></tr>
            </table>
            <hr style="margin: 20px 0; border: none; border-top: 1px solid #eee;" />
            <div style="white-space: pre-wrap; color: #333; line-height: 1.6;">${message}</div>
            <hr style="margin: 20px 0; border: none; border-top: 1px solid #eee;" />
            <p style="color: #999; font-size: 12px;">Sent from sufyan's portfolio contact form</p>
          </div>
        `,
      });
    } else {
      // Dev fallback: log to console when no API key is set
      console.log("📧 Contact form submission (Resend not configured):", {
        name,
        email,
        subject,
        message,
      });
    }

    return NextResponse.json({ success: true, message: "Message sent successfully!" });
  } catch (error) {
    console.error("Contact API error:", error);
    return NextResponse.json(
      { error: "Failed to send message. Please try again." },
      { status: 500 },
    );
  }
}
