const fs = require('fs');
const path = './src/index.ts';
let code = fs.readFileSync(path, 'utf8');

const replacement = `
  async bootstrap({ strapi }: { strapi: Core.Strapi }) {
    await configurePermissions(strapi);
    const domainCount = await strapi.db.query('api::domain.domain' as any).count();
`;

code = code.replace(/async bootstrap\(\{\s*strapi\s*\}\s*:\s*\{\s*strapi:\s*Core\.Strapi\s*\}\)\s*\{\n\s*await configurePermissions\(strapi\);\n\s*console\.log\('🚀 TEMPORARY DELETE TRIGGERED 4 🚀'\);\n\s*const docs = \[\n\s*\{ id: 217, dId: 'ugd5vw2g7miw02wjihir9irs' \},\n\s*\{ id: 219, dId: 'rnq7wlls2aw3bvcyztt8rpv6' \}\n\s*\];\n\s*for \(const doc of docs\) \{\n\s*\/\/ Delete nodes using numeric ID\n\s*const nodes = await strapi\.documents\('api::document-node\.document-node'\)\.findMany\(\{ filters: \{ legal_document: doc\.id \} \}\);\n\s*for \(const n of nodes\) \{\n\s*await strapi\.documents\('api::document-node\.document-node'\)\.delete\(\{ documentId: n\.documentId \}\);\n\s*\}\n\s*\/\/ Delete articles using numeric ID\n\s*const articles = await strapi\.documents\('api::legal-article\.legal-article'\)\.findMany\(\{ filters: \{ legal_document: doc\.id \} \}\);\n\s*for \(const a of articles\) \{\n\s*await strapi\.documents\('api::legal-article\.legal-article'\)\.delete\(\{ documentId: a\.documentId \}\);\n\s*\}\n\s*\/\/ Delete document\n\s*try \{\n\s*await strapi\.documents\('api::legal-document\.legal-document'\)\.delete\(\{ documentId: doc\.dId \}\);\n\s*console\.log\('Deleted document ' \+ doc\.dId\);\n\s*\} catch \(e\) \{\n\s*console\.log\('Doc ' \+ doc\.dId \+ ' error'\);\n\s*\}\n\s*\}\n\n\s*const domainCount = await strapi\.db\.query\('api::domain\.domain' as any\)\.count\(\);/g, replacement.trim());

fs.writeFileSync(path, code);
