import { buildBrief, type BriefData } from "@/lib/brief";
import { site } from "@/lib/site";

const limits = { name: 100, email: 200, business: 150, deadline: 100, type: 80, details: 5000 } as const;
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function clean(value: unknown, max: number) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (char) => `&#${char.charCodeAt(0)};`);
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  // Honeypot field: real visitors never fill it, bots usually do.
  if (clean(body.website, 200)) return Response.json({ ok: true });

  const data: BriefData = {
    name: clean(body.name, limits.name),
    email: clean(body.email, limits.email),
    business: clean(body.business, limits.business),
    deadline: clean(body.deadline, limits.deadline),
    type: clean(body.type, limits.type) || "Not sure yet",
    details: clean(body.details, limits.details),
    consent: clean(body.consent, 10) === "Yes" ? "Yes" : undefined,
  };

  const isFounding = data.type.startsWith("Founding client");
  if (isFounding && !data.consent) {
    return Response.json({ error: "Please accept the founding-client terms to apply for a free build." }, { status: 400 });
  }

  if (!data.name || !emailPattern.test(data.email) || data.details.length < 20) {
    return Response.json({ error: "Please add your name, a valid email and at least 20 characters about the project." }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("[contact] RESEND_API_KEY is not set");
    return Response.json({ error: "Email is not configured yet." }, { status: 503 });
  }

  const text = buildBrief(data);
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM_EMAIL || "Portfolio <onboarding@resend.dev>",
      to: [process.env.CONTACT_TO_EMAIL || site.email],
      reply_to: data.email,
      subject: `${isFounding ? "[Free build] " : ""}New project brief from ${data.name}`,
      text,
      html: `<h2>New project brief</h2><pre style="font:14px/1.6 system-ui,sans-serif;white-space:pre-wrap">${escapeHtml(text)}</pre>`,
    }),
  });

  if (!response.ok) {
    console.error("[contact] Resend error", response.status, await response.text());
    return Response.json({ error: "Could not send right now." }, { status: 502 });
  }

  return Response.json({ ok: true });
}
