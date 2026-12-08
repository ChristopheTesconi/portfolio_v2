import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page introuvable | Christophe Tesconi",
  robots: { index: false, follow: true },
};

// 404 globale (URL hors /fr et /en, ou page inexistante).
// Elle rend ses propres <html> et <body> car le layout racine n'en a pas.
export default function NotFound() {
  return (
    <html lang="fr">
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          background: "rgb(31, 32, 57)",
          color: "#fff",
          fontFamily: "Arial, Helvetica, sans-serif",
        }}
      >
        <main style={{ padding: "2rem" }}>
          <h1 style={{ fontSize: "2rem", marginBottom: "1rem" }}>404</h1>
          <p style={{ marginBottom: "2rem" }}>
            Cette page n&apos;existe pas. / This page does not exist.
          </p>
          <p>
            <Link href="/fr" style={{ textDecoration: "underline" }}>
              Accueil
            </Link>
            {" · "}
            <Link href="/en" style={{ textDecoration: "underline" }}>
              Home
            </Link>
          </p>
        </main>
      </body>
    </html>
  );
}
