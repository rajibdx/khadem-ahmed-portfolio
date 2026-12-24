import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import { z } from "zod";

const schema = z.object({
  name: z.string().trim().min(1),
  email: z.string().email(),
  message: z.string().trim().min(10),
});

export async function POST(request: NextRequest) {
  const form = await request.formData();
  const parsed = schema.safeParse({ name: form.get("name"), email: form.get("email"), message: form.get("message") });
  if (!parsed.success) return NextResponse.json({ error: "Please provide valid contact details." }, { status: 400 });

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return NextResponse.json({ error: "Email delivery is not configured yet." }, { status: 503 });

  const resend = new Resend(apiKey);
  await resend.emails.send({
    from: "Portfolio <onboarding@resend.dev>",
    to: process.env.CONTACT_EMAIL || "khadem.ahmed@gmail.com",
    subject: `New portfolio message from ${parsed.data.name}`,
    text: `${parsed.data.message}\n\nFrom: ${parsed.data.name} <${parsed.data.email}>`,
  });
  return NextResponse.redirect(new URL("/contact?sent=true", request.url));
}
