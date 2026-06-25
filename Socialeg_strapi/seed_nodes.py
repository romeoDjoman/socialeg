with open('/Users/romy/Documents/work/projects/socialeg-flutter/backend-strapi/src/index.ts', 'r') as f:
    content = f.read()

seeding_logic = """
    // ── STRUCTURE DOCUMENT SEEDING ────────────────────────────────────
    try {
      let nodeCount = await strapi.documents('api::document-node.document-node').count({});
      if (nodeCount < 5) {
        console.log('📚 Seeding Document Structure and Articles...');
        
        // Find "Code du Travail"
        const codes = await strapi.documents('api::legal-document.legal-document').findMany({
           filters: { title: { $contains: 'Travail' } }
        });
        
        if (codes.length > 0) {
          const codeTravail = codes[0];
          
          // Livre 1
          const livre1 = await strapi.documents('api::document-node.document-node').create({
            data: { title: "Livre I : Dispositions Générales", levelType: "LIVRE", orderIndex: 1, legal_document: codeTravail.documentId, publishedAt: new Date() },
            status: 'published'
          });
          
          const titre1 = await strapi.documents('api::document-node.document-node').create({
            data: { title: "Titre I : Champ d'application", levelType: "TITRE", orderIndex: 1, parent: livre1.documentId, legal_document: codeTravail.documentId, publishedAt: new Date() },
            status: 'published'
          });
          
          const chap1 = await strapi.documents('api::document-node.document-node').create({
            data: { title: "Chapitre 1 : Définitions", levelType: "CHAPITRE", orderIndex: 1, parent: titre1.documentId, legal_document: codeTravail.documentId, publishedAt: new Date() },
            status: 'published'
          });
          
          await strapi.documents('api::legal-article.legal-article').create({
            data: { number: "Article 1", title: "Objet du Code", content: "<p>Le présent code est applicable sur tout le territoire de la République de Côte d'Ivoire. Il régit les relations entre employeurs et travailleurs.</p>", document_node: chap1.documentId, legal_document: codeTravail.documentId, publishedAt: new Date() },
            status: 'published'
          });
          
          await strapi.documents('api::legal-article.legal-article').create({
            data: { number: "Article 2", title: "Définition du travailleur", content: "<p>Est considéré comme travailleur, quels que soient son sexe, sa nationalité et son âge, toute personne qui s'est engagée à mettre son activité professionnelle, moyennant rémunération, sous la direction et l'autorité d'une autre personne, physique ou morale, publique ou privée, appelée employeur.</p>", document_node: chap1.documentId, legal_document: codeTravail.documentId, publishedAt: new Date() },
            status: 'published'
          });

          // Livre 2
          const livre2 = await strapi.documents('api::document-node.document-node').create({
            data: { title: "Livre II : Du Contrat de Travail", levelType: "LIVRE", orderIndex: 2, legal_document: codeTravail.documentId, publishedAt: new Date() },
            status: 'published'
          });

          const chap2 = await strapi.documents('api::document-node.document-node').create({
            data: { title: "Chapitre 1 : Formation du contrat", levelType: "CHAPITRE", orderIndex: 1, parent: livre2.documentId, legal_document: codeTravail.documentId, publishedAt: new Date() },
            status: 'published'
          });

          await strapi.documents('api::legal-article.legal-article').create({
            data: { number: "Article 14", title: "Liberté de forme", content: "<p>Les contrats de travail sont passés librement et, sous réserve des dispositions contraires du présent code, ils peuvent être constatés dans les formes qu'il convient aux parties d'adopter.</p>", document_node: chap2.documentId, legal_document: codeTravail.documentId, publishedAt: new Date() },
            status: 'published'
          });

          console.log('✅ Document Structure Seeding completed successfully!');
        }
      }
    } catch (err) {
      console.error('❌ Failed to seed document structures:', err);
    }
"""

if 'STRUCTURE DOCUMENT SEEDING' not in content:
    content = content.replace('// ── 1. SEED DOMAINS', seeding_logic + '\n    // ── 1. SEED DOMAINS')

with open('/Users/romy/Documents/work/projects/socialeg-flutter/backend-strapi/src/index.ts', 'w') as f:
    f.write(content)

print("Updated index.ts")
