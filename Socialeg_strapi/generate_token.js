const strapi = require('@strapi/strapi');

strapi().start().then(async (app) => {
  try {
    const apiTokenService = app.service('admin::api-token');
    const token = await apiTokenService.create({
      name: 'AutoToken_' + Date.now(),
      type: 'full-access',
      description: 'Auto generated',
      lifespan: null
    });
    console.log('NEW_TOKEN_ACCESS_KEY=' + token.accessKey);
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
});
