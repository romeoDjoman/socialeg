'use strict';

const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);

module.exports = {
  async createCheckoutSession(user) {
    const session = await stripe.checkout.sessions.create({
      customer: user.stripeCustomerId || undefined,
      customer_email: user.stripeCustomerId ? undefined : user.email,
      payment_method_types: ['card'],
      line_items: [
        {
          price: process.env.STRIPE_PLAN_PRICE_ID, // TODO: Set in .env
          quantity: 1,
        },
      ],
      mode: 'subscription',
      success_url: `${process.env.CLIENT_URL}/profile?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.CLIENT_URL}/profile`,
      metadata: {
        userId: user.id,
      },
    });

    return session;
  },

  async handleWebhook(event) {
    const session = event.data.object;

    switch (event.type) {
      case 'checkout.session.completed':
        await this.updateUserSubscription(session);
        break;
      case 'customer.subscription.deleted':
        await this.cancelUserSubscription(session);
        break;
      // Add more cases as needed
    }
  },

  async updateUserSubscription(session) {
    const userId = session.metadata.userId;
    const stripeCustomerId = session.customer;
    const subscriptionId = session.subscription;

    // Fetch subscription details from Stripe to get expiry
    const subscription = await stripe.subscriptions.retrieve(subscriptionId);

    await strapi.query('plugin::users-permissions.user').update({
      where: { id: userId },
      data: {
        stripeCustomerId,
        subscriptionId,
        subscriptionStatus: 'active',
        subscriptionExpiresAt: new Date(subscription.current_period_end * 1000),
      },
    });
  },

  async cancelUserSubscription(subscription) {
    const stripeCustomerId = subscription.customer;

    await strapi.query('plugin::users-permissions.user').update({
      where: { stripeCustomerId },
      data: {
        subscriptionStatus: 'inactive',
      },
    });
  },
};
