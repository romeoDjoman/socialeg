/**
 * Res-3 Texte de Référence — Lifecycle hooks
 * adminTitle format : "[{domain.name}] - {title}"
 * Exemple : "[Droit du Travail] - Code du Travail (2015)"
 *
 * IMPORTANT : dans Strapi v4/v5, event.params.data.domain peut être :
 *   - un entier  : 5
 *   - un objet   : { id: 5 }
 *   - un objet   : { connect: [{ id: 5 }], disconnect: [] }
 * On doit gérer les 3 cas.
 */

/** Extrait un ID numérique depuis n'importe quel format relationnel Strapi */
function extractId(value: any): number | null {
  if (!value) return null;
  if (typeof value === 'number') return value;
  if (typeof value === 'object') {
    // Format { connect: [{ id: 5 }] }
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
    let domainName = 'Domaine Inconnu';

    try {
      const domainId = extractId(data.domain);

      if (domainId) {
        const domain = (await strapi.entityService.findOne(
          'api::domain.domain',
          domainId,
          { fields: ['name'] }
        )) as any;
        if (domain?.name) domainName = domain.name;
      }

      const title = (data.title ?? '').trim() || 'Sans Titre';
      event.params.data.adminTitle = `[${domainName}] - ${title}`;
    } catch (err) {
      console.error('[Lifecycle Res-3] Erreur beforeCreate adminTitle:', err);
    }
  },

  async beforeUpdate(event: any) {
    const { data, where } = event.params;
    let domainName = 'Domaine Inconnu';

    try {
      // Récupérer l'état actuel pour fusionner avec le payload partiel
      const current = (await strapi.entityService.findOne(
        'api::legal-document.legal-document',
        where.id,
        { fields: ['title'], populate: ['domain'] }
      )) as any;

      const title = (data.title ?? current?.title ?? '').trim() || 'Sans Titre';

      // Résoudre l'ID du domaine (nouveau ou existant)
      let domainId: number | null = extractId(data.domain);
      if (domainId === null && current?.domain) {
        domainId = current.domain.id ?? null;
      }

      if (domainId) {
        const domain = (await strapi.entityService.findOne(
          'api::domain.domain',
          domainId,
          { fields: ['name'] }
        )) as any;
        if (domain?.name) domainName = domain.name;
      }

      event.params.data.adminTitle = `[${domainName}] - ${title}`;
    } catch (err) {
      console.error('[Lifecycle Res-3] Erreur beforeUpdate adminTitle:', err);
    }
  },
};
