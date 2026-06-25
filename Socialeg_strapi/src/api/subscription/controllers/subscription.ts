import { Context } from 'koa';
import Stripe from 'stripe';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, { apiVersion: '2023-10-16' as any });

export default {
  async createSubscription(ctx: Context) {
    const user = ctx.state.user;
    const { planType } = ctx.request.body as { planType?: string };

    if (!user) return ctx.unauthorized('You must be logged in to subscribe');
    if (!planType) return ctx.badRequest('Missing planType');

    try {
      const result = await strapi
        .service('api::subscription.subscription')
        .createSubscription(user, planType);
      ctx.send({ ...result, publishableKey: process.env.STRIPE_PUBLISHABLE_KEY });
    } catch (err: any) {
      ctx.badRequest(err.message);
    }
  },

  /**
   * POST /api/subscriptions/verify-payment
   * Body: { paymentIntentId: string }
   * 
   * Called by Flutter immediately after PaymentSheet succeeds.
   * Queries Stripe directly, updates DB synchronously, returns updated user.
   */
  async verifyPayment(ctx: Context) {
    const user = ctx.state.user;
    if (!user) return ctx.unauthorized('Authentication required');

    const { paymentIntentId } = ctx.request.body as { paymentIntentId?: string };
    if (!paymentIntentId) return ctx.badRequest('Missing paymentIntentId');

    try {
      console.log(`🔍 Verifying payment ${paymentIntentId} for user ${user.id}`);

      // 1. Query Stripe directly — no webhook race condition possible
      const paymentIntent = await stripe.paymentIntents.retrieve(paymentIntentId, {
        expand: ['invoice.subscription'],
      });

      console.log(`💳 PaymentIntent status: ${paymentIntent.status}`);

      if (paymentIntent.status !== 'succeeded') {
        return ctx.badRequest(`Payment not succeeded. Current status: ${paymentIntent.status}`);
      }

      // 2. Extract subscription info from the payment intent
      const invoice = paymentIntent.invoice as Stripe.Invoice | null;
      const subscription = invoice?.subscription as Stripe.Subscription | null;
      const customerId = paymentIntent.customer as string | null;

      // 3. Compute expiry date
      let expiresAt: Date | null = null;
      if (subscription?.current_period_end) {
        expiresAt = new Date(subscription.current_period_end * 1000);
      } else {
        // Fallback: 30 days from now for one-time payments
        expiresAt = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);
      }

      // 4. Update the user in Strapi DB immediately
      const updatedUser = await strapi.db.query('plugin::users-permissions.user').update({
        where: { id: user.id },
        data: {
          subscriptionStatus: 'active',
          subscriptionId: subscription?.id ?? paymentIntentId,
          subscriptionExpiresAt: expiresAt,
          stripeCustomerId: customerId ?? undefined,
        },
        populate: ['role'],
      });

      console.log(`✅ User ${user.id} activated. subscriptionStatus=active, expires=${expiresAt}`);

      // 5. Return sanitized user profile to Flutter
      const { password, resetPasswordToken, confirmationToken, ...safeUser } = updatedUser as any;
      ctx.send({ user: safeUser, activated: true });
    } catch (err: any) {
      console.error(`❌ verifyPayment error: ${err.message}`);
      ctx.internalServerError(`Payment verification failed: ${err.message}`);
    }
  },

  async webhook(ctx: Context) {
    const sig = ctx.request.headers['stripe-signature'];
    let event;

    try {
      const subscriptionService = strapi.service('api::subscription.subscription');
      // @ts-ignore
      const stripeInstance = subscriptionService.stripe;
      // @ts-ignore
      const rawBody = ctx.request.body[Symbol.for('unparsedBody')] || ctx.request.body;
      
      event = stripeInstance.webhooks.constructEvent(
        rawBody,
        sig,
        process.env.STRIPE_WEBHOOK_SECRET
      );
    } catch (err: any) {
      console.error(`❌ Webhook Signature Error: ${err.message}`);
      return ctx.badRequest(`Webhook Error: ${err.message}`);
    }

    try {
      console.log(`🔔 Stripe Webhook Received: ${event.type}`);
      const subscriptionService = strapi.service('api::subscription.subscription');
      // @ts-ignore
      await subscriptionService.handleWebhook(event);
      ctx.send({ received: true });
    } catch (err: any) {
      return ctx.internalServerError(`Webhook Processing Error: ${err.message}`);
    }
  },
};
