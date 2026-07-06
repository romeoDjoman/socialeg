const strapi = require('@strapi/strapi');

async function run() {
  const app = await strapi().load();
  try {
    const resources = await app.documents('api::resource.resource').findMany({});
    console.log(`Found ${resources.length} resources to delete.`);
    
    for (const res of resources) {
      await app.documents('api::resource.resource').delete({
        documentId: res.documentId,
      });
      console.log(`Deleted resource ${res.documentId}`);
    }
  } catch (error) {
    console.error('Error:', error);
  } finally {
    process.exit(0);
  }
}
run();
