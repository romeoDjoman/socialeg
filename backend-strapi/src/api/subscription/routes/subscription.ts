export default {
  routes: [
    {
      method: 'POST',
      path: '/subscriptions/subscribe',
      handler: 'subscription.createSubscription',
      config: {
        policies: [],
        middlewares: [],
      },
    },
    {
      method: 'POST',
      path: '/subscriptions/webhook',
      handler: 'subscription.webhook',
      config: {
        auth: false,
      },
    },
  ],
};
