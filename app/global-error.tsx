"use client";

import NextErrorComponent from 'next/error';

// Le suivi d'erreurs Sentry a été retiré pour l'hébergement statique.
export default function GlobalError() {
  return (
    <html lang="fr">
      <body>
        <NextErrorComponent statusCode={0} />
      </body>
    </html>
  );
}
