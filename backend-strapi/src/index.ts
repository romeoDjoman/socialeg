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
        console.log('🛡️  Ensuring Public API Permissions for Socialeg...');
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

    // ── 0.5 ENABLE EMAIL CONFIRMATION ───────────────────────────
    try {
      const pluginStore = s.store({ type: 'plugin', name: 'users-permissions' });
      const advancedSettings = await pluginStore.get({ key: 'advanced' });
      
      await pluginStore.set({
        key: 'advanced',
        value: {
          ...advancedSettings,
          email_confirmation: true,
          email_confirmation_redirection: 'http://localhost:1338/api/auth/email-confirmation', // Fallback
        },
      });
      console.log('📧 Email Confirmation system active in Strapi settings.');
    } catch (err) {
      console.error('❌ Failed to enable email confirmation:', err);
    }

    // ── 1. SPECIALIZED AUTHENTIC SEEDING (SEED=true) ─────────────────────────
    if (process.env.SEED === 'true') {
      try {
        console.log('🚀 REPOPULATING STRAPI: Specialized focus on Labor Law & Social Security (Côte d\'Ivoire)');
        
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

        // --- 1.1 DOMAINS (Strictly 2) ---
        const domains = [
          { name: "Droit du Travail", slugId: "travail", icon: "briefcase", color: "#0F3D2E", description: "Cadre légal des relations individuelles et collectives de travail (Code du Travail 2015)." },
          { name: "Prévoyance Sociale", slugId: "prevoyance", icon: "shield-check", color: "#0F3D2E", description: "Régime de sécurité sociale, retraites et accidents du travail (Loi n° 99-477)." }
        ];

        const domainMap: any = {};
        for (const d of domains) {
          const created = await s.documents('api::domain.domain').create({
            data: { ...d, publishedAt: new Date() },
            status: 'published'
          });
          domainMap[d.slugId] = created.documentId;
        }

        // --- 1.2 EXPERTS ---
        const experts = [
          { fullName: "Me Konan Kouamé", profession: "Consultant Expert en Droit Social", bio: "Ancien inspecteur du travail, spécialiste des contentieux liés aux licenciements." },
          { fullName: "Dr. Alassane Diallo", profession: "Spécialiste Sécurité Sociale", bio: "Expert en systèmes de prévoyance sociale et régimes de retraite CNPS." }
        ];

        const expertMap: any = {};
        for (const e of experts) {
          const created = await s.documents('api::expert.expert').create({
            data: { ...e, publishedAt: new Date() },
            status: 'published'
          });
          expertMap[e.fullName] = created.documentId;
        }

        // --- 1.3 CATEGORIES ---
        const categories = [
          { name: "Fiche Pratique" }, { name: "Analyse Juridique" }, { name: "Modèle de Document" }, { name: "Guide Simplifié" }
        ];
        const categoryMap: any = {};
        for (const cat of categories) {
          const created = await s.documents('api::category.category').create({
            data: { ...cat, publishedAt: new Date() },
            status: 'published'
          });
          categoryMap[cat.name] = created.documentId;
        }

        // --- 1.4 LEGAL DOCUMENTS ---
        
        // 1.4.1 CODE DU TRAVAIL
        const laborCode = await s.documents('api::legal-document.legal-document').create({
          data: { 
            title: "Code du Travail (2015)", type: "CODE", officialSource: "Loi n° 2015-532 du 20 juillet 2015", 
            domain: domainMap["travail"], isPremium: true, publishedAt: new Date() 
          },
          status: 'published'
        });

        const livreLabor1 = await s.documents('api::document-node.document-node').create({
          data: { title: "LIVRE I : DES DISPOSITIONS GÉNÉRALES", levelType: "LIVRE", orderIndex: 1, legal_document: laborCode.documentId, publishedAt: new Date() },
          status: 'published'
        });

        const titreLabor1 = await s.documents('api::document-node.document-node').create({
          data: { title: "TITRE I : CHAMP D'APPLICATION ET DÉFINITIONS", levelType: "TITRE", orderIndex: 1, parentNodeId: livreLabor1.documentId, legal_document: laborCode.documentId, publishedAt: new Date() },
          status: 'published'
        });

        const articlesLabor = [
          { 
            number: "Article 1", 
            content: [{ type: 'paragraph', children: [{ type: 'text', text: "Le présent code est applicable sur tout le territoire de la République de Côte d'Ivoire. Il régit les rapports entre les employeurs et les travailleurs." }] }], 
            node: titreLabor1.documentId 
          },
          { 
            number: "Article 14.1", 
            content: [{ type: 'paragraph', children: [{ type: 'text', text: "Le contrat de travail est la convention par laquelle une personne physique s'engage à mettre son activité professionnelle, moyennant rémunération, sous la direction et l'autorité d'une autre personne physique ou morale." }] }], 
            node: titreLabor1.documentId 
          }
        ];

        for (const art of articlesLabor) {
          await s.documents('api::legal-article.legal-article').create({
            data: { ...art, document_node: art.node, legal_document: laborCode.documentId, status: "PUBLISHED", publishedAt: new Date() },
            status: 'published'
          });
        }

        // 1.4.2 CODE DE PRÉVOYANCE SOCIALE
        const socialCode = await s.documents('api::legal-document.legal-document').create({
          data: { 
            title: "Code de Prévoyance Sociale", type: "CODE", officialSource: "Loi n° 99-477 du 2 août 1999", 
            domain: domainMap["prevoyance"], isPremium: true, publishedAt: new Date() 
          },
          status: 'published'
        });

        const livreSocial1 = await s.documents('api::document-node.document-node').create({
          data: { title: "LIVRE I : ORGANISATION ET GESTION", levelType: "LIVRE", orderIndex: 1, legal_document: socialCode.documentId, publishedAt: new Date() },
          status: 'published'
        });

        const articlesSocial = [
          { 
            number: "Article 1", 
            content: [{ type: 'paragraph', children: [{ type: 'text', text: "L'institution de prévoyance sociale dénommée Caisse Nationale de Prévoyance Sociale (CNPS) est gérée par un conseil d'administration composé paritairement." }] }], 
            node: livreSocial1.documentId 
          }
        ];

        for (const art of articlesSocial) {
          await s.documents('api::legal-article.legal-article').create({
            data: { ...art, document_node: art.node, legal_document: socialCode.documentId, status: "PUBLISHED", publishedAt: new Date() },
            status: 'published'
          });
        }

        // --- 1.5 NEWS (Flexible subject) ---
        const news = [
          { title: "Nouveau SMIG : Application 2024", excerpt: "Le salaire minimum interprofessionnel garanti passe à 75.000 FCFA.", category: "Alerte Sociale" },
          { title: "Déclaration CNPS en ligne", excerpt: "La plateforme e-cnps devient obligatoire pour toutes les entreprises.", category: "Digital" }
        ];
        for (const n of news) {
          await s.documents('api::new.new').create({
            data: { ...n, content: [{ type: 'paragraph', children: [{ type: 'text', text: n.excerpt }] }], publishedAt: new Date() },
            status: 'published'
          });
        }

        // --- 1.6 ANALYSES ---
        const analyses = [
          { 
            title: "Comprendre le licenciement économique", excerpt: "Guide détaillé sur la procédure de licenciement pour motif économique en Côte d'Ivoire.", category: categoryMap["Analyse Juridique"], expert: expertMap["Me Konan Kouamé"],
            content: [
              { type: 'paragraph', children: [{ type: 'text', text: "Le licenciement économique est régi par l'article 18.9 du Code du Travail..." }] }
            ]
          }
        ];
        for (const ana of analyses) {
          await s.documents('api::analysis.analysis').create({
            data: { ...ana, status: 'PUBLISHED', publishedAt: new Date() },
            status: 'published'
          });
        }

        // --- 1.7 RESOURCES & TOOLS ---
        const resources = [
          // Contrats
          { title: "Modèle de Contrat de Travail (CDI)", description: "Modèle conforme aux exigences de l'article 14.1 du Code du Travail.", type: "Contrats", accessType: "premium", author: "Socialeg Team", publishedAt: new Date() },
          { title: "Contrat de Travail à Durée Déterminée (CDD)", description: "Modèle de CDD incluant les clauses de renouvellement légal.", type: "Contrats", accessType: "free", author: "Socialeg Team", publishedAt: new Date() },
          
          // Modèles
          { title: "Lettre de Licenciement (Procédure)", description: "Modèle de notification de licenciement avec énoncé des motifs.", type: "Modèles", accessType: "premium", author: "Me Konan Kouamé", publishedAt: new Date() },
          
          // Guides pratiques (Outils)
          { title: "Calculateur d'indemnités de licenciement", description: "Outil interactif basé sur le calcul légal (ancienneté, salaire de base, prime d'ancienneté).", type: "Guides pratiques", accessType: "free", author: "Socialeg Team", publishedAt: new Date() },
          { title: "Estimation de pension de retraite", description: "Simulez votre pension CNPS en fonction de vos 10 meilleures années.", type: "Guides pratiques", accessType: "premium", author: "Dr. Alassane Diallo", publishedAt: new Date() },
          { title: "Guide des Congés Payés", description: "Tout savoir sur le calcul des 2.2 jours par mois et la prime de congé.", type: "Guides pratiques", accessType: "free", author: "Me Konan Kouamé", publishedAt: new Date() }
        ];
        for (const res of resources) {
          await s.documents('api::resource.resource').create({
            data: res,
            status: 'published'
          });
        }

        console.log('✅ STRAPI REPOPULATED WITH AUTHENTIC SOCIAL LAW DATA!');
      } catch (err) {
        console.error('❌ Specialized seeding failed:', err);
      }
    }
  },
};


