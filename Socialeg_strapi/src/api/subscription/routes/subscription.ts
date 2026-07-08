export default {
  routes: [
    {
      method: 'POST',
      path: '/subscriptions/subscribe',
      handler: 'subscription.createSubscription',
      config: { policies: [], middlewares: [] },
    },
    {
      method: 'POST',
      path: '/subscriptions/verify-payment',
      handler: 'subscription.verifyPayment',
      config: { policies: [], middlewares: [] }, // requires auth (JWT)
    },
    {
      method: 'POST',
      path: '/subscriptions/webhook',
      handler: 'subscription.webhook',
      config: { auth: false },
    },
    {
      method: 'POST',
      path: '/stripe/webhook',
      handler: 'subscription.webhook',
      config: { auth: false },
    },
  ],
};
