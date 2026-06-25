/**
 * Res-2 Type de Contenu — Lifecycle hooks
 * adminTitle format : "[Type] - {name}"
 * Exemple : "[Type] - Analyse Juridique"
 */

export default {
  async beforeCreate(event: any) {
    const { data } = event.params;
    try {
      const name = (data.name ?? '').trim();
      if (name) {
        event.params.data.adminTitle = `[Type] - ${name}`;
      }
    } catch (err) {
      console.error('[Lifecycle Res-2] Erreur beforeCreate adminTitle:', err);
    }
  },

  async beforeUpdate(event: any) {
    const { data, where } = event.params;
    try {
      const current = (await strapi.entityService.findOne(
        'api::category.category',
        where.id,
        { fields: ['name'] }
      )) as any;

      const name = (data.name ?? current?.name ?? '').trim();
      if (name) {
        event.params.data.adminTitle = `[Type] - ${name}`;
      }
    } catch (err) {
      console.error('[Lifecycle Res-2] Erreur beforeUpdate adminTitle:', err);
    }
  },
};
