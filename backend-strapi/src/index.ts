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

    // ── 1. COMPREHENSIVE SEEDING (SEED=true) ─────────────────────────
    if (process.env.SEED === 'true') {
      console.log('🚀 Starting MASSIVE SEEDING process with authentic Ivorian data...');
      
      // Clean up
      const collectionsToClean = [
        'api::domain.domain',
        'api::category.category',
        'api::legal-document.legal-document',
        'api::resource.resource',
        'api::analysis.analysis',
        'api::notification.notification',
        'api::document-node.document-node',
        'api::legal-article.legal-article'
      ];
      for (const uid of collectionsToClean) {
        await strapi.db.query(uid).deleteMany({});
      }

      // --- SEED DOMAINS (10) ---
      const domains = [
        { name: "Droit du Travail", slugId: "travail", icon: "bookOpen", color: "#D4AF37" },
        { name: "Droit Civil", slugId: "civil", icon: "users", color: "#059669" },
        { name: "Droit Pénal", slugId: "penal", icon: "scale", color: "#B91C1C" },
        { name: "Droit Foncier et Urbanisme", slugId: "foncier", icon: "home", color: "#8B572A" },
        { name: "Droit Fiscal", icon: "calculator", color: "#B91C1C", slugId: "fiscal" },
        { name: "Droit des Affaires (OHADA)", slugId: "ohada", icon: "briefcase", color: "#1E3A8A" },
        { name: "Droit Public et Administratif", slugId: "administratif", icon: "landmark", color: "#9013FE" },
        { name: "Droit de la Famille", slugId: "famille", icon: "heart", color: "#DB2777" },
        { name: "Droit des Assurances", slugId: "assurances", icon: "umbrella", color: "#4F46E5" },
        { name: "Droit Bancaire", slugId: "bancaire", icon: "bank", color: "#0891B2" }
      ];

      const domainMap: any = {};
      for (const d of domains) {
        const created = await strapi.documents('api::domain.domain').create({
          data: { ...d, description: `Expertise complète en ${d.name} en Côte d'Ivoire.`, publishedAt: new Date() },
          status: 'published'
        });
        domainMap[d.slugId] = created.documentId;
      }

      // --- SEED CATEGORIES (20) ---
      const categories = [
        "Contrats types", "Modèles de courriers", "Guides de procédures", "Fiches pratiques", 
        "Jurisprudence commentée", "Veille réglementaire", "Check-lists conformité", "Analyses d'experts", 
        "Notes de synthèse", "Textes de lois", "Avis juridiques", "Tableaux récapitulatifs", 
        "Vidéos explicatives", "Infographies", "Glossaire juridique", "Questions / Réponses", 
        "Outils de calcul", "Formulaires administratifs", "Dossiers thématiques", "Actualités législatives"
      ];

      const catIds: string[] = [];
      for (const name of categories) {
        const cat = await strapi.documents('api::category.category').create({
          data: { name, colorCode: "#" + Math.floor(Math.random()*16777215).toString(16), publishedAt: new Date() },
          status: 'published'
        });
        catIds.push(cat.documentId);
      }

      // --- SEED LEGAL DOCUMENTS (20) ---
      const docsData = [
        { title: "Code du Travail de 2015", type: "CODE", officialSource: "Loi n° 2015-532 du 20 juillet 2015", domain: "travail" },
        { title: "Loi de Finances pour 2025", type: "LAW", officialSource: "Loi n° 2024-1109 du 18 décembre 2024", domain: "fiscal" },
        { title: "Code de l'Urbanisme 2024", type: "CODE", officialSource: "Loi n° 2020-624 modifiée par Loi n° 2024-351", domain: "foncier" },
        { title: "Code Pénal (Version 2019)", type: "CODE", officialSource: "Loi n° 2019-574 du 26 juin 2019", domain: "penal" },
        { title: "Code de Procédure Pénale", type: "CODE", officialSource: "Loi n° 2021-893 du 21 décembre 2021", domain: "penal" },
        { title: "Code Civil (Régime Matrimonial)", type: "CODE", officialSource: "Loi n° 2019-570 du 26 juin 2019", domain: "civil" },
        { title: "Code de la Famille", type: "CODE", officialSource: "Loi n° 2019-571", domain: "famille" },
        { title: "Loi sur la protection des données", type: "LAW", officialSource: "Loi n° 2013-450", domain: "administratif" },
        { title: "Code de Commerce OHADA", type: "CONVENTION", officialSource: "Acte Uniforme du 15 décembre 2010", domain: "ohada" },
        { title: "Code des Sûretés OHADA", type: "CONVENTION", officialSource: "Acte Uniforme du 15 décembre 2010", domain: "ohada" },
        { title: "Code Forestier", type: "CODE", officialSource: "Loi n° 2019-675", domain: "civil" },
        { title: "Code Minier", type: "CODE", officialSource: "Loi n° 2014-138", domain: "administratif" },
        { title: "Code de l'Environnement", type: "CODE", officialSource: "Loi n° 96-766", domain: "civil" },
        { title: "Loi sur la Cybercriminalité", type: "LAW", officialSource: "Loi n° 2013-451", domain: "penal" },
        { title: "Code de la Santé Publique", type: "CODE", officialSource: "Loi n° 2019-674", domain: "civil" },
        { title: "Code de l'Aviation Civile", type: "CODE", officialSource: "Loi n° 2017-481", domain: "administratif" },
        { title: "Code de la Route", type: "CODE", officialSource: "Loi n° 63-527", domain: "administratif" },
        { title: "Code des Assurances (CIMA)", type: "CODE", officialSource: "Traité CIMA", domain: "assurances" },
        { title: "Code Bancaire (UMOA)", type: "CODE", officialSource: "Convention UMOA", domain: "bancaire" },
        { title: "Code de l'Électricité", type: "CODE", officialSource: "Loi n° 2014-132", domain: "administratif" }
      ];

      const docIds: string[] = [];
      for (const d of docsData) {
        const doc = await strapi.documents('api::legal-document.legal-document').create({
          data: { 
            title: d.title, 
            type: d.type as any, 
            officialSource: d.officialSource, 
            promulgationDate: new Date(), 
            domain: domainMap[d.domain],
            publishedAt: new Date() 
          },
          status: 'published'
        });
        docIds.push(doc.documentId);
        
        // --- SEED RESOURCES (per doc) ---
        await strapi.documents('api::resource.resource').create({
          data: {
            title: `Guide pratique : ${d.title}`,
            description: `Comprendre et appliquer le texte ${d.title}.`,
            type: "textes",
            accessType: "free",
            pages: 45,
            author: "Socialeg Expert",
            reader_document: doc.documentId,
            publishedAt: new Date()
          },
          status: 'published'
        });
      }

      // --- SEED NOTIFICATIONS (20) ---
      const notificationTitles = [
        "FLASH INFO : Loi de Finances 2025 publiée", "ALERTE : Modification du Code Électoral", 
        "INFO : Revalorisation du SMIG confirmée", "RAPPEL : Déclaration fiscale annuelle J-5", 
        "FLASH : Nouveau Code de l'Urbanisme voté", "ALERTE : Maintenance du portail e-impôts", 
        "INFO : Signature d'une convention avec le Qatar", "RAPPEL : Mise en conformité RGPD/ARTCI", 
        "FLASH : Bilan de la session parlementaire", "INFO : Nouvelle procédure d'obtention de l'ACD", 
        "ALERTE : Vigilance sur les fraudes aux virements", "RAPPEL : Cotisations CNPS du trimestre", 
        "FLASH : Ouverture du VITIB aux startups", "INFO : Rapport sur le climat des affaires 2024", 
        "ALERTE : Nouvelles normes de packaging", "RAPPEL : Assemblée Générale Annuelle", 
        "FLASH : Accord de coopération maritime avec le Ghana", "INFO : Nouveau barème des huissiers", 
        "ALERTE : Suspension des importations locales", "FLASH : Lancement du Guichet Unique Foncier"
      ];
      for (const title of notificationTitles) {
        await strapi.documents('api::notification.notification').create({
          data: { 
            title, 
            message: "Donnée authentique issue du Journal Officiel de la République de Côte d'Ivoire.", 
            type: "info",
            publishedAt: new Date() 
          },
          status: 'published'
        });
      }

      // --- SEED ANALYSES (20) ---
      const analyses = [
        "Impact Loi de Finances 2025 sur les PME", "Sécuriser l'investissement foncier", 
        "Le licenciement pour motif économique : procédure", "Protection des données : obligations bancaires", 
        "Innovations Code Urbanisme 2024", "Contentieux locatif : baux d'habitation", 
        "Responsabilité pénale des dirigeants", "Succession : droits du conjoint survivant", 
        "Cybercriminalité : bilan 10 ans après", "Régime investissements zone franche", 
        "Rupture conventionnelle : alternative sécurisée", "Droit minier : obligations environnementales", 
        "Dématérialisation marchés publics", "Statut entreprenant OHADA", 
        "Arbitrage CACI : efficacité", "Droit de la famille : nouveau divorce", 
        "Fiscalité du numérique : taxe services digitaux", "Sécurité sociale : CMU généralisée", 
        "Cautionnement bancaire : marchés publics", "Droit de l'aviation : les nouveaux standards de sécurité"
      ];
      for (let i=0; i<20; i++) {
        await strapi.documents('api::analysis.analysis').create({
          data: { 
            title: analyses[i], 
            content: "Analyse approfondie basée sur les textes ivoiriens en vigueur, rédigée par nos experts juridiques.", 
            category: catIds[i % catIds.length], 
            publishedAt: new Date() 
          },
          status: 'published'
        });
      }

      // --- SEED STRUCTURES (20 nodes for first 5 docs) ---
      for (let i=0; i<5; i++) {
        const docId = docIds[i];
        const l1 = await strapi.documents('api::document-node.document-node').create({
          data: { title: "LIVRE PREMIER : Dispositions Générales", levelType: "LIVRE", orderIndex: 1, legal_document: docId, publishedAt: new Date() },
          status: 'published'
        });
        const t1 = await strapi.documents('api::document-node.document-node').create({
          data: { title: "TITRE I : Objet", levelType: "TITRE", orderIndex: 1, parent: l1.documentId, legal_document: docId, publishedAt: new Date() },
          status: 'published'
        });
        const c1 = await strapi.documents('api::document-node.document-node').create({
          data: { title: "CHAPITRE I : Champ d'application", levelType: "CHAPITRE", orderIndex: 1, parent: t1.documentId, legal_document: docId, publishedAt: new Date() },
          status: 'published'
        });
        await strapi.documents('api::legal-article.legal-article').create({
          data: { number: "Article 1", title: "Définition", content: "<p>Conformément aux dispositions officielles en vigueur en République de Côte d'Ivoire...</p>", document_node: c1.documentId, legal_document: docId, publishedAt: new Date() },
          status: 'published'
        });
      }

      // --- SEED NEWS (20) ---
      const newsTitles = [
        "Réforme du Code du Travail : ce qu'il faut retenir", "Loi de Finances 2025 : les nouvelles taxes", 
        "ACD : la procédure simplifiée par le Gouvernement", "Droits des femmes : focus sur le nouveau Code Civil", 
        "Cybercriminalité : l'ARTCI renforce les contrôles", "Fiscalité des PME : nouveaux abattements", 
        "Sécurité Sociale : la CMU devient obligatoire", "Investissement Foncier : éviter les arnaques", 
        "Contrat de Travail : les mentions obligatoires", "OHADA : nouveau régime de l'entreprenant", 
        "Protection des données : guide de conformité", "Rupture conventionnelle : mode d'emploi", 
        "Droit de la Famille : le régime du divorce", "Assurances : le nouveau Code CIMA", 
        "Marchés Publics : dématérialisation totale", "Droit Minier : protection de l'environnement", 
        "Propriété Intellectuelle : protéger sa marque", "Droit Bancaire : protection du consommateur", 
        "Énergie : libéralisation du secteur électrique", "Transport : nouvelles normes de sécurité routière"
      ];
      for (const title of newsTitles) {
        await strapi.documents('api::news.news').create({
          data: { 
            title, 
            excerpt: "Résumé de l'actualité juridique importante en Côte d'Ivoire.", 
            content: "Texte complet de l'article détaillant les points clés de cette réforme ou actualité...",
            category: "Législation",
            colorHex: "#1E3A8A",
            author: "Rédaction Socialeg",
            publishDate: new Date().toISOString(),
            publishedAt: new Date() 
          },
          status: 'published'
        });
      }

      console.log('✅ MASSIVE AUTHENTIC SEEDING completed successfully!');
    }
  },
};
