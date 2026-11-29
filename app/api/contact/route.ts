import { NextResponse } from "next/server";
import { getSupabase } from "@/lib/supabase";
import { sendContactNotification } from "@/lib/notify";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  // Honeypot: real visitors never fill this hidden field. Pretend success for bots.
  if (typeof body._honey === "string" && body._honey.length > 0) {
    return NextResponse.json({ ok: true });
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  if (!name || !email || !message) {
    return NextResponse.json({ error: "Please fill in all fields" }, { status: 400 });
  }
  if (name.length > 100 || email.length > 254 || message.length > 5000) {
    return NextResponse.json({ error: "One of the fields is too long" }, { status: 400 });
  }
  if (!EMAIL_RE.test(email)) {
    return NextResponse.json({ error: "Please enter a valid email address" }, { status: 400 });
  }

  try {
    const { error } = await getSupabase()
      .from("contact_messages")
      .insert({ name, email, message });

    if (error) {
      console.error("Supabase insert failed:", error.message);
      return NextResponse.json({ error: "Could not save your message" }, { status: 500 });
    }
  } catch (err) {
    console.error("Contact route error:", err);
    return NextResponse.json({ error: "Could not save your message" }, { status: 500 });
  }

  // The message is already saved, so an email failure shouldn't fail the request.
  // Awaited so serverless hosts (Netlify) don't cut it off after responding.
  try {
    await sendContactNotification({ name, email, message });
  } catch (err) {
    console.error("Contact email notification failed:", err);
  }

  return NextResponse.json({ ok: true });
}
