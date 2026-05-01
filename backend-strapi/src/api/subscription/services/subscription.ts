import Stripe from 'stripe';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
  apiVersion: '2023-10-16' as any, // Or a specific version
});

export default {
  stripe,

  async createSubscription(user: any, priceId: string) {
    let customerId = user.stripeCustomerId;

    // 1. Create customer if not exists
    if (!customerId) {
      const customer = await stripe.customers.create({
        email: user.email,
        metadata: { userId: user.id.toString() },
      });
      customerId = customer.id;
      
      await strapi.query('plugin::users-permissions.user').update({
        where: { id: user.id },
        data: { stripeCustomerId: customerId },
      });
    }

    // 2. Create subscription
    const subscription = await stripe.subscriptions.create({
      customer: customerId,
      items: [{ price: priceId || process.env.STRIPE_PLAN_PRICE_ID }],
      payment_behavior: 'default_incomplete',
      expand: ['latest_invoice.payment_intent'],
    });

    const paymentIntent = subscription.latest_invoice as Stripe.Invoice;
    const pi = paymentIntent.payment_intent as Stripe.PaymentIntent;

    return {
      subscriptionId: subscription.id,
      clientSecret: pi.client_secret,
    };
  },

  async handleWebhook(event: Stripe.Event) {
    const data = event.data.object as any;

    switch (event.type) {
      case 'invoice.paid':
        // Subscription payment succeeded
        await this.updateUserSubscriptionStatus(data.subscription, 'active');
        break;
      case 'invoice.payment_failed':
        // Subscription payment failed
        await this.updateUserSubscriptionStatus(data.subscription, 'past_due');
        break;
      case 'customer.subscription.deleted':
        await this.updateUserSubscriptionStatus(data.id, 'inactive');
        break;
    }
  },

  async updateUserSubscriptionStatus(subscriptionId: string, status: string) {
    const subscription = await stripe.subscriptions.retrieve(subscriptionId);
    const customerId = subscription.customer as string;

    await strapi.query('plugin::users-permissions.user').update({
      where: { stripeCustomerId: customerId },
      data: {
        subscriptionId: subscription.id,
        subscriptionStatus: status,
        subscriptionExpiresAt: new Date(subscription.current_period_end * 1000),
      },
    });
  },
};
