const fs = require('fs');
const path = './src/index.ts';
let code = fs.readFileSync(path, 'utf8');

const replacement = `
  async bootstrap({ strapi }: { strapi: Core.Strapi }) {
    await configurePermissions(strapi);
    
    console.log('🚀 TEMPORARY DELETE TRIGGERED 🚀');
    const resources = await strapi.documents('api::resource.resource').findMany({});
    for (const r of resources) {
      await strapi.documents('api::resource.resource').delete({ documentId: r.documentId });
    }
    console.log('✅ ALL DUMMY RESOURCES DELETED');

    const domainCount = await strapi.db.query('api::domain.domain' as any).count();
`;

code = code.replace(/async bootstrap\(\{\s*strapi\s*\}\s*:\s*\{\s*strapi:\s*Core\.Strapi\s*\}\)\s*\{\n\s*await configurePermissions\(strapi\);\n\s*const domainCount = await strapi\.db\.query\('api::domain\.domain' as any\)\.count\(\);/g, replacement.trim());

fs.writeFileSync(path, code);
