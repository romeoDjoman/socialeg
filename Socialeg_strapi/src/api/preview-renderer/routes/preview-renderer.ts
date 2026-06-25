/**
 * preview-renderer — Route custom Strapi
 * ─────────────────────────────────────────────────────────────────────────────
 * Sert une page HTML de prévisualisation d'un document juridique.
 * Accessible via : GET /preview/legal-document/:documentId
 *
 * Cette route est utilisée par la fonctionnalité Preview de l'Admin Strapi.
 * Elle est auto-hébergée dans Strapi et ne nécessite pas de frontend séparé.
 */

export default {
  routes: [
    {
      method: 'GET',
      path: '/preview/legal-document/:documentId',
      handler: 'preview-renderer.renderLegalDocument',
      config: {
        auth: false, // Accessible sans authentification (nécessaire pour l'iframe Admin)
        policies: [],
        middlewares: [],
      },
    },
    {
      method: 'GET',
      path: '/preview/domain/:documentId',
      handler: 'preview-renderer.renderDomain',
      config: { auth: false, policies: [], middlewares: [] },
    },
    {
      method: 'GET',
      path: '/preview/document-node/:documentId',
      handler: 'preview-renderer.renderDocumentNode',
      config: { auth: false, policies: [], middlewares: [] },
    },
    {
      method: 'GET',
      path: '/preview/legal-article/:documentId',
      handler: 'preview-renderer.renderLegalArticle',
      config: { auth: false, policies: [], middlewares: [] },
    },
  ],
};
