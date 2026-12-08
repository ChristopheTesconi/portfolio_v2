import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Chaque langue a son propre slug pour les mentions légales :
  // les combinaisons croisées redirigent (301/308) vers la bonne URL
  // au lieu de servir un doublon.
  async redirects() {
    return [
      {
        source: "/fr/legal-notice",
        destination: "/fr/mentions-legales",
        permanent: true,
      },
      {
        source: "/en/mentions-legales",
        destination: "/en/legal-notice",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
