import { Context } from 'koa';
import crypto from 'crypto';
import Stripe from 'stripe';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || '', {
  apiVersion: '2023-10-16' as any,
});

export default {
  async initiate(ctx: Context) {
    const user = ctx.state.user;
    if (!user) return ctx.unauthorized('Auth required');

    const { amount, plan, provider } = ctx.request.body as any;
    
    if (!plan || !provider) {
      return ctx.badRequest('Missing parameters (plan, provider)');
    }

    // Mapping plan to Stripe Price ID (optional but good for future subscription logic)
    // and ensuring correct amount based on plan if amount not provided
    let finalAmount = amount;
    let stripePriceId = '';

    if (plan === 'starter_plan') {
      finalAmount = amount || 5000;
      stripePriceId = process.env.STRIPE_PRICE_STARTER || '';
    } else if (plan === 'pro_plan') {
      finalAmount = amount || 15000;
      stripePriceId = process.env.STRIPE_PRICE_PRO || '';
    } else if (plan === 'business_plan') {
      finalAmount = amount || 50000;
      stripePriceId = process.env.STRIPE_PRICE_BUSINESS || '';
    }

    const transactionId = `SOC-${crypto.randomBytes(8).toString('hex').toUpperCase()}`;

    // Create Payment log
    await strapi.entityService.create('api::payment.payment', {
      data: {
        transactionId,
        amount: finalAmount,
        currency: provider === 'cinetpay' ? 'XOF' : 'EUR',
        status: 'pending',
        provider,
        user: user.id,
      },
    });

    if (provider === 'cinetpay') {
      return ctx.send({
        transactionId,
        apikey: process.env.CINETPAY_API_KEY,
        site_id: process.env.CINETPAY_SITE_ID,
        notify_url: `${process.env.BACKEND_URL || 'http://localhost:1338'}/api/payments/cinetpay-webhook`,
      });
    } else if (provider === 'stripe') {
      try {
        const paymentIntent = await stripe.paymentIntents.create({
          amount: Math.round(finalAmount * 100), // Stripe expects cents
          currency: 'eur',
          metadata: { transactionId, userId: user.id.toString(), plan, stripePriceId },
        });

        return ctx.send({
          transactionId,
          clientSecret: paymentIntent.client_secret,
          publishableKey: process.env.STRIPE_PUBLISHABLE_KEY,
        });
      } catch (err: any) {
        return ctx.badRequest(`Stripe Error: ${err.message}`);
      }
    }

    return ctx.badRequest('Invalid provider');
  },

  async cinetpayWebhook(ctx: Context) {
    const { cpm_trans_id, cpm_status } = ctx.request.body as any;
    
    if (!cpm_trans_id) return ctx.badRequest('Missing trans_id');

    // CinetPay sends 'ACCEPTED' for success
    if (cpm_status === 'ACCEPTED') {
      await this.activateSubscription(cpm_trans_id, 'cinetpay');
    }

    ctx.send({ status: 'received' });
  },

  async stripeWebhook(ctx: Context) {
    const sig = ctx.request.headers['stripe-signature'];
    let event;

    try {
      event = stripe.webhooks.constructEvent(
        ctx.request.body[Symbol.for('unparsedBody')] || ctx.request.body,
        sig as string,
        process.env.STRIPE_WEBHOOK_SECRET || ''
      );
    } catch (err: any) {
      return ctx.badRequest(`Webhook Error: ${err.message}`);
    }

    if (event.type === 'payment_intent.succeeded') {
      const pi = event.data.object as Stripe.PaymentIntent;
      const transactionId = pi.metadata.transactionId;
      if (transactionId) {
        await this.activateSubscription(transactionId, 'stripe');
      }
    }

    ctx.send({ received: true });
  },

  async activateSubscription(transactionId: string, provider: string) {
    const payments = await strapi.entityService.findMany('api::payment.payment', {
      filters: { transactionId },
      populate: ['user'],
    });

    if (payments.length === 0) return;

    const payment = payments[0] as any;
    if (payment.status === 'success') return; // Already processed

    // Update payment status
    await strapi.entityService.update('api::payment.payment', payment.id, {
      data: { status: 'success' },
    });

    // Create or Update Subscription
    const now = new Date();
    const endDate = new Date();
    // Logic for plan duration (assuming monthly for now, or based on plan metadata)
    endDate.setMonth(now.getMonth() + 1); 

    await strapi.entityService.create('api::subscription.subscription', {
      data: {
        startDate: now,
        endDate,
        status: 'active',
        plan: 'monthly', // Hardcoded for now, should be dynamic
        user: payment.user.id,
      },
    });

    // Cache status on User for performance
    await strapi.query('plugin::users-permissions.user').update({
      where: { id: payment.user.id },
      data: {
        subscriptionStatus: 'active',
        subscriptionExpiresAt: endDate,
      },
    });
    
    strapi.log.info(`Subscription activated for user ${payment.user.id} via ${provider}`);
  }
};
