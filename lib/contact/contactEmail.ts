// lib/contact/contactEmail.ts
// Contenu de l'e-mail reçu quand un visiteur remplit le formulaire.
import type { ContactMessage } from "@/lib/contact/validateContact";

// Le HTML saisi par le visiteur s'affiche comme du texte, il n'est jamais interprété.
function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function buildContactEmail({ name, email, message }: ContactMessage) {
  return {
    subject: `Nouveau message de ${name} - Portfolio`,
    text: `Nom : ${name}\nEmail : ${email}\n\n${message}`,
    html: `
        <h2>Nouveau message depuis votre portfolio</h2>
        <p><strong>Nom :</strong> ${escapeHtml(name)}</p>
        <p><strong>Email :</strong> ${escapeHtml(email)}</p>
        <p><strong>Message :</strong></p>
        <p>${escapeHtml(message).replace(/\r?\n/g, "<br>")}</p>
      `,
  };
}
