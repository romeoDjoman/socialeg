import { factories } from '@strapi/strapi'

export default factories.createCoreController('api::analysis.analysis', ({ strapi }) => ({
  async findOne(ctx) {
    const response = await super.findOne(ctx);
    if (!response || !response.data || !response.data.attributes) return response;

    const user = ctx.state.user;
    const isSubscribed = user && user.subscriptionStatus === 'active';
    const attributes = response.data.attributes;

    if (attributes.isPremium && !isSubscribed) {
      attributes.content = "Ce contenu est réservé aux abonnés. Veuillez vous abonner pour lire la suite.";
    }

    return response;
  },

  async find(ctx) {
    const response = await super.find(ctx);
    if (!response || !response.data || !Array.isArray(response.data)) return response;

    const user = ctx.state.user;
    const isSubscribed = user && user.subscriptionStatus === 'active';

    response.data = response.data.map(item => {
      if (item && item.attributes && item.attributes.isPremium && !isSubscribed) {
        return {
          ...item,
          attributes: {
            ...item.attributes,
            content: null
          }
        };
      }
      return item;
    });

    return response;
  }
}));

