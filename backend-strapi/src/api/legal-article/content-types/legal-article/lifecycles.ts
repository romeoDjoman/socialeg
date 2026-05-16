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
 * Extrait un identifiant (id ou documentId) depuis n'importe quel format relationnel Strapi.
 */
function extractIdentifier(value: any): { id?: number; documentId?: string } | null {
  if (!value) return null;
  if (typeof value === 'number') return { id: value };
  if (typeof value === 'string') return { documentId: value };
  if (typeof value === 'object') {
    if (value.documentId) return { documentId: value.documentId };
    if (value.id) return { id: Number(value.id) };
    if (Array.isArray(value.connect) && value.connect.length > 0) {
      const first = value.connect[0];
      if (typeof first === 'string') return { documentId: first };
      if (first.documentId) return { documentId: first.documentId };
      if (first.id) return { id: Number(first.id) };
    }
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
      const docId = extractIdentifier(data.legal_document);
      if (docId) {
        const doc = (await (strapi as any).documents('api::legal-document.legal-document').findOne({
          documentId: docId.documentId,
          id: docId.id,
          fields: ['title']
        })) as any;
        if (doc?.title) docTitle = doc.title;
      }

      // 2. Résoudre le titre du nœud de sommaire
      const nodeId = extractIdentifier(data.document_node);
      if (nodeId) {
        const node = (await (strapi as any).documents('api::document-node.document-node').findOne({
          documentId: nodeId.documentId,
          id: nodeId.id,
          fields: ['title']
        })) as any;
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
      const current = (await (strapi as any).documents('api::legal-article.legal-article').findOne({
        documentId: where.documentId,
        id: where.id,
        fields: ['number'],
        populate: ['legal_document', 'document_node'],
      })) as any;

      const articleNumber = (data.number ?? current?.number ?? '').trim() || 'Sans Numéro';

      // --- Résolution legal_document ---
      let docIdent = extractIdentifier(data.legal_document);
      if (!docIdent && current?.legal_document) {
        docIdent = { documentId: current.legal_document.documentId, id: current.legal_document.id };
      }
      if (docIdent) {
        const doc = (await (strapi as any).documents('api::legal-document.legal-document').findOne({
          documentId: docIdent.documentId,
          id: docIdent.id,
          fields: ['title']
        })) as any;
        if (doc?.title) docTitle = doc.title;
      }

      // --- Résolution document_node ---
      let nodeIdent = extractIdentifier(data.document_node);
      if (!nodeIdent && current?.document_node) {
        nodeIdent = { documentId: current.document_node.documentId, id: current.document_node.id };
      }
      if (nodeIdent) {
        const node = (await (strapi as any).documents('api::document-node.document-node').findOne({
          documentId: nodeIdent.documentId,
          id: nodeIdent.id,
          fields: ['title']
        })) as any;
        if (node?.title) nodeTitle = node.title;
      }

      event.params.data.adminTitle = `[${docTitle}] - ${nodeTitle} - ${articleNumber}`;
    } catch (err) {
      console.error('[Lifecycle Res-5] Erreur beforeUpdate adminTitle:', err);
    }
  },
};
