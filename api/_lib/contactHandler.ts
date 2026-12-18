import type { VercelRequest, VercelResponse } from "@vercel/node";
import nodemailer from "nodemailer";
import { getAdmin } from "./firebaseAdmin.js";
import { requireUser } from "./requireUser.js";
import { sendDiscordEmbed } from "./discordLogger.js";

const VALID_STATUSES = ["NEW", "CONTACTED", "CONVERTED", "ARCHIVED"] as const;
type InquiryStatus = (typeof VALID_STATUSES)[number];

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

async function handleAdminGet(req: VercelRequest, res: VercelResponse) {
  await requireUser(req, { roles: ["ADMIN"] });
  const db = getAdmin().firestore();
  const snap = await db.collection("inquiries").limit(500).get();

  const inquiries = snap.docs
    .map((doc) => {
      const d = doc.data() as Record<string, unknown>;
      const createdTs = d.createdAt as { toMillis?: () => number; seconds?: number } | undefined;
      const createdMs =
        typeof createdTs?.toMillis === "function"
          ? createdTs.toMillis()
          : typeof createdTs?.seconds === "number"
            ? createdTs.seconds * 1000
            : typeof d.createdAtIso === "string"
              ? Date.parse(d.createdAtIso) || 0
              : 0;

      return {
        id: doc.id,
        name: String(d.name || ""),
        email: String(d.email || ""),
        phone: String(d.phone || ""),
        institution: String(d.institution || ""),
        message: String(d.message || ""),
        status: (VALID_STATUSES.includes(d.status as InquiryStatus)
          ? d.status
          : "NEW") as InquiryStatus,
        notes: String(d.notes || ""),
        source: String(d.source || "landing_page"),
        createdAtIso:
          typeof d.createdAtIso === "string"
            ? d.createdAtIso
            : createdMs
              ? new Date(createdMs).toISOString()
              : "",
        createdMs,
      };
    })
    .sort((a, b) => b.createdMs - a.createdMs);

  return res.status(200).json({ inquiries });
}

async function handleAdminPatch(req: VercelRequest, res: VercelResponse) {
  await requireUser(req, { roles: ["ADMIN"] });
  const body = (req.body ?? {}) as Record<string, unknown>;
  const id = String(body.id ?? "").trim();
  if (!id) return res.status(400).json({ error: "Inquiry id is required" });

  const firebaseAdmin = getAdmin();
  const updates: Record<string, unknown> = {
    updatedAt: firebaseAdmin.firestore.FieldValue.serverTimestamp(),
  };

  if (body.status !== undefined) {
    const status = String(body.status).toUpperCase() as InquiryStatus;
    if (!VALID_STATUSES.includes(status)) {
      return res.status(400).json({ error: "Invalid status value" });
    }
    updates.status = status;
  }

  if (body.notes !== undefined) {
    updates.notes = String(body.notes ?? "").trim();
  }

  const db = firebaseAdmin.firestore();
  await db.doc(`inquiries/${id}`).update(updates);
  return res.status(200).json({ ok: true });
}

async function handleAdminDelete(req: VercelRequest, res: VercelResponse) {
  await requireUser(req, { roles: ["ADMIN"] });
  const body = (req.body ?? {}) as Record<string, unknown>;
  const id = String(body.id ?? req.query?.id ?? "").trim();
  if (!id) return res.status(400).json({ error: "Inquiry id is required" });

  const db = getAdmin().firestore();
  await db.doc(`inquiries/${id}`).delete();
  return res.status(200).json({ ok: true });
}

async function handlePublicPost(req: VercelRequest, res: VercelResponse) {
  const body = (req.body ?? {}) as Record<string, unknown>;
  const name = String(body.name ?? "").trim();
  const email = String(body.email ?? "").trim();
  const phone = String(body.phone ?? "").trim();
  const institution = String(body.coaching ?? body.institution ?? "").trim();
  const message = String(body.exam ?? body.message ?? "General Enquiry").trim();

  if (!name || !email || !phone || !institution) {
    return res.status(400).json({ error: "Name, email, phone, and institution are required." });
  }

  const createdAtIso = new Date().toISOString();
  let inquiryId: string | null = null;
  let saved = false;
  let emailSent = false;

  // 1. Save inquiry to Firestore so it always appears in the Admin Portal
  try {
    const firebaseAdmin = getAdmin();
    const db = firebaseAdmin.firestore();
    const docRef = await db.collection("inquiries").add({
      name,
      email,
      phone,
      institution,
      message,
      status: "NEW",
      notes: "",
      source: "landing_page",
      createdAt: firebaseAdmin.firestore.FieldValue.serverTimestamp(),
      createdAtIso,
      updatedAt: firebaseAdmin.firestore.FieldValue.serverTimestamp(),
    });
    inquiryId = docRef.id;
    saved = true;
  } catch (err) {
    console.error("[api/contact] Failed to save inquiry to Firestore", err);
  }

  // 2. Send email notification if SMTP is configured
  const transporter = buildTransporter();
  if (transporter) {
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
      emailSent = true;
    } catch (err) {
      console.error("[api/contact] Failed to send email", err);
    }
  }

  if (!saved && !emailSent) {
    return res.status(500).json({
      error: "Failed to record inquiry or send email notification.",
    });
  }

  void sendDiscordEmbed("info", `New Interest Form — ${institution}`, [
    { name: "Name", value: name, inline: true },
    { name: "Institution", value: institution, inline: true },
    { name: "Phone", value: phone, inline: true },
    { name: "Email", value: email, inline: true },
    { name: "Message", value: message },
  ]);

  return res.status(200).json({ ok: true, id: inquiryId, saved, emailSent });
}

export async function handleContactSubmission(req: VercelRequest, res: VercelResponse) {
  try {
    if (req.method === "POST") return await handlePublicPost(req, res);
    if (req.method === "GET") return await handleAdminGet(req, res);
    if (req.method === "PATCH") return await handleAdminPatch(req, res);
    if (req.method === "DELETE") return await handleAdminDelete(req, res);
    return res.status(405).json({ error: "Method not allowed" });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : "Request failed";
    const status =
      msg.includes("Missing Authorization") || msg.includes("Token verification")
        ? 401
        : msg.includes("Forbidden")
          ? 403
          : 500;
    return res.status(status).json({ error: msg });
  }
}
