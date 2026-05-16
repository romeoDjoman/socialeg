const strapi = require('@strapi/strapi')();

strapi.start().then(async () => {
  try {
    const prevoyanceDocs = await strapi.db.query('api::legal-document.legal-document').findMany({
      where: { title: { $contains: 'Prévoyance' } }
    });

    if (prevoyanceDocs.length > 0) {
      for (const doc of prevoyanceDocs) {
        // Create Livre 1
        const livre1 = await strapi.documents('api::document-node.document-node').create({
          data: { title: "Livre I : L'organisation de la CNPS", levelType: "LIVRE", orderIndex: 1, legal_document: doc.documentId, publishedAt: new Date() },
          status: 'published'
        });
        
        // Create Titre 1
        const titre1 = await strapi.documents('api::document-node.document-node').create({
          data: { title: "Titre I : Création et Missions", levelType: "TITRE", orderIndex: 1, parent: livre1.documentId, legal_document: doc.documentId, publishedAt: new Date() },
          status: 'published'
        });
        
        // Create Chapitre 1
        const chap1 = await strapi.documents('api::document-node.document-node').create({
          data: { title: "Chapitre 1 : Dispositions générales", levelType: "CHAPITRE", orderIndex: 1, parent: titre1.documentId, legal_document: doc.documentId, publishedAt: new Date() },
          status: 'published'
        });
        
        await strapi.documents('api::legal-article.legal-article').create({
          data: { number: "Article 1", title: "Institution", content: "<p>Il est institué une Caisse Nationale de Prévoyance Sociale chargée de la gestion du régime de sécurité sociale...</p>", document_node: chap1.documentId, legal_document: doc.documentId, publishedAt: new Date() },
          status: 'published'
        });

        console.log(`✅ Seeded Structure for: ${doc.title}`);
      }
    } else {
      console.log('No Prévoyance Sociale documents found.');
    }
  } catch(e) {
    console.error(e);
  } finally {
    process.exit(0);
  }
});
