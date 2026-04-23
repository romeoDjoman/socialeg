'use strict';

module.exports = {
  async createSession(ctx) {
    const user = ctx.state.user;

    if (!user) {
      return ctx.unauthorized('You must be logged in to subscribe');
    }

    try {
      const session = await strapi
        .service('api::subscription.subscription')
        .createCheckoutSession(user);
      
      ctx.send({ id: session.id, url: session.url });
    } catch (err) {
      ctx.badRequest(err.message);
    }
  },

  async webhook(ctx) {
    const sig = ctx.request.headers['stripe-signature'];
    let event;

    try {
      event = strapi.service('api::subscription.subscription').stripe.webhooks.constructEvent(
        ctx.request.body[Symbol.for('unparsedBody')],
        sig,
        process.env.STRIPE_WEBHOOK_SECRET
      );
    } catch (err) {
      return ctx.badRequest(`Webhook Error: ${err.message}`);
    }

    await strapi.service('api::subscription.subscription').handleWebhook(event);

    ctx.send({ received: true });
  },
};
