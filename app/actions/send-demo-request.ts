"use server"

import { headers } from "next/headers"
import { Resend } from "resend"

// ---------------------------------------------------------------------------
// Environment
// ---------------------------------------------------------------------------
// Set RESEND_API_KEY in your Vercel project settings.
// "From" domain: update FROM_ADDRESS below once you verify aksum.ai in
// the Resend dashboard (Domains → Add Domain). Until then, Resend's shared
// onboarding address works for testing but can only deliver to the account
// owner's verified email.
// ---------------------------------------------------------------------------

// Lazy-initialized so the constructor doesn't run at module load time
// (which would throw when RESEND_API_KEY is absent during dev/build).
function getResend() {
  const key = process.env.RESEND_API_KEY
  if (!key) throw new Error("RESEND_API_KEY environment variable is not set.")
  return new Resend(key)
}

const TO_ADDRESS   = "team@aksum.ai"
const FROM_ADDRESS = "Aksum <onboarding@resend.dev>"

// Every value the visitor types goes into an HTML email: escape it, so nobody
// can slip links, buttons or images into the message the team receives.
function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;")
}

// Per-field caps, so a script cannot send megabytes through the form.
const MAX_LENGTH: Record<string, number> = {
  firstName: 80, lastName: 80, email: 200, dialCode: 8, dialCountry: 60,
  phone: 30, company: 120, role: 120, problem: 2000, message: 4000,
}

// Best-effort limit per IP. Serverless instances do not share memory, so this
// only slows a single source down; the honeypot catches the dumb bots.
const WINDOW_MS = 10 * 60 * 1000
const MAX_PER_WINDOW = 5
const recent = new Map<string, number[]>()
function tooMany(ip: string) {
  const now = Date.now()
  const hits = (recent.get(ip) ?? []).filter((t) => now - t < WINDOW_MS)
  hits.push(now)
  recent.set(ip, hits)
  if (recent.size > 5000) recent.clear()
  return hits.length > MAX_PER_WINDOW
}

export type FormState = {
  status: "idle" | "success" | "error"
  message?: string
}

export async function sendDemoRequest(
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  // Bots fill the hidden field: pretend it worked and send nothing.
  if (String(formData.get("website") ?? "").trim()) return { status: "success" }

  const ip = ((await headers()).get("x-forwarded-for") ?? "").split(",")[0].trim() || "unknown"
  if (tooMany(ip)) {
    return { status: "error", message: "Too many requests. Please try again in a few minutes or email team@aksum.ai." }
  }

  for (const [field, max] of Object.entries(MAX_LENGTH)) {
    if (String(formData.get(field) ?? "").length > max) {
      return { status: "error", message: "One of the fields is too long." }
    }
  }

  const firstName   = (formData.get("firstName")   as string | null)?.trim() ?? ""
  const lastName    = (formData.get("lastName")    as string | null)?.trim() ?? ""
  const email       = (formData.get("email")       as string | null)?.trim() ?? ""
  const dialCode    = (formData.get("dialCode")    as string | null)?.trim() ?? ""
  const dialCountry = (formData.get("dialCountry") as string | null)?.trim() ?? ""
  const phone       = (formData.get("phone")       as string | null)?.trim() ?? ""
  const company     = (formData.get("company")     as string | null)?.trim() ?? ""
  const role        = (formData.get("role")        as string | null)?.trim() ?? ""
  const problem     = (formData.get("problem")     as string | null)?.trim() ?? ""
  const message     = (formData.get("message")     as string | null)?.trim() ?? ""

  // Compose full phone string only when a number was provided
  const fullPhone = phone ? `${dialCode} ${phone}` : ""

  // Basic server-side validation
  if (!firstName || !lastName || !email || !company || !role || !problem) {
    return { status: "error", message: "Please fill in all required fields." }
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { status: "error", message: "Please enter a valid work email." }
  }

  const e = escapeHtml
  const html = `
    <div style="font-family: system-ui, sans-serif; max-width: 600px; margin: 0 auto; color: #111;">
      <h2 style="margin-top: 0;">New Demo Request</h2>
      <table style="border-collapse: collapse; width: 100%;">
        <tr><td style="padding: 8px 0; color: #555; width: 160px;">Name</td>
            <td style="padding: 8px 0;"><strong>${e(firstName)} ${e(lastName)}</strong></td></tr>
        <tr><td style="padding: 8px 0; color: #555;">Email</td>
            <td style="padding: 8px 0;"><a href="mailto:${e(email)}">${e(email)}</a></td></tr>
        ${fullPhone ? `<tr><td style="padding: 8px 0; color: #555;">Phone</td>
            <td style="padding: 8px 0;">${e(fullPhone)}${dialCountry ? ` <span style="color:#888">(${e(dialCountry)})</span>` : ""}</td></tr>` : ""}
        <tr><td style="padding: 8px 0; color: #555;">Company</td>
            <td style="padding: 8px 0;">${e(company)}</td></tr>
        <tr><td style="padding: 8px 0; color: #555;">Role</td>
            <td style="padding: 8px 0;">${e(role)}</td></tr>
      </table>
      <hr style="border: none; border-top: 1px solid #eee; margin: 16px 0;" />
      <p style="color: #555; margin-bottom: 6px;"><strong>What they're looking to solve</strong></p>
      <p style="white-space: pre-wrap; margin: 0;">${e(problem)}</p>
      ${message ? `
      <hr style="border: none; border-top: 1px solid #eee; margin: 16px 0;" />
      <p style="color: #555; margin-bottom: 6px;"><strong>Additional message</strong></p>
      <p style="white-space: pre-wrap; margin: 0;">${e(message)}</p>
      ` : ""}
    </div>
  `

  try {
    await getResend().emails.send({
      from:     FROM_ADDRESS,
      to:       TO_ADDRESS,
      replyTo:  email,
      subject:  `Demo request: ${firstName} ${lastName} · ${company}`.replace(/[\r\n]+/g, " ").slice(0, 200),
      html,
    })
    return { status: "success" }
  } catch (err) {
    console.error("sendDemoRequest error:", err)
    return {
      status: "error",
      message: "Something went wrong. Please email us directly at team@aksum.ai.",
    }
  }
}
