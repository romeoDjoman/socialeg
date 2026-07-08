const fs = require('fs');
const path = './src/index.ts';
let code = fs.readFileSync(path, 'utf8');

const replacement = `
  async bootstrap({ strapi }: { strapi: Core.Strapi }) {
    await configurePermissions(strapi);
    
    console.log('🚀 DELETE 223 TRIGGERED 🚀');
    const doc = { id: 223, dId: 'k828vd952rpnfmt3ryjudw1n' };
    
    // Delete nodes
    const nodes = await strapi.documents('api::document-node.document-node').findMany({ filters: { legal_document: doc.id }, pagination: { pageSize: 5000 } });
    for (const n of nodes) {
      await strapi.documents('api::document-node.document-node').delete({ documentId: n.documentId });
    }
    
    // Delete articles
    const articles = await strapi.documents('api::legal-article.legal-article').findMany({ filters: { legal_document: doc.id }, pagination: { pageSize: 5000 } });
    for (const a of articles) {
      await strapi.documents('api::legal-article.legal-article').delete({ documentId: a.documentId });
    }
    
    // Delete document
    try {
      await strapi.documents('api::legal-document.legal-document').delete({ documentId: doc.dId });
      console.log('Deleted document ' + doc.dId);
    } catch (e) {
      console.log('Doc ' + doc.dId + ' error');
    }

    const domainCount = await strapi.db.query('api::domain.domain' as any).count();
`;

code = code.replace(/async bootstrap\(\{\s*strapi\s*\}\s*:\s*\{\s*strapi:\s*Core\.Strapi\s*\}\)\s*\{\n\s*await configurePermissions\(strapi\);\n\s*const domainCount = await strapi\.db\.query\('api::domain\.domain' as any\)\.count\(\);/g, replacement.trim());

fs.writeFileSync(path, code);
