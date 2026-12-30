// app/api/contact/route.ts
import nodemailer from "nodemailer";
import { NextResponse } from "next/server";
import { buildContactEmail } from "@/lib/contact/contactEmail";
import { getClientIp, getRetryAfter } from "@/lib/contact/rateLimit";
import {
  isHoneypotFilled,
  parseContactMessage,
} from "@/lib/contact/validateContact";

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT),
  secure: true,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

export async function POST(request: Request) {
  const retryAfter = getRetryAfter(getClientIp(request));
  if (retryAfter > 0) {
    return NextResponse.json(
      { error: "Trop de messages envoyés, réessayez plus tard" },
      { status: 429, headers: { "Retry-After": String(retryAfter) } },
    );
  }

  // Un corps qui n'est pas du JSON est traité comme une demande invalide.
  const body: unknown = await request.json().catch(() => null);
  const contact = isHoneypotFilled(body) ? null : parseContactMessage(body);
  if (!contact) {
    return NextResponse.json({ error: "Demande invalide" }, { status: 400 });
  }

  try {
    await transporter.sendMail({
      from: "Christophe Tesconi <contact@christophetesconidev.com>",
      to: "contact@christophetesconidev.com",
      replyTo: contact.email,
      ...buildContactEmail(contact),
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("SMTP error:", error);
    return NextResponse.json(
      { error: "Erreur lors de l'envoi du message" },
      { status: 500 },
    );
  }
}
