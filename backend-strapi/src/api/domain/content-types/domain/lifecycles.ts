/**
 * Res-1 Domaine Juridique — Lifecycle hooks
 * adminTitle format : "[Domaine] - {name}"
 * Exemple : "[Domaine] - Droit du Travail"
 */

export default {
  async beforeCreate(event: any) {
    const { data } = event.params;
    try {
      const name = (data.name ?? '').trim();
      if (name) {
        event.params.data.adminTitle = `[Domaine] - ${name}`;
      }
    } catch (err) {
      console.error('[Lifecycle Res-1] Erreur beforeCreate adminTitle:', err);
    }
  },

  async beforeUpdate(event: any) {
    const { data, where } = event.params;
    try {
      // Récupérer l'entrée courante pour les champs non présents dans le payload
      const current = (await strapi.entityService.findOne(
        'api::domain.domain',
        where.id,
        { fields: ['name'] }
      )) as any;

      const name = (data.name ?? current?.name ?? '').trim();
      if (name) {
        event.params.data.adminTitle = `[Domaine] - ${name}`;
      }
    } catch (err) {
      console.error('[Lifecycle Res-1] Erreur beforeUpdate adminTitle:', err);
    }
  },
};
