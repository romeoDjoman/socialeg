export default {
  routes: [
    {
      method: 'POST',
      path: '/payments/initiate',
      handler: 'payment.initiate',
      config: {
        policies: [],
        middlewares: [],
      },
    },
    {
      method: 'POST',
      path: '/payments/cinetpay-webhook',
      handler: 'payment.cinetpayWebhook',
      config: {
        auth: false,
      },
    },
    {
      method: 'POST',
      path: '/payments/stripe-webhook',
      handler: 'payment.stripeWebhook',
      config: {
        auth: false,
      },
    },
  ],
};
