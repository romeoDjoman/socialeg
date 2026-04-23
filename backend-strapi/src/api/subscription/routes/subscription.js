module.exports = {
  routes: [
    {
      method: 'POST',
      path: '/subscriptions/create-session',
      handler: 'subscription.createSession',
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
