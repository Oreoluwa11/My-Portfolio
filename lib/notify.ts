/**
 * Emails you when someone submits the contact form, using Resend (resend.com).
 *
 * Env vars (server-only):
 *   RESEND_API_KEY        required — from Resend dashboard → API Keys
 *   CONTACT_NOTIFY_EMAIL  where notifications go (defaults to rahmatanoba1@gmail.com)
 *   CONTACT_FROM_EMAIL    sender; defaults to Resend's test sender, which can only
 *                         deliver to the email you signed up to Resend with
 */

type ContactMessage = { name: string; email: string; message: string };

const escapeHtml = (s: string) =>
  s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

export async function sendContactNotification({ name, email, message }: ContactMessage) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.warn("RESEND_API_KEY not set — skipping contact email notification");
    return;
  }

  const to = process.env.CONTACT_NOTIFY_EMAIL || "rahmatanoba1@gmail.com";
  const from = process.env.CONTACT_FROM_EMAIL || "Portfolio Contact <onboarding@resend.dev>";

  const html = `
    <div style="font-family:Inter,Arial,sans-serif;max-width:560px;margin:0 auto;color:#1c1430">
      <div style="background:#7c3aed;color:#fff;padding:20px 24px;border-radius:12px 12px 0 0">
        <h2 style="margin:0;font-size:20px">New message from your portfolio</h2>
      </div>
      <div style="border:1px solid #e8e1f5;border-top:none;padding:24px;border-radius:0 0 12px 12px">
        <p style="margin:0 0 8px"><strong>Name:</strong> ${escapeHtml(name)}</p>
        <p style="margin:0 0 16px"><strong>Email:</strong>
          <a href="mailto:${escapeHtml(email)}" style="color:#7c3aed">${escapeHtml(email)}</a></p>
        <div style="background:#f8f5ff;border-radius:8px;padding:16px;white-space:pre-wrap">${escapeHtml(message)}</div>
        <p style="margin:16px 0 0;font-size:13px;color:#645c78">Hit reply to answer ${escapeHtml(name)} directly.</p>
      </div>
    </div>`;

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: email,
      subject: `New portfolio message from ${name.replace(/[\r\n]+/g, " ")}`,
      html,
      text: `New message from your portfolio\n\nName: ${name}\nEmail: ${email}\n\n${message}`,
    }),
  });

  if (!res.ok) {
    throw new Error(`Resend responded ${res.status}: ${await res.text()}`);
  }
}
