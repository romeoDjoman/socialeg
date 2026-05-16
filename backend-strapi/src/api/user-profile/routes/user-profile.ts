export default {
  routes: [
    {
      method: 'PUT',
      path: '/user-profile/me',
      handler: 'user-profile.updateMe',
      config: {
        policies: [],
        middlewares: [],
      },
    },
    {
      method: 'GET',
      path: '/user-profile/me',
      handler: 'user-profile.getMe',
      config: {
        policies: [],
        middlewares: [],
      },
    },
  ],
};
