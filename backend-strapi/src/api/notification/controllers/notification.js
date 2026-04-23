'use strict';

const { createCoreController } = require('@strapi/strapi').factories;

module.exports = createCoreController('api::notification.notification', ({ strapi }) => ({
  // Override find to only return notifications for the current user
  async find(ctx) {
    const user = ctx.state.user;
    if (!user) {
      return ctx.unauthorized();
    }

    ctx.query = {
      ...ctx.query,
      filters: {
        ...ctx.query.filters,
        user: user.id
      }
    };

    const { data, meta } = await super.find(ctx);
    return { data, meta };
  }
}));
