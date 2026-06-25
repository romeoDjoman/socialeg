import type { Core } from '@strapi/strapi';

// ─────────────────────────────────────────────────────────────────────────────
// Logique de génération d'URL de prévisualisation
// ─────────────────────────────────────────────────────────────────────────────
/**
 * Génère le chemin de prévisualisation selon le type de contenu.
 *
 * Le preview est servi par une route custom Strapi (auto-hébergée)
 * définie dans src/api/preview-renderer/routes/preview-renderer.ts.
 * Pas besoin de frontend externe (Flutter n'est pas un navigateur web).
 *
 * @param uid - Identifiant du content-type (ex: "api::legal-document.legal-document")
 * @param documentId - L'ID ou documentId Strapi de l'entrée
 * @param strapiUrl - URL de base de Strapi (ex: "http://localhost:1337")
 * @returns Chemin de prévisualisation ou null si pas de preview pour ce type
 */
function getPreviewPath(
  uid: string,
  documentId: string | number,
  strapiUrl: string
): string | null {
  switch (uid) {
    case 'api::legal-document.legal-document':
      return `${strapiUrl}/preview/legal-document/${documentId}`;

    case 'api::domain.domain':
      return `${strapiUrl}/preview/domain/${documentId}`;

    case 'api::document-node.document-node':
      return `${strapiUrl}/preview/document-node/${documentId}`;

    case 'api::legal-article.legal-article':
      return `${strapiUrl}/preview/legal-article/${documentId}`;

    // Pas de preview pertinent pour ces types
    case 'api::category.category':
    case 'api::legal-importer.legal-importer':
    default:
      return null;
  }
}

// ─────────────────────────────────────────────────────────────────────────────
// Configuration Admin
// ─────────────────────────────────────────────────────────────────────────────
const config = ({ env }: Core.Config.Shared.ConfigParams): Core.Config.Admin => ({
  auth: {
    secret: env('ADMIN_JWT_SECRET'),
  },
  apiToken: {
    salt: env('API_TOKEN_SALT'),
  },
  transfer: {
    token: {
      salt: env('TRANSFER_TOKEN_SALT'),
    },
  },
  secrets: {
    encryptionKey: env('ENCRYPTION_KEY'),
  },
  flags: {
    nps: env.bool('FLAG_NPS', true),
    promoteEE: env.bool('FLAG_PROMOTE_EE', true),
  },

  // ─── Fonctionnalité Preview ──────────────────────────────────────────────
  // Active le bouton "Open preview" dans le Content Manager pour les
  // collections juridiques. La page de preview est auto-hébergée dans Strapi.
  preview: {
    enabled: true,
    config: {
      // Strapi lui-même est l'origine du preview (page HTML interne)
      allowedOrigins: [env('STRAPI_PREVIEW_ALLOWED_ORIGINS', 'http://localhost:1337')],

      async handler(uid: string, { documentId }: { documentId: string; locale?: string; status?: string }) {
        // URL de base de Strapi (port 1337 par défaut en développement)
        const strapiUrl = env('STRAPI_URL', 'http://localhost:1337');

        // Génère l'URL de la page HTML de prévisualisation
        const previewUrl = getPreviewPath(uid, documentId, strapiUrl);

        // null = pas de bouton preview pour ce type de contenu
        return previewUrl;
      },
    },
  },
});

export default config;
