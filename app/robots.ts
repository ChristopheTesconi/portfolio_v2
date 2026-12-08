import { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

// /_next/ n'est plus bloqué : Google doit pouvoir charger le CSS et le JS
// pour afficher la page comme un visiteur.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/"],
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
