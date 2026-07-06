const fs = require('fs');
const path = './src/index.ts';
let code = fs.readFileSync(path, 'utf8');

const replacement = `
  async bootstrap({ strapi }: { strapi: Core.Strapi }) {
    await configurePermissions(strapi);
    const domainCount = await strapi.db.query('api::domain.domain' as any).count();
`;

code = code.replace(/async bootstrap\(\{\s*strapi\s*\}\s*:\s*\{\s*strapi:\s*Core\.Strapi\s*\}\)\s*\{\n\s*await configurePermissions\(strapi\);\n\s*console\.log\('🚀 DELETE 223 TRIGGERED 🚀'\);\n\s*const doc = \{ id: 223, dId: 'k828vd952rpnfmt3ryjudw1n' \};\n\s*\/\/ Delete nodes\n\s*const nodes = await strapi\.documents\('api::document-node\.document-node'\)\.findMany\(\{ filters: \{ legal_document: doc\.id \}, pagination: \{ pageSize: 5000 \} \}\);\n\s*for \(const n of nodes\) \{\n\s*await strapi\.documents\('api::document-node\.document-node'\)\.delete\(\{ documentId: n\.documentId \}\);\n\s*\}\n\s*\/\/ Delete articles\n\s*const articles = await strapi\.documents\('api::legal-article\.legal-article'\)\.findMany\(\{ filters: \{ legal_document: doc\.id \}, pagination: \{ pageSize: 5000 \} \}\);\n\s*for \(const a of articles\) \{\n\s*await strapi\.documents\('api::legal-article\.legal-article'\)\.delete\(\{ documentId: a\.documentId \}\);\n\s*\}\n\s*\/\/ Delete document\n\s*try \{\n\s*await strapi\.documents\('api::legal-document\.legal-document'\)\.delete\(\{ documentId: doc\.dId \}\);\n\s*console\.log\('Deleted document ' \+ doc\.dId\);\n\s*\} catch \(e\) \{\n\s*console\.log\('Doc ' \+ doc\.dId \+ ' error'\);\n\s*\}\n\n\s*const domainCount = await strapi\.db\.query\('api::domain\.domain' as any\)\.count\(\);/g, replacement.trim());

fs.writeFileSync(path, code);
