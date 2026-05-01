
export default {
  async updateMe(ctx) {
    const user = ctx.state.user;
    if (!user) {
      return ctx.unauthorized('You must be logged in to update your profile');
    }

    const { id } = user;
    const { body } = ctx.request;

    // Filter out fields that shouldn't be updated by the user themselves
    const forbiddenFields = ['id', 'role', 'confirmed', 'blocked', 'stripeCustomerId', 'subscriptionStatus', 'subscriptionId', 'subscriptionExpiresAt', 'email', 'username', 'password'];
    
    const updateData = { ...body };
    forbiddenFields.forEach(field => delete updateData[field]);

    try {
      const updatedUser = await strapi.entityService.update('plugin::users-permissions.user', id, {
        data: updateData,
      });

      return updatedUser;
    } catch (error) {
      return ctx.badRequest('Error updating profile', { error });
    }
  },
};
