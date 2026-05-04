import type { Core } from '@strapi/strapi';

export default {
  register(/* { strapi }: { strapi: Core.Strapi } */) {},

  async bootstrap({ strapi }: { strapi: Core.Strapi }) {
    const s = strapi as any;

    // ── 0. AUTO-GRANT PUBLIC PERMISSIONS ───────────────────────────
    try {
      const publicRole = await s.db.query('plugin::users-permissions.role').findOne({
        where: { type: 'public' }
      });

      if (publicRole) {
        console.log('🛡️  Ensuring Public API Permissions...');
        const permissions = [
          { action: 'api::domain.domain.find' }, { action: 'api::domain.domain.findOne' },
          { action: 'api::category.category.find' }, { action: 'api::category.category.findOne' },
          { action: 'api::resource.resource.find' }, { action: 'api::resource.resource.findOne' },
          { action: 'api::legal-document.legal-document.find' }, { action: 'api::legal-document.legal-document.findOne' },
          { action: 'api::legal-article.legal-article.find' }, { action: 'api::legal-article.legal-article.findOne' },
          { action: 'api::document-node.document-node.find' }, { action: 'api::document-node.document-node.findOne' },
          { action: 'api::new.new.find' }, { action: 'api::new.new.findOne' },
          { action: 'api::analysis.analysis.find' }, { action: 'api::analysis.analysis.findOne' },
          { action: 'api::expert.expert.find' }, { action: 'api::expert.expert.findOne' },
          { action: 'api::notification.notification.find' }, { action: 'api::notification.notification.update' }
        ];

        for (const perm of permissions) {
          const action = perm.action;
          const existing = await s.db.query('plugin::users-permissions.permission').findOne({
            where: { action, role: publicRole.id }
          });
          if (!existing) {
            await s.db.query('plugin::users-permissions.permission').create({
              data: { action, role: publicRole.id }
            });
          }
        }
      }
    } catch (err) {
      console.error('❌ Failed to set permissions:', err);
    }

    // ── 1. COMPREHENSIVE SEEDING (SEED=true) ─────────────────────────
    if (process.env.SEED === 'true') {
      try {
        console.log('🚀 Starting MASSIVE SEEDING process with authentic Ivorian data...');
        
        // Clean up
        const collectionsToClean = [
          'api::domain.domain', 'api::category.category', 'api::legal-document.legal-document',
          'api::resource.resource', 'api::analysis.analysis', 'api::notification.notification',
          'api::document-node.document-node', 'api::legal-article.legal-article', 'api::new.new',
          'api::expert.expert'
        ];

        for (const uid of collectionsToClean) {
          if (s.contentType(uid)) {
            await s.db.query(uid).deleteMany({});
          }
        }

        // --- SEED DOMAINS ---
        if (s.contentType('api::domain.domain')) {
          const domains = [
            { name: "Droit du Travail", slugId: "travail", icon: "bookOpen", color: "#D4AF37" },
            { name: "Droit Civil", slugId: "civil", icon: "users", color: "#059669" },
            { name: "Droit Pénal", slugId: "penal", icon: "scale", color: "#B91C1C" },
            { name: "Droit Foncier et Urbanisme", slugId: "foncier", icon: "home", color: "#8B572A" },
            { name: "Droit Fiscal", slugId: "fiscal", icon: "calculator", color: "#B91C1C" },
            { name: "Droit des Affaires (OHADA)", slugId: "ohada", icon: "briefcase", color: "#1E3A8A" },
            { name: "Droit de la Famille", slugId: "famille", icon: "heart", color: "#DB2777" }
          ];
          const domainMap: any = {};
          for (const d of domains) {
            const created = await s.documents('api::domain.domain').create({
              data: { ...d, description: `Expertise complète en ${d.name} en Côte d'Ivoire.`, publishedAt: new Date() },
              status: 'published'
            });
            domainMap[d.slugId] = created.documentId;
          }

          // --- SEED LEGAL DOCUMENTS ---
          if (s.contentType('api::legal-document.legal-document')) {
            const docs = [
              { title: "Code du Travail 2015", type: "CODE", officialSource: "Loi n° 2015-532", domain: "travail" },
              { title: "Loi de Finances 2025", type: "LAW", officialSource: "Loi n° 2024-1109", domain: "fiscal" },
              { title: "Code de l'Urbanisme", type: "CODE", officialSource: "Loi n° 2020-624", domain: "foncier" },
              { title: "Code Civil (Famille)", type: "CODE", officialSource: "Loi n° 2019-570", domain: "famille" }
            ];
            
            for (const d of docs) {
              const doc = await s.documents('api::legal-document.legal-document').create({
                data: { title: d.title, type: d.type, officialSource: d.officialSource, domain: domainMap[d.domain], publishedAt: new Date() },
                status: 'published'
              });

              // --- SEED STRUCTURE (Sommaire) ---
              if (s.contentType('api::document-node.document-node')) {
                const node = await s.documents('api::document-node.document-node').create({
                  data: { title: "LIVRE PREMIER : Dispositions Générales", levelType: "LIVRE", orderIndex: 1, legal_document: doc.documentId, publishedAt: new Date() },
                  status: 'published'
                });

                // --- SEED ARTICLES ---
                if (s.contentType('api::legal-article.legal-article')) {
                  await s.documents('api::legal-article.legal-article').create({
                    data: { 
                      number: "Article 1", 
                      content: "<p>Le présent code est applicable sur tout le territoire de la République de Côte d'Ivoire...</p>", 
                      document_node: node.documentId, 
                      legal_document: doc.documentId, 
                      publishedAt: new Date() 
                    },
                    status: 'published'
                  });
                }
              }

              // --- SEED RESOURCES ---
              if (s.contentType('api::resource.resource')) {
                await s.documents('api::resource.resource').create({
                  data: { title: `Guide: ${d.title}`, type: "guides", accessType: "free", author: "Socialeg", reader_document: doc.documentId, publishedAt: new Date() },
                  status: 'published'
                });
              }
            }
          }
        }

        // --- SEED CATEGORIES (Type de Contenu) ---
        const categoryMap: any = {};
        if (s.contentType('api::category.category')) {
          const categories = [
            { name: "Note de Doctrine" },
            { name: "Analyse de Jurisprudence" },
            { name: "Guide Pratique" },
            { name: "Flash Info Juridique" }
          ];
          for (const cat of categories) {
            const created = await s.documents('api::category.category').create({
              data: { ...cat, publishedAt: new Date() },
              status: 'published'
            });
            categoryMap[cat.name] = created.documentId;
          }
        }

        // --- SEED EXPERTS (Auteurs) ---
        const expertMap: any = {};
        if (s.contentType('api::expert.expert')) {
          const experts = [
            { fullName: "Maître Mamadou Koné", profession: "Avocat à la Cour", bio: "Expert en droit du travail et contentieux social." },
            { fullName: "Pr. Alice Ouattara", profession: "Professeur de Droit", bio: "Spécialiste du droit civil et de la famille." },
            { fullName: "Dr. Jean-Pierre Kouassi", profession: "Juriste Conseil", bio: "Expert en droit des affaires et OHADA." }
          ];
          for (const exp of experts) {
            const created = await s.documents('api::expert.expert').create({
              data: { ...exp, publishedAt: new Date() },
              status: 'published'
            });
            expertMap[exp.fullName] = created.documentId;
          }
        }

        // --- SEED ANALYSES ---
        if (s.contentType('api::analysis.analysis')) {
          const analyses = [
            { 
              title: "Impact de la réforme du Code du Travail", 
              excerpt: "Une analyse détaillée des changements majeurs pour les employeurs.",
              category: categoryMap["Note de Doctrine"],
              expert: expertMap["Maître Mamadou Koné"]
            },
            { 
              title: "Jurisprudence : Le divorce par consentement mutuel", 
              excerpt: "Décryptage des dernières décisions de la Cour de Cassation.",
              category: categoryMap["Analyse de Jurisprudence"],
              expert: expertMap["Pr. Alice Ouattara"]
            }
          ];
          for (const ana of analyses) {
            await s.documents('api::analysis.analysis').create({
              data: { ...ana, content: [{ type: 'paragraph', children: [{ type: 'text', text: "Contenu détaillé de l'analyse juridique..." }] }], publishedAt: new Date() },
              status: 'published'
            });
          }
        }

        // --- SEED NEWS ---
        if (s.contentType('api::new.new')) {
          const news = [
            "Réforme du Code du Travail : ce qu'il faut retenir", "Loi de Finances 2025 : les nouvelles taxes", 
            "ACD : la procédure simplifiée par le Gouvernement", "Droits des femmes : focus sur le nouveau Code Civil"
          ];
          for (const title of news) {
            await s.documents('api::new.new').create({
              data: { title, excerpt: "Résumé de l'actualité juridique importante en Côte d'Ivoire.", category: "Législation", publishedAt: new Date() },
              status: 'published'
            });
          }
        }

        // --- SEED NOTIFICATIONS ---
        if (s.contentType('api::notification.notification')) {
          const notifs = ["FLASH INFO : Loi de Finances 2025 publiée", "ALERTE : Modification du Code Électoral"];
          for (const title of notifs) {
            await s.documents('api::notification.notification').create({
              data: { title, message: "Actualité officielle de Côte d'Ivoire.", type: "info", publishedAt: new Date() },
              status: 'published'
            });
          }
        }

        console.log('✅ MASSIVE SEEDING completed successfully!');
      } catch (err) {
        console.error('❌ Massive seeding failed:', err);
      }
    }
  },
};
