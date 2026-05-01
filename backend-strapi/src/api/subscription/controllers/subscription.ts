import { Context } from 'koa';

export default {
  async createSubscription(ctx: Context) {
    const user = ctx.state.user;
    const { planId } = ctx.request.body as { planId?: string };

    if (!user) {
      return ctx.unauthorized('You must be logged in to subscribe');
    }

    try {
      const result = await strapi
        .service('api::subscription.subscription')
        .createSubscription(user, planId);
      
      ctx.send(result);
    } catch (err: any) {
      ctx.badRequest(err.message);
    }
  },

  async webhook(ctx: Context) {
    const sig = ctx.request.headers['stripe-signature'];
    let event;

    try {
      const subscriptionService = strapi.service('api::subscription.subscription');
      // @ts-ignore
      const stripe = subscriptionService.stripe;
      // @ts-ignore
      const rawBody = ctx.request.body[Symbol.for('unparsedBody')] || ctx.request.body;
      
      event = stripe.webhooks.constructEvent(
        rawBody,
        sig,
        process.env.STRIPE_WEBHOOK_SECRET
      );
    } catch (err: any) {
      return ctx.badRequest(`Webhook Error: ${err.message}`);
    }

    try {
        const subscriptionService = strapi.service('api::subscription.subscription');
        // @ts-ignore
        await subscriptionService.handleWebhook(event);
        ctx.send({ received: true });
    } catch (err: any) {
        return ctx.internalServerError(`Webhook Processing Error: ${err.message}`);
    }
  },
};
