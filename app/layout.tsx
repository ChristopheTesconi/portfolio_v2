import "./globals.css";

// Layout racine volontairement minimal : les balises <html> et <body> sont
// rendues par app/[locale]/layout.tsx pour que l'attribut lang suive la langue
// de la page (fr ou en). Les 404 hors langue passent par app/not-found.tsx.
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
