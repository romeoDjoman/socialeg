const fs = require('fs');
const path = './src/index.ts';
let code = fs.readFileSync(path, 'utf8');

const replacement = `
  async bootstrap({ strapi }: { strapi: Core.Strapi }) {
    await configurePermissions(strapi);
    
    console.log('🚀 TEMPORARY DELETE TRIGGERED 2 🚀');
    const docIds = ['ugd5vw2g7miw02wjihir9irs', 'rnq7wlls2aw3bvcyztt8rpv6'];
    
    for (const dId of docIds) {
      // Delete nodes
      const nodes = await strapi.documents('api::document-node.document-node').findMany({ filters: { legal_document: dId } });
      for (const n of nodes) {
        await strapi.documents('api::document-node.document-node').delete({ documentId: n.documentId });
      }
      
      // Delete articles
      const articles = await strapi.documents('api::legal-article.legal-article').findMany({ filters: { legal_document: dId } });
      for (const a of articles) {
        await strapi.documents('api::legal-article.legal-article').delete({ documentId: a.documentId });
      }
      
      // Delete document
      try {
        await strapi.documents('api::legal-document.legal-document').delete({ documentId: dId });
        console.log('Deleted document ' + dId);
      } catch (e) {
        console.log('Doc ' + dId + ' already deleted or error');
      }
    }

    const domainCount = await strapi.db.query('api::domain.domain' as any).count();
`;

code = code.replace(/async bootstrap\(\{\s*strapi\s*\}\s*:\s*\{\s*strapi:\s*Core\.Strapi\s*\}\)\s*\{\n\s*await configurePermissions\(strapi\);\n\s*const domainCount = await strapi\.db\.query\('api::domain\.domain' as any\)\.count\(\);/g, replacement.trim());

fs.writeFileSync(path, code);
