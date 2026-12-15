/** @type {import('next').NextConfig} */

// Export 100 % statique : `npm run build` génère le dossier `out/`,
// à envoyer tel quel sur l'hébergement OVH (voir deploy/README-OVH-STATIQUE.md).
//
// Les en-têtes de sécurité (CSP, X-Frame-Options, etc.) ne sont plus gérés par Next.js
// (impossible en export statique) : ils sont définis dans public/.htaccess.
// L'ancienne configuration (VPS + Sentry) reste consultable dans l'historique Git.
const nextConfig = {
  reactStrictMode: true,
  output: 'export',
  trailingSlash: true, // /tarifs -> /tarifs/index.html (fonctionne sans règle de réécriture Apache)
  images: { unoptimized: true }, // l'optimisation d'images nécessite un serveur Node
};

module.exports = nextConfig;
