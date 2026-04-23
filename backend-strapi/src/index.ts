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
          { action: 'api::notification.notification.update' }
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
