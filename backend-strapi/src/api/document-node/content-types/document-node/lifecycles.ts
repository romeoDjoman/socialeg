/**
 * Res-4 Sommaire (Structure) — Lifecycle hooks
 * adminTitle format : "[{legal_document.title}] - {levelType} - {title}"
 * Exemple : "[Code du Travail (2015)] - LIVRE - LIVRE I : DES DISPOSITIONS..."
 *
 * IMPORTANT : dans Strapi v4/v5, les IDs relationnels peuvent arriver sous la forme :
 *   - un entier  : 5
 *   - un objet   : { id: 5 }
 *   - un objet   : { connect: [{ id: 5 }], disconnect: [] }
 */

function extractId(value: any): number | null {
  if (!value) return null;
  if (typeof value === 'number') return value;
  if (typeof value === 'object') {
    if (Array.isArray(value.connect) && value.connect.length > 0) {
      return value.connect[0]?.id ?? null;
    }
    if (value.id) return Number(value.id);
  }
  return null;
}

export default {
  async beforeCreate(event: any) {
    const { data } = event.params;
    let docTitle = 'Document Inconnu';

    try {
      const legalDocumentId = extractId(data.legal_document);

      if (legalDocumentId) {
        const doc = (await strapi.entityService.findOne(
          'api::legal-document.legal-document',
          legalDocumentId,
          { fields: ['title'] }
        )) as any;
        if (doc?.title) docTitle = doc.title;
      }

      const levelType = (data.levelType ?? '?').trim();
      const nodeTitle = (data.title ?? '').trim() || 'Sans Titre';

      event.params.data.adminTitle = `[${docTitle}] - ${levelType} - ${nodeTitle}`;
    } catch (err) {
      console.error('[Lifecycle Res-4] Erreur beforeCreate adminTitle:', err);
    }
  },

  async beforeUpdate(event: any) {
    const { data, where } = event.params;
    let docTitle = 'Document Inconnu';

    try {
      // Récupérer l'état courant pour fusionner avec le payload partiel
      const current = (await strapi.entityService.findOne(
        'api::document-node.document-node',
        where.id,
        { fields: ['title', 'levelType'], populate: ['legal_document'] }
      )) as any;

      const nodeTitle = (data.title ?? current?.title ?? '').trim() || 'Sans Titre';
      const levelType = (data.levelType ?? current?.levelType ?? '?').trim();

      let legalDocumentId: number | null = extractId(data.legal_document);
      if (legalDocumentId === null && current?.legal_document) {
        legalDocumentId = current.legal_document.id ?? null;
      }

      if (legalDocumentId) {
        const doc = (await strapi.entityService.findOne(
          'api::legal-document.legal-document',
          legalDocumentId,
          { fields: ['title'] }
        )) as any;
        if (doc?.title) docTitle = doc.title;
      }

      event.params.data.adminTitle = `[${docTitle}] - ${levelType} - ${nodeTitle}`;
    } catch (err) {
      console.error('[Lifecycle Res-4] Erreur beforeUpdate adminTitle:', err);
    }
  },
};
