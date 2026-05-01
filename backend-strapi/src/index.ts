import type { Core } from '@strapi/strapi';

export default {
  register(/* { strapi }: { strapi: Core.Strapi } */) {},

  async bootstrap({ strapi }: { strapi: Core.Strapi }) {
    // ── 0. AUTO-GRANT PUBLIC PERMISSIONS ───────────────────────────
    // This part is safe to run on every start as it checks for existence first.
    try {
      const publicRole = await strapi.db.query('plugin::users-permissions.role').findOne({
        where: { type: 'public' }
      });

      if (publicRole) {
        console.log('🛡️  Ensuring Public API Permissions...');
        const permissions = [
          { action: 'api::domain.domain.find' },
          { action: 'api::domain.domain.findOne' },
          { action: 'api::category.category.find' },
          { action: 'api::category.category.findOne' },
          { action: 'api::resource.resource.find' },
          { action: 'api::resource.resource.findOne' },
          { action: 'api::legal-document.legal-document.find' },
          { action: 'api::legal-document.legal-document.findOne' },
          { action: 'api::legal-article.legal-article.find' },
          { action: 'api::legal-article.legal-article.findOne' },
          { action: 'api::document-node.document-node.find' },
          { action: 'api::document-node.document-node.findOne' },
          { action: 'api::news.news.find' },
          { action: 'api::news.news.findOne' },
          { action: 'api::analysis.analysis.find' },
          { action: 'api::analysis.analysis.findOne' },
          { action: 'api::expert.expert.find' },
          { action: 'api::expert.expert.findOne' },
          { action: 'api::notification.notification.find' },
          { action: 'api::notification.notification.update' }
        ];

        for (const perm of permissions) {
          const action = (perm as any).action;
          const existing = await strapi.db.query('plugin::users-permissions.permission').findOne({
            where: { action, role: publicRole.id }
          });
          if (!existing) {
            await strapi.db.query('plugin::users-permissions.permission').create({
              data: { action, role: publicRole.id }
            });
          }
        }
      }

      const authRole = await strapi.db.query('plugin::users-permissions.role').findOne({
        where: { type: 'authenticated' }
      });

      if (authRole) {
        const authPermissions = [
          { action: 'api::notification.notification.find' },
          { action: 'api::notification.notification.update' },
          { action: 'api::user-profile.user-profile.updateMe' }
        ];

        for (const perm of authPermissions) {
          const action = (perm as any).action;
          const existing = await strapi.db.query('plugin::users-permissions.permission').findOne({
            where: { action, role: authRole.id }
          });
          if (!existing) {
            await strapi.db.query('plugin::users-permissions.permission').create({
              data: { action, role: authRole.id }
            });
          }
        }
      }
    } catch (err) {
      console.error('❌ Failed to set permissions:', err);
    }

    // ── NEWS SEEDING ──────────────────────────────────────────────────
    try {
      let newsCount = await strapi.documents('api::news.news').count({});
      if (newsCount === 0) {
        console.log('📰 Seeding News data...');
        const newsData = [
          {
            title: "Nouvelle réforme du Code du Travail en Côte d'Ivoire",
            excerpt: "Découvrez les principaux changements concernant les contrats à durée déterminée.",
            content: "Le gouvernement a récemment adopté une série de mesures visant à flexibiliser le marché de l'emploi tout en renforçant la protection des travailleurs. Les nouvelles dispositions clarifient notamment les conditions de renouvellement des CDD.",
            category: "Législation",
            colorHex: "#1E3A8A",
            imageUrl: "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&q=80&w=800",
            author: "Rédaction Socialeg",
            publishDate: new Date().toISOString(),
            publishedAt: new Date()
          },
          {
            title: "Obligations fiscales des PME pour 2026",
            excerpt: "Un rappel des échéances clés et des nouvelles déductions possibles.",
            content: "L'année 2026 apporte son lot de nouveautés fiscales pour les petites et moyennes entreprises. De l'immatriculation à la déclaration de l'impôt sur les bénéfices, il est crucial de s'informer des nouveaux abattements.",
            category: "Fiscalité",
            colorHex: "#B91C1C",
            imageUrl: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&q=80&w=800",
            author: "Expertise Fiscale",
            publishDate: new Date(Date.now() - 86400000).toISOString(),
            publishedAt: new Date()
          },
          {
            title: "Les droits aux congés maternité renforcés",
            excerpt: "Une avancée majeure pour les droits des femmes dans le milieu professionnel.",
            content: "La récente jurisprudence a consolidé les droits relatifs aux congés maternité, assurant une protection renforcée contre le licenciement abusif durant cette période et garantissant le maintien intégral des revenus.",
            category: "Social",
            colorHex: "#DB2777",
            imageUrl: "https://images.unsplash.com/photo-1531983412531-1f49a365ffed?auto=format&fit=crop&q=80&w=800",
            author: "Cellule Droit Social",
            publishDate: new Date(Date.now() - 172800000).toISOString(),
            publishedAt: new Date()
          }
        ];
        
        for (const n of newsData) {
          await strapi.documents('api::news.news').create({ data: n, status: 'published' });
        }
        console.log('✅ NEWS Seeding completed successfully!');
      }
    } catch (err) {
      console.error('❌ Failed to seed news:', err);
    }

    
    // ── STRUCTURE DOCUMENT SEEDING ────────────────────────────────────
    try {
      let nodeCount = await strapi.documents('api::document-node.document-node').count({});
      if (nodeCount < 15) {
        console.log('📚 Seeding Document Structure and Articles...');
        
        // Find "Code du Travail"
        const codes = await strapi.documents('api::legal-document.legal-document').findMany({
           filters: { title: { $contains: 'Travail' } }
        });
        
        // Find "Prévoyance Sociale"
        const prevoyances = await strapi.documents('api::legal-document.legal-document').findMany({
           filters: { title: { $contains: 'Prévoyance' } }
        });
        
        const allCodes = [...codes, ...prevoyances];
        
        for (const doc of allCodes) {
          
          // Livre 1
          const livre1 = await strapi.documents('api::document-node.document-node').create({
            data: { title: "Livre I : Dispositions Générales", levelType: "LIVRE", orderIndex: 1, legal_document: doc.documentId, publishedAt: new Date() },
            status: 'published'
          });
          
          const titre1 = await strapi.documents('api::document-node.document-node').create({
            data: { title: "Titre I : Champ d'application", levelType: "TITRE", orderIndex: 1, parent: livre1.documentId, legal_document: doc.documentId, publishedAt: new Date() },
            status: 'published'
          });
          
          const chap1 = await strapi.documents('api::document-node.document-node').create({
            data: { title: "Chapitre 1 : Définitions", levelType: "CHAPITRE", orderIndex: 1, parent: titre1.documentId, legal_document: doc.documentId, publishedAt: new Date() },
            status: 'published'
          });
          
          await strapi.documents('api::legal-article.legal-article').create({
            data: { number: "Article 1", title: "Objet du Code", content: "<p>Le présent code est applicable sur tout le territoire de la République de Côte d'Ivoire. Il régit les relations entre employeurs et travailleurs.</p>", document_node: chap1.documentId, legal_document: doc.documentId, publishedAt: new Date() },
            status: 'published'
          });
          
          await strapi.documents('api::legal-article.legal-article').create({
            data: { number: "Article 2", title: "Définition du travailleur", content: "<p>Est considéré comme travailleur, quels que soient son sexe, sa nationalité et son âge, toute personne qui s'est engagée à mettre son activité professionnelle, moyennant rémunération, sous la direction et l'autorité d'une autre personne, physique ou morale, publique ou privée, appelée employeur.</p>", document_node: chap1.documentId, legal_document: doc.documentId, publishedAt: new Date() },
            status: 'published'
          });

          // Livre 2
          const livre2 = await strapi.documents('api::document-node.document-node').create({
            data: { title: "Livre II : Du Contrat de Travail", levelType: "LIVRE", orderIndex: 2, legal_document: doc.documentId, publishedAt: new Date() },
            status: 'published'
          });

          const chap2 = await strapi.documents('api::document-node.document-node').create({
            data: { title: "Chapitre 1 : Formation du contrat", levelType: "CHAPITRE", orderIndex: 1, parent: livre2.documentId, legal_document: doc.documentId, publishedAt: new Date() },
            status: 'published'
          });

          await strapi.documents('api::legal-article.legal-article').create({
            data: { number: "Article 14", title: "Liberté de forme", content: "<p>Les contrats de travail sont passés librement et, sous réserve des dispositions contraires du présent code, ils peuvent être constatés dans les formes qu'il convient aux parties d'adopter.</p>", document_node: chap2.documentId, legal_document: doc.documentId, publishedAt: new Date() },
            status: 'published'
          });
        }
        console.log('✅ Document Structure Seeding completed successfully!');
      }
    } catch (err) {
      console.error('❌ Failed to seed document structures:', err);
    }

    // ── 1. SEED DOMAINS ─────────────────────────────────────────────
    // Only seed if SEED environment variable is set to 'true'
    if (process.env.SEED === 'true') {
      console.log('🚀 Starting SEEDING process...');
      
      console.log('🧹 Cleaning up domains and documents for a fresh start...');
      await strapi.db.query('api::domain.domain').deleteMany({});
      await strapi.db.query('api::category.category').deleteMany({});
      await strapi.db.query('api::legal-document.legal-document').deleteMany({});
      await strapi.db.query('api::resource.resource').deleteMany({});

      const domainData = [
        { name: 'Droit du Travail', slugId: 'travail', icon: 'bookOpen', color: '#D4AF37' },
        { name: 'Prévoyance sociale', slugId: 'protection-sociale', icon: 'shield', color: '#C0A062' },
        { name: 'Droit Fiscal', slugId: 'fiscal', icon: 'calculator', color: '#B91C1C' },
        { name: 'Droit des Affaires', slugId: 'affaires', icon: 'briefcase', color: '#1E3A8A' },
        { name: 'Droit Pénal', slugId: 'penal', icon: 'scale', color: '#4B5563' },
        { name: 'Droit Civil', slugId: 'civil', icon: 'users', color: '#059669' },
        { name: 'Droit Immobilier', slugId: 'immobilier', icon: 'home', color: '#D97706' },
        { name: 'Droit de la Famille', slugId: 'famille', icon: 'heart', color: '#DB2777' },
        { name: 'Droit des Assurances', slugId: 'assurances', icon: 'umbrella', color: '#4F46E5' },
        { name: 'Droit Bancaire', slugId: 'bancaire', icon: 'bank', color: '#0891B2' }
      ];

      for (const d of domainData) {
        const createdDomain = await strapi.documents('api::domain.domain').create({
          data: { ...d, description: `Module complet sur le ${d.name}.`, publishedAt: new Date() },
          status: 'published'
        });

        // ── 2. SEED LEGAL DOCUMENTS per Domain (HIERARCHY STEP 2) ──────
        const docTypes = ["CODE", "LAW", "DECREE"];
        for (let i = 1; i <= 3; i++) {
          const doc = await strapi.documents('api::legal-document.legal-document').create({
            data: {
              title: i === 1 ? `Code du ${d.name}` : `Document de référence ${i} (${d.name})`,
              type: docTypes[i-1] as any,
              officialSource: "Journal Officiel de Côte d'Ivoire",
              promulgationDate: new Date(),
              status: "PUBLISHED" as any,
              domain: createdDomain.id, // Linked to parent domain
              publishedAt: new Date()
            },
            status: 'published'
          });

          // ── 3. SEED RESOURCES per Document (HIERARCHY STEP 3) ───────
          const resourceTypes = ["code", "textes", "decrets"];
          for (let j = 1; j <= 2; j++) {
            await strapi.documents('api::resource.resource').create({
              data: {
                title: j === 1 ? `Consultation active : ${doc.title}` : `Guide d'application : ${doc.title}`,
                description: `Ressource détaillée pour accompagner le document ${doc.title}.`,
                type: resourceTypes[j%3] as any,
                accessType: j === 1 ? "free" : "subscription",
                price: j === 1 ? 0 : 7500,
                pages: 25 + j,
                author: "Socialeg Legal Support",
                reader_document: doc.id, // Linked to parent document
                publishDate: new Date(),
                publishedAt: new Date()
              },
              status: 'published'
            });
          }
        }
      }

      // ── OTHER MODULES ────────────────────────────────────────────────
      let expertCount = await strapi.documents('api::expert.expert').count({});
      if (expertCount < 3) {
        const experts = [{ fullName: 'Me. Koffi Kouamé', titleRole: 'Avocat à la cour' }, { fullName: 'Dr. Aminata Touré', titleRole: 'Consultante CNPS' }];
        for (const ex of experts) await strapi.documents('api::expert.expert').create({ data: { ...ex, publishedAt: new Date() }, status: 'published' });
      }

      console.log('✅ HIERARCHICAL Seeding (Domaine > Document > Ressource) completed successfully!');
    }
  },
};
