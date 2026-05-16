/**
 * Res-5 Contenu (Articles) — Lifecycle hooks
 * adminTitle format : "[{legal_document.title}] - {document_node.title} - {number}"
 * Exemple : "[Code du Travail (2015)] - LIVRE I : ORGANISATION... - Article 14.1"
 *
 * IMPORTANT : dans Strapi v4/v5, les IDs relationnels peuvent arriver sous la forme :
 *   - un entier  : 5
 *   - un objet   : { id: 5 }
 *   - un objet   : { connect: [{ id: 5 }], disconnect: [] }
 * On doit gérer les 3 cas avant d'appeler entityService.findOne.
 */

/**
 * Extrait un ID numérique depuis n'importe quel format relationnel Strapi.
 * Retourne null si la valeur est absente ou non-résolvable.
 */
function extractId(value: any): number | null {
  if (!value) return null;
  if (typeof value === 'number') return value;
  if (typeof value === 'object') {
    // Format { connect: [{ id: 5 }], disconnect: [] }
    if (Array.isArray(value.connect) && value.connect.length > 0) {
      return value.connect[0]?.id ?? null;
    }
    // Format { id: 5 }
    if (value.id) return Number(value.id);
  }
  return null;
}

export default {
  async beforeCreate(event: any) {
    const { data } = event.params;
    let docTitle = 'Document Inconnu';
    let nodeTitle = 'Nœud Inconnu';

    try {
      // 1. Résoudre le titre du document juridique
      const docId = extractId(data.legal_document);
      if (docId) {
        const doc = (await strapi.entityService.findOne(
          'api::legal-document.legal-document',
          docId,
          { fields: ['title'] }
        )) as any;
        if (doc?.title) docTitle = doc.title;
      }

      // 2. Résoudre le titre du nœud de sommaire
      const nodeId = extractId(data.document_node);
      if (nodeId) {
        const node = (await strapi.entityService.findOne(
          'api::document-node.document-node',
          nodeId,
          { fields: ['title'] }
        )) as any;
        if (node?.title) nodeTitle = node.title;
      }

      // 3. Construire le adminTitle final
      const articleNumber = (data.number ?? '').trim() || 'Sans Numéro';
      event.params.data.adminTitle = `[${docTitle}] - ${nodeTitle} - ${articleNumber}`;
    } catch (err) {
      console.error('[Lifecycle Res-5] Erreur beforeCreate adminTitle:', err);
    }
  },

  async beforeUpdate(event: any) {
    const { data, where } = event.params;
    let docTitle = 'Document Inconnu';
    let nodeTitle = 'Nœud Inconnu';

    try {
      // Récupérer l'état courant pour fusionner avec le payload partiel
      // (Strapi n'envoie que les champs modifiés dans le payload)
      const current = (await strapi.entityService.findOne(
        'api::legal-article.legal-article',
        where.id,
        {
          fields: ['number'],
          populate: ['legal_document', 'document_node'],
        }
      )) as any;

      const articleNumber = (data.number ?? current?.number ?? '').trim() || 'Sans Numéro';

      // --- Résolution legal_document ---
      let docId: number | null = extractId(data.legal_document);
      // Si pas dans le payload, utiliser la relation existante
      if (docId === null && current?.legal_document) {
        docId = current.legal_document.id ?? null;
      }
      if (docId) {
        const doc = (await strapi.entityService.findOne(
          'api::legal-document.legal-document',
          docId,
          { fields: ['title'] }
        )) as any;
        if (doc?.title) docTitle = doc.title;
      }

      // --- Résolution document_node ---
      let nodeId: number | null = extractId(data.document_node);
      if (nodeId === null && current?.document_node) {
        nodeId = current.document_node.id ?? null;
      }
      if (nodeId) {
        const node = (await strapi.entityService.findOne(
          'api::document-node.document-node',
          nodeId,
          { fields: ['title'] }
        )) as any;
        if (node?.title) nodeTitle = node.title;
      }

      event.params.data.adminTitle = `[${docTitle}] - ${nodeTitle} - ${articleNumber}`;
    } catch (err) {
      console.error('[Lifecycle Res-5] Erreur beforeUpdate adminTitle:', err);
    }
  },
};
