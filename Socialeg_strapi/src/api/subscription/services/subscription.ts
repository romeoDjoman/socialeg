import Stripe from 'stripe';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
  apiVersion: '2023-10-16' as any, // Or a specific version
});

export default {
  stripe,

  async createSubscription(user: any, planType: string) {
    let customerId = user.stripeCustomerId;

    // Map planType to Stripe Price ID
    let priceId = '';
    if (planType === 'starter') {
      priceId = process.env.STRIPE_PRICE_STARTER || '';
    } else if (planType === 'pro') {
      priceId = process.env.STRIPE_PRICE_PRO || '';
    } else if (planType === 'business') {
      priceId = process.env.STRIPE_PRICE_BUSINESS || '';
    }

    if (!priceId) {
      throw new Error(`Invalid plan type: ${planType}`);
    }

    // 1. Create customer if not exists
    if (!customerId) {
      const customer = await stripe.customers.create({
        email: user.email,
        metadata: { userId: user.id.toString() },
      });
      customerId = customer.id;
      
      await strapi.db.query('plugin::users-permissions.user').update({
        where: { id: user.id },
        data: { stripeCustomerId: customerId },
      });
    }

    // 2. Create subscription
    const subscription = await stripe.subscriptions.create({
      customer: customerId,
      items: [{ price: priceId }],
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
    const subscriptionService = strapi.service('api::subscription.subscription');
    
    // EXTREME LOGGING: Write full event to a temporary file for analysis
    try {
      const fs = require('fs');
      const path = require('path');
      const logDir = path.join(process.cwd(), 'logs');
      if (!fs.existsSync(logDir)) fs.mkdirSync(logDir);
      fs.appendFileSync(
        path.join(logDir, 'stripe_webhooks.log'),
        `\n--- ${new Date().toISOString()} | ${event.type} ---\n${JSON.stringify(event, null, 2)}\n`
      );
    } catch (e) {
      console.error('Failed to log to file:', e);
    }

    // Advanced extraction of subscription ID
    let subscriptionId = data.subscription;
    
    // Fallback 1: Check lines for invoice objects
    if (!subscriptionId && data.lines && data.lines.data && data.lines.data[0]) {
      subscriptionId = data.lines.data[0].subscription;
    }
    
    // Fallback 2: Check object ID if it's a subscription event
    if (!subscriptionId && event.type.startsWith('customer.subscription')) {
      subscriptionId = data.id;
    }

    const customerId = data.customer;
    const customerEmail = data.customer_email || data.billing_details?.email;

    console.log(`🔔 Webhook: ${event.type} | Sub: ${subscriptionId} | Cust: ${customerId} | Email: ${customerEmail}`);

    switch (event.type) {
      case 'checkout.session.completed':
      case 'invoice.paid':
      case 'invoice.payment_succeeded':
        if (subscriptionId) {
          await subscriptionService.updateUserSubscriptionStatus(subscriptionId, 'active');
        } else if (customerId) {
          console.log(`⚠️ Fallback: Updating user by customer ID: ${customerId}`);
          await strapi.db.query('plugin::users-permissions.user').update({
            where: { stripeCustomerId: customerId },
            data: { subscriptionStatus: 'active' },
          });
        } else if (customerEmail) {
          console.log(`⚠️ Fallback: Updating user by email: ${customerEmail}`);
          await strapi.db.query('plugin::users-permissions.user').update({
            where: { email: customerEmail },
            data: { subscriptionStatus: 'active' },
          });
        }
        break;
      
      case 'invoice.payment_failed':
      case 'customer.subscription.deleted':
      case 'customer.subscription.updated':
        // Existing logic for updates/deletes
        if (subscriptionId || data.id) {
          const finalId = subscriptionId || data.id;
          const status = data.status === 'active' ? 'active' : (event.type === 'invoice.payment_failed' ? 'past_due' : 'inactive');
          await subscriptionService.updateUserSubscriptionStatus(finalId, status);
        }
        break;
    }
  },

  async updateUserSubscriptionStatus(subscriptionId: string, status: string) {
    try {
      console.log(`🔄 Updating user status for subscription: ${subscriptionId} to ${status}`);
      const subscription = await stripe.subscriptions.retrieve(subscriptionId);
      const customerId = subscription.customer as string;

      console.log(`👤 Found Stripe Customer: ${customerId}`);

      await strapi.db.query('plugin::users-permissions.user').update({
        where: { stripeCustomerId: customerId },
        data: {
          subscriptionStatus: status,
          subscriptionId: subscription.id,
          subscriptionExpiresAt: new Date(subscription.current_period_end * 1000),
        },
      });
      console.log(`✅ User status updated successfully in database.`);
    } catch (err: any) {
      console.error(`❌ Error updating user subscription status: ${err.message}`);
      throw err;
    }
  },
};
