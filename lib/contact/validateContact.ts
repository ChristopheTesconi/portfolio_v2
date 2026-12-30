// lib/contact/validateContact.ts
// Contrôle des données reçues par /api/contact : le navigateur peut être contourné,
// donc rien de ce qui arrive ici n'est supposé valide.

export const CONTACT_LIMITS = {
  name: 100,
  email: 254,
  message: 5000,
} as const;

export interface ContactMessage {
  name: string;
  email: string;
  message: string;
}

// Une seule adresse : espaces, virgules et chevrons refusés, pour qu'on ne puisse
// pas glisser plusieurs destinataires dans "Répondre à".
const EMAIL_PATTERN = /^[^\s@,;:<>()"]+@[^\s@,;:<>()"]+\.[^\s@,;:<>()"]+$/;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function readText(value: unknown, maxLength: number): string | null {
  if (typeof value !== "string") return null;
  const text = value.trim();
  return text !== "" && text.length <= maxLength ? text : null;
}

// Champ piège : invisible à l'écran, seul un robot le remplit.
export function isHoneypotFilled(body: unknown): boolean {
  return isRecord(body) && body.website !== undefined && body.website !== "";
}

// Renvoie le message nettoyé, ou null si une donnée est absente ou invalide.
export function parseContactMessage(body: unknown): ContactMessage | null {
  if (!isRecord(body)) return null;

  const name = readText(body.name, CONTACT_LIMITS.name);
  const email = readText(body.email, CONTACT_LIMITS.email);
  const message = readText(body.message, CONTACT_LIMITS.message);

  if (!name || !email || !message || !EMAIL_PATTERN.test(email)) return null;

  // Le nom part dans l'objet de l'e-mail : il doit tenir sur une ligne.
  return { name: name.replace(/\s+/g, " "), email, message };
}
