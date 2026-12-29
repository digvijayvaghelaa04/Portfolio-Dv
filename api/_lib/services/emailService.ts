import { Resend } from "resend";
import { env } from "../config/env.js";
import type { ContactPayload } from "../validators/contactValidator.js";

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function sendContactEmail(payload: ContactPayload): Promise<void> {
  if (!env.resendApiKey) {
    throw new Error("Email service is not configured.");
  }

  const resend = new Resend(env.resendApiKey);
  const safeName = escapeHtml(payload.name);
  const safeEmail = escapeHtml(payload.email);
  const safeSubject = escapeHtml(payload.subject);
  const safeMessage = escapeHtml(payload.message);

  const data = await resend.emails.send({
    from: "Portfolio Contact <onboarding@resend.dev>",
    to: [env.contactEmail],
    subject: `New Portfolio Message: ${payload.subject}`,
    replyTo: payload.email,
    html: `
      <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #e2e8f0; border-radius: 8px; overflow: hidden;">
        <div style="background-color: #6366f1; padding: 24px; text-align: center;">
          <h2 style="color: white; margin: 0; font-size: 24px;">New Contact Request</h2>
        </div>
        <div style="padding: 32px; background-color: #ffffff;">
          <p style="margin: 0 0 16px; color: #475569; font-size: 16px;">
            <strong>From:</strong> ${safeName} (<a href="mailto:${safeEmail}" style="color: #6366f1;">${safeEmail}</a>)
          </p>
          <p style="margin: 0 0 24px; color: #475569; font-size: 16px;">
            <strong>Subject:</strong> ${safeSubject}
          </p>
          
          <div style="background-color: #f8fafc; padding: 24px; border-radius: 8px; border-left: 4px solid #6366f1;">
            <p style="margin: 0; color: #1e293b; font-size: 16px; line-height: 1.6; white-space: pre-wrap;">${safeMessage}</p>
          </div>
          
          <p style="margin: 32px 0 0; color: #94a3b8; font-size: 12px; text-align: center;">
            Submitted via Portfolio Contact Form &bull; ${new Date().toLocaleString("en-US", { timeZone: "Asia/Kolkata" })}
          </p>
        </div>
      </div>
    `,
  });

  if (data.error) {
    console.error("Resend API Error:", data.error);
    throw new Error(`Resend Error: ${data.error.message || "Unknown error"}`);
  }
}
