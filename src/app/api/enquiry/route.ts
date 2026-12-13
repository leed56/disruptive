import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { ENQUIRY_TOPICS, SITE_CONFIG, type EnquiryTopic } from "@/lib/site";

export const runtime = "nodejs";

interface EnquiryPayload {
  name?: unknown;
  company?: unknown;
  email?: unknown;
  phone?: unknown;
  need?: unknown;
  description?: unknown;
  website?: unknown;
}

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 10;
const rateLimitStore = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (rateLimitStore.get(ip) ?? []).filter(
    (time) => now - time < RATE_LIMIT_WINDOW_MS
  );
  if (timestamps.length >= RATE_LIMIT_MAX_REQUESTS) {
    rateLimitStore.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  rateLimitStore.set(ip, timestamps);
  return false;
}

function asTrimmedString(value: unknown, maxLength: number): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLength);
}

export async function POST(request: NextRequest) {
  const clientIp =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "unknown";

  if (isRateLimited(clientIp)) {
    return NextResponse.json(
      {
        ok: false,
        error:
          "Too many enquiries were submitted in a short period. Please wait a few minutes and try again.",
      },
      { status: 429 }
    );
  }

  let body: EnquiryPayload;
  try {
    body = (await request.json()) as EnquiryPayload;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request format." },
      { status: 400 }
    );
  }

  // Honeypot check
  const honeypot = asTrimmedString(body.website, 100);
  if (honeypot.length > 0) {
    return NextResponse.json(
      { ok: false, error: "Submission rejected." },
      { status: 400 }
    );
  }

  const name = asTrimmedString(body.name, 120);
  const company = asTrimmedString(body.company, 150);
  const email = asTrimmedString(body.email, 200);
  const phone = asTrimmedString(body.phone, 60);
  const need = asTrimmedString(body.need, 120);
  const description = asTrimmedString(body.description, 4000);

  const fieldErrors: Record<string, string> = {};

  if (name.length < 2) {
    fieldErrors.name = "Please enter your name.";
  }

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    fieldErrors.email = "Please enter a valid email address.";
  }

  if (!ENQUIRY_TOPICS.includes(need as EnquiryTopic)) {
    fieldErrors.need = "Please select a valid project category.";
  }

  if (description.length < 20) {
    fieldErrors.description =
      "Please share a brief description of your project (at least 20 characters).";
  }

  if (Object.keys(fieldErrors).length > 0) {
    return NextResponse.json(
      {
        ok: false,
        error: "Please review the highlighted fields and try again.",
        fieldErrors,
      },
      { status: 400 }
    );
  }

  const enquiryRecord = {
    source: SITE_CONFIG.domain,
    submittedAt: new Date().toISOString(),
    name,
    company: company || null,
    email,
    phone: phone || null,
    need,
    description,
  };

  const textBody = [
    `New project enquiry from ${SITE_CONFIG.domain}`,
    "",
    `Name: ${name}`,
    `Company: ${company || "Not provided"}`,
    `Email: ${email}`,
    `Phone / WhatsApp: ${phone || "Not provided"}`,
    `Need: ${need}`,
    "",
    "Project Description:",
    description,
  ].join("\n");

  const smtpHost = process.env.SMTP_HOST?.trim();
  const smtpPort = Number(process.env.SMTP_PORT?.trim() || "465");
  const smtpUser = process.env.SMTP_USER?.trim();
  const smtpPass = process.env.SMTP_PASS?.trim();
  const enquiryToEmail =
    process.env.ENQUIRY_TO_EMAIL?.trim() || smtpUser || SITE_CONFIG.email;

  const resendApiKey = process.env.RESEND_API_KEY?.trim();
  const enquiryFromEmail = process.env.ENQUIRY_FROM_EMAIL?.trim();
  const webhookUrl = process.env.ENQUIRY_WEBHOOK_URL?.trim();
  const webhookSecret = process.env.ENQUIRY_WEBHOOK_SECRET?.trim();

  const hasSmtp = Boolean(smtpHost && smtpUser && smtpPass);
  const hasResend = Boolean(resendApiKey && enquiryToEmail && enquiryFromEmail);
  const hasWebhook = Boolean(webhookUrl);

  if (!hasSmtp && !hasResend && !hasWebhook) {
    return NextResponse.json(
      {
        ok: false,
        error:
          "Enquiry delivery is not yet configured on this server. Please email inquiry@disruptive.lk directly or configure SMTP/Resend in the server environment.",
      },
      { status: 503 }
    );
  }

  try {
    if (hasSmtp && smtpHost && smtpUser && smtpPass) {
      const transporter = nodemailer.createTransport({
        host: smtpHost,
        port: smtpPort,
        secure: smtpPort === 465,
        auth: {
          user: smtpUser,
          pass: smtpPass,
        },
        connectionTimeout: 10000,
        greetingTimeout: 10000,
        socketTimeout: 15000,
      });

      await transporter.sendMail({
        from: smtpUser,
        to: enquiryToEmail,
        replyTo: email,
        subject: `[Project Enquiry] ${need} — ${name}`,
        text: textBody,
      });
    } else if (hasResend && resendApiKey && enquiryToEmail && enquiryFromEmail) {
      const resendRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: enquiryFromEmail,
          to: [enquiryToEmail],
          reply_to: email,
          subject: `[Project Enquiry] ${need} — ${name}`,
          text: textBody,
        }),
      });

      if (!resendRes.ok) {
        return NextResponse.json(
          {
            ok: false,
            error:
              "We could not deliver your enquiry through the mail service right now. Please try again or email inquiry@disruptive.lk directly.",
          },
          { status: 502 }
        );
      }
    } else if (hasWebhook && webhookUrl) {
      const headers: Record<string, string> = {
        "Content-Type": "application/json",
      };
      if (webhookSecret) {
        headers.Authorization = `Bearer ${webhookSecret}`;
      }

      const webhookRes = await fetch(webhookUrl, {
        method: "POST",
        headers,
        body: JSON.stringify(enquiryRecord),
      });

      if (!webhookRes.ok) {
        return NextResponse.json(
          {
            ok: false,
            error:
              "We could not deliver your enquiry at the moment. Please try again or email inquiry@disruptive.lk directly.",
          },
          { status: 502 }
        );
      }
    }

    return NextResponse.json(
      {
        ok: true,
        message:
          "Thank you. Your project enquiry has been received and our team will review it shortly.",
      },
      { status: 200 }
    );
  } catch (err) {
    console.error(
      "[enquiry] Delivery failed:",
      err instanceof Error ? err.message : String(err)
    );
    return NextResponse.json(
      {
        ok: false,
        error:
          "A server communication error prevented delivery of your enquiry. Please try again or email inquiry@disruptive.lk directly.",
      },
      { status: 502 }
    );
  }
}
