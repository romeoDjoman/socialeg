const fs = require('fs');
const path = require('path');

const apis = ['tool', 'analysis', 'category', 'expert', 'news', 'legal-document'];

const schemas = {
  'tool': {
    "kind": "collectionType",
    "collectionName": "tools",
    "info": {
      "singularName": "tool",
      "pluralName": "tools",
      "displayName": "Outil"
    },
    "options": {
      "draftAndPublish": true
    },
    "attributes": {
      "title": { "type": "string", "required": true },
      "description": { "type": "richtext" },
      "category": { "type": "relation", "relation": "manyToOne", "target": "api::category.category", "inversedBy": "tools" },
      "file": { "type": "media", "multiple": false, "required": false, "allowedTypes": ["files", "images"] }
    }
  },
  'analysis': {
    "kind": "collectionType",
    "collectionName": "analyses",
    "info": {
      "singularName": "analysis",
      "pluralName": "analyses",
      "displayName": "Analyse"
    },
    "options": {
      "draftAndPublish": true
    },
    "attributes": {
      "title": { "type": "string", "required": true },
      "content": { "type": "richtext" },
      "excerpt": { "type": "string" },
      "expert": { "type": "relation", "relation": "manyToOne", "target": "api::expert.expert", "inversedBy": "analyses" },
      "tags": { "type": "string" }
    }
  },
  'category': {
    "kind": "collectionType",
    "collectionName": "categories",
    "info": {
      "singularName": "category",
      "pluralName": "categories",
      "displayName": "Catégorie"
    },
    "attributes": {
      "name": { "type": "string", "required": true },
      "slug": { "type": "uid", "targetField": "name" },
      "tools": { "type": "relation", "relation": "oneToMany", "target": "api::tool.tool", "mappedBy": "category" }
    }
  },
  'expert': {
    "kind": "collectionType",
    "collectionName": "experts",
    "info": {
      "singularName": "expert",
      "pluralName": "experts",
      "displayName": "Expert"
    },
    "attributes": {
      "fullName": { "type": "string", "required": true },
      "bio": { "type": "richtext" },
      "avatar": { "type": "media", "multiple": false, "allowedTypes": ["images"] },
      "analyses": { "type": "relation", "relation": "oneToMany", "target": "api::analysis.analysis", "mappedBy": "expert" }
    }
  },
  'news': {
    "kind": "collectionType",
    "collectionName": "news",
    "info": {
      "singularName": "news",
      "pluralName": "news",
      "displayName": "Actualité"
    },
    "options": { "draftAndPublish": true },
    "attributes": {
      "headline": { "type": "string", "required": true },
      "body": { "type": "richtext" },
      "coverImage": { "type": "media", "multiple": false, "allowedTypes": ["images"] },
      "publishDate": { "type": "datetime" }
    }
  },
  'legal-document': {
    "kind": "collectionType",
    "collectionName": "legal_documents",
    "info": {
      "singularName": "legal-document",
      "pluralName": "legal-documents",
      "displayName": "Document Juridique"
    },
    "options": { "draftAndPublish": true },
    "attributes": {
      "title": { "type": "string", "required": true },
      "type": { "type": "enumeration", "enum": ["Code", "Loi", "Decret", "Arrete", "Convention"] },
      "status": { "type": "enumeration", "enum": ["En vigueur", "Abroge"] },
      "source": { "type": "string" },
      "articles": { "type": "richtext" } // Simplification for MVP document
    }
  }
};

apis.forEach(api => {
  const baseDir = path.join(__dirname, 'src', 'api', api);
  const dirs = [
    path.join(baseDir, 'content-types', api),
    path.join(baseDir, 'controllers'),
    path.join(baseDir, 'routes'),
    path.join(baseDir, 'services')
  ];

  dirs.forEach(d => fs.mkdirSync(d, { recursive: true }));

  // Schema
  fs.writeFileSync(
    path.join(baseDir, 'content-types', api, 'schema.json'),
    JSON.stringify(schemas[api], null, 2)
  );

  const capitalize = s => s.charAt(0).toUpperCase() + s.slice(1).replace(/-./g, x=>x.charAt(1).toUpperCase());
  
  // Controller
  fs.writeFileSync(
    path.join(baseDir, 'controllers', `${api}.ts`),
    `/**\n * ${api} controller\n */\n\nimport { factories } from '@strapi/strapi'\n\nexport default factories.createCoreController('api::${api}.${api}');\n`
  );

  // Route
  fs.writeFileSync(
    path.join(baseDir, 'routes', `${api}.ts`),
    `/**\n * ${api} router\n */\n\nimport { factories } from '@strapi/strapi';\n\nexport default factories.createCoreRouter('api::${api}.${api}');\n`
  );

  // Service
  fs.writeFileSync(
    path.join(baseDir, 'services', `${api}.ts`),
    `/**\n * ${api} service\n */\n\nimport { factories } from '@strapi/strapi';\n\nexport default factories.createCoreService('api::${api}.${api}');\n`
  );
  
  console.log(`Generated ${api} API`);
});
