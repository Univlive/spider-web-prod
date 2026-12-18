import type { VercelRequest, VercelResponse } from "@vercel/node";
import nodemailer from "nodemailer";
import { sendDiscordEmbed } from "./_lib/discordLogger.js";

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function buildTransporter() {
  const user = process.env.SMTP_USER?.trim();
  const pass = process.env.SMTP_PASS?.trim();
  if (!user || !pass) return null;

  const host = process.env.SMTP_HOST?.trim();
  if (host) {
    const port = Number(process.env.SMTP_PORT || 587);
    return nodemailer.createTransport({
      host,
      port,
      secure: port === 465,
      auth: { user, pass },
    });
  }

  return nodemailer.createTransport({
    service: "gmail",
    auth: { user, pass },
  });
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const body = (req.body ?? {}) as Record<string, unknown>;
  const name = String(body.name ?? "").trim();
  const email = String(body.email ?? "").trim();
  const phone = String(body.phone ?? "").trim();
  const institution = String(body.coaching ?? body.institution ?? "").trim();
  const message = String(body.exam ?? body.message ?? "General Enquiry").trim();

  if (!name || !email || !phone || !institution) {
    return res.status(400).json({ error: "Name, email, phone, and institution are required." });
  }

  const transporter = buildTransporter();
  if (!transporter) {
    return res.status(503).json({
      error: "Email service is not configured. Set SMTP_USER and SMTP_PASS in Vercel.",
    });
  }

  const fromAddress = process.env.SMTP_FROM?.trim() || process.env.SMTP_USER!.trim();
  const toAddress =
    process.env.CONTACT_TO_EMAIL?.trim() ||
    process.env.SMTP_USER!.trim() ||
    "info.univlive@gmail.com";

  const textBody = [
    "New Interest Form Submission — PrepareKaro",
    "",
    `Full Name: ${name}`,
    `Email: ${email}`,
    `Phone: ${phone}`,
    `Institution / Coaching Center: ${institution}`,
    `Message: ${message}`,
  ].join("\n");

  const htmlBody = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; color: #14142B;">
      <h2 style="margin-bottom: 12px; color: #2F6BFF;">New Interest Form Submission — PrepareKaro</h2>
      <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
        <tr><td style="padding: 8px 0; font-weight: bold; width: 180px;">Full Name</td><td style="padding: 8px 0;">${escapeHtml(name)}</td></tr>
        <tr><td style="padding: 8px 0; font-weight: bold;">Email</td><td style="padding: 8px 0;">${escapeHtml(email)}</td></tr>
        <tr><td style="padding: 8px 0; font-weight: bold;">Phone</td><td style="padding: 8px 0;">${escapeHtml(phone)}</td></tr>
        <tr><td style="padding: 8px 0; font-weight: bold;">Institution</td><td style="padding: 8px 0;">${escapeHtml(institution)}</td></tr>
        <tr><td style="padding: 8px 0; font-weight: bold; vertical-align: top;">Message</td><td style="padding: 8px 0; white-space: pre-wrap;">${escapeHtml(message)}</td></tr>
      </table>
    </div>
  `;

  try {
    await transporter.sendMail({
      from: `"PrepareKaro" <${fromAddress}>`,
      to: toAddress,
      replyTo: email,
      subject: `New Interest Form — ${institution}`,
      text: textBody,
      html: htmlBody,
    });
  } catch (err) {
    console.error("[api/contact] Failed to send email", err);
    return res.status(500).json({ error: "Failed to send email notification." });
  }

  // Best-effort Discord notification if configured
  void sendDiscordEmbed("info", `New Interest Form — ${institution}`, [
    { name: "Name", value: name, inline: true },
    { name: "Institution", value: institution, inline: true },
    { name: "Phone", value: phone, inline: true },
    { name: "Email", value: email, inline: true },
    { name: "Message", value: message },
  ]);

  return res.status(200).json({ ok: true });
}
