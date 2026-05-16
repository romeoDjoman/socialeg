import type { Core } from '@strapi/strapi';

export default {
  register(/* { strapi }: { strapi: Core.Strapi } */) {},

  async bootstrap({ strapi }: { strapi: Core.Strapi }) {
    const s = strapi as any;

    // ── 0. AUTO-GRANT PUBLIC PERMISSIONS ───────────────────────────
    try {
      const rolesToUpdate = ['public', 'authenticated'];
      
      for (const roleType of rolesToUpdate) {
        const role = await s.db.query('plugin::users-permissions.role').findOne({
          where: { type: roleType }
        });

        if (role) {
          console.log(`🛡️  Ensuring ${roleType} API Permissions for Socialeg...`);
          const publicPermissions = [
            { action: 'api::domain.domain.find' }, { action: 'api::domain.domain.findOne' },
            { action: 'api::category.category.find' }, { action: 'api::category.category.findOne' },
            { action: 'api::resource.resource.find' }, { action: 'api::resource.resource.findOne' },
            { action: 'api::legal-document.legal-document.find' }, { action: 'api::legal-document.legal-document.findOne' },
            { action: 'api::legal-article.legal-article.find' }, { action: 'api::legal-article.legal-article.findOne' },
            { action: 'api::document-node.document-node.find' }, { action: 'api::document-node.document-node.findOne' },
            { action: 'api::new.new.find' }, { action: 'api::new.new.findOne' },
            { action: 'api::analysis.analysis.find' }, { action: 'api::analysis.analysis.findOne' },
            { action: 'api::expert.expert.find' }, { action: 'api::expert.expert.findOne' },
          ];
          const authenticatedPermissions = [
            ...publicPermissions,
            { action: 'api::notification.notification.find' }, { action: 'api::notification.notification.update' },
            { action: 'api::payment.payment.initiate' }, { action: 'api::payment.payment.cinetpayWebhook' }, { action: 'api::payment.payment.stripeWebhook' },
            { action: 'api::subscription.subscription.find' }, { action: 'api::subscription.subscription.findOne' }, { action: 'api::subscription.subscription.createSubscription' }, { action: 'api::subscription.subscription.verifyPayment' },
            { action: 'api::user-profile.user-profile.getMe' }, { action: 'api::user-profile.user-profile.updateMe' },
            // Standard Strapi users/me endpoint — required for subscription status polling
            { action: 'plugin::users-permissions.user.me' },
          ];
          const permissions = roleType === 'authenticated' ? authenticatedPermissions : publicPermissions;

          for (const perm of permissions) {
            const action = perm.action;
            const existing = await s.db.query('plugin::users-permissions.permission').findOne({
              where: { action, role: role.id }
            });
            if (!existing) {
              await s.db.query('plugin::users-permissions.permission').create({
                data: { action, role: role.id }
              });
            }
          }
        }
      }
    } catch (err) {
      console.error('❌ Failed to set permissions:', err);
    }

    // ── 0.5 ENABLE EMAIL CONFIRMATION & SET PREMIUM TEMPLATE ───────────────────────────
    try {
      const pluginStore = s.store({ type: 'plugin', name: 'users-permissions' });
      const advancedSettings = await pluginStore.get({ key: 'advanced' });
      
      await pluginStore.set({
        key: 'advanced',
        value: {
          ...advancedSettings,
          email_confirmation: true,
          email_confirmation_redirection: 'http://localhost:1338/', // Redirect to home page instead of looping back
          email_reset_password: 'http://localhost:1338/api/auth/reset-password', // The endpoint to handle reset
        },
      });
      
      const emailSettings = await pluginStore.get({ key: 'email' });
      const confirmationTemplate = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <style>
    body { font-family: 'Inter', Helvetica, Arial, sans-serif; background-color: #F8FAFC; margin: 0; padding: 0; }
    .container { max-width: 600px; margin: 40px auto; background: #ffffff; border-radius: 16px; overflow: hidden; box-shadow: 0 4px 24px rgba(0,0,0,0.06); }
    .header { background-color: #0F3D2E; padding: 40px 20px; text-align: center; }
    .header h1 { color: #ffffff; margin: 0; font-size: 32px; font-weight: 800; letter-spacing: 0.5px; }
    .header p { color: #A7F3D0; margin: 8px 0 0 0; font-size: 15px; font-weight: 500; }
    .content { padding: 48px 40px; color: #334155; line-height: 1.6; }
    .content h2 { color: #0F3D2E; font-size: 24px; margin-top: 0; font-weight: 700; }
    .button-container { text-align: center; margin: 40px 0; }
    .button { display: inline-block; padding: 16px 36px; background-color: #0F3D2E; color: #ffffff !important; text-decoration: none; border-radius: 12px; font-weight: 600; font-size: 16px; box-shadow: 0 4px 12px rgba(15, 61, 46, 0.2); transition: all 0.2s ease; }
    .footer { background-color: #F1F5F9; padding: 24px; text-align: center; font-size: 13px; color: #64748B; border-top: 1px solid #E2E8F0; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>Socialeg</h1>
      <p>La plateforme juridique de référence en Côte d'Ivoire</p>
    </div>
    <div class="content">
      <h2>Bienvenue à bord !</h2>
      <p>Bonjour,</p>
      <p>Merci d'avoir rejoint <strong>Socialeg</strong>. Afin de garantir la sécurité de vos données et d'activer pleinement votre profil, veuillez confirmer votre adresse e-mail en cliquant sur le bouton ci-dessous.</p>
      
      <div class="button-container">
        <a href="<%= URL %>?confirmation=<%= CODE %>" class="button">Activer mon compte</a>
      </div>
      
      <p style="font-size: 14px; color: #64748B; margin-top: 32px;">Si le bouton ne fonctionne pas, copiez ce lien sécurisé dans votre navigateur :</p>
      <p style="font-size: 13px; word-break: break-all; background: #F8FAFC; padding: 12px; border-radius: 8px; border: 1px solid #E2E8F0; color: #475569;">
        <%= URL %>?confirmation=<%= CODE %>
      </p>
    </div>
    <div class="footer">
      <p>Cet e-mail est généré automatiquement. Merci de ne pas y répondre.</p>
      <p>&copy; 2026 Socialeg. Tous droits réservés.</p>
    </div>
  </div>
</body>
</html>
      `;

      const resetPasswordTemplate = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <style>
    body { font-family: 'Inter', Helvetica, Arial, sans-serif; background-color: #F8FAFC; margin: 0; padding: 0; }
    .container { max-width: 600px; margin: 40px auto; background: #ffffff; border-radius: 16px; overflow: hidden; box-shadow: 0 4px 24px rgba(0,0,0,0.06); }
    .header { background-color: #0F3D2E; padding: 40px 20px; text-align: center; }
    .header h1 { color: #ffffff; margin: 0; font-size: 32px; font-weight: 800; letter-spacing: 0.5px; }
    .header p { color: #A7F3D0; margin: 8px 0 0 0; font-size: 15px; font-weight: 500; }
    .content { padding: 48px 40px; color: #334155; line-height: 1.6; }
    .content h2 { color: #0F3D2E; font-size: 24px; margin-top: 0; font-weight: 700; }
    .code-box { background: #F1F5F9; border: 2px dashed #CBD5E1; border-radius: 12px; padding: 20px; text-align: center; margin: 32px 0; word-break: break-all; }
    .code { font-family: 'Courier New', monospace; font-size: 20px; font-weight: 800; color: #0F3D2E; letter-spacing: 1px; line-height: 1.4; }
    .button-container { text-align: center; margin: 32px 0; }
    .button { display: inline-block; padding: 14px 28px; background-color: #0F3D2E; color: #ffffff !important; text-decoration: none; border-radius: 10px; font-weight: 600; font-size: 15px; }
    .footer { background-color: #F1F5F9; padding: 24px; text-align: center; font-size: 13px; color: #64748B; border-top: 1px solid #E2E8F0; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>Socialeg</h1>
      <p>La plateforme juridique de référence en Côte d'Ivoire</p>
    </div>
    <div class="content">
      <h2>Réinitialisation de mot de passe</h2>
      <p>Bonjour,</p>
      <p>Utilisez le code de sécurité ci-dessous dans l'application <strong>Socialeg</strong> pour réinitialiser votre mot de passe :</p>
      
      <div class="code-box">
        <div class="code"><%= TOKEN %></div>
      </div>
      
      <p style="font-size: 14px; color: #64748B;">Copiez ce code et collez-le dans l'écran de réinitialisation de l'application.</p>
      
      <div class="button-container">
        <p style="font-size: 13px; color: #94A3B8; margin-bottom: 12px;">Ou cliquez sur le bouton si vous êtes sur mobile :</p>
        <a href="<%= URL %>?code=<%= TOKEN %>" class="button">Ouvrir l'application</a>
      </div>
    </div>
    <div class="footer">
      <p>Cet e-mail est généré automatiquement. Merci de ne pas y répondre.</p>
      <p>&copy; 2026 Socialeg. Tous droits réservés.</p>
    </div>
  </div>
</body>
</html>
      `;

      if (emailSettings) {
        await pluginStore.set({
          key: 'email',
          value: {
            ...emailSettings,
            email_confirmation: {
              ...emailSettings.email_confirmation,
              options: {
                from: { name: 'Socialeg', email: 'no-reply@socialeg.com' },
                response_email: 'contact@socialeg.com',
                object: 'Confirmation de votre inscription - Socialeg',
                message: confirmationTemplate,
              },
            },
            reset_password: {
              ...emailSettings.reset_password,
              options: {
                from: { name: 'Socialeg', email: 'no-reply@socialeg.com' },
                response_email: 'contact@socialeg.com',
                object: 'Réinitialisation de votre mot de passe - Socialeg',
                message: resetPasswordTemplate,
              },
            },
          },
        });
      }
      console.log('📧 Email system (Confirmation & Reset) active in Strapi settings.');
    } catch (err) {
      console.error('❌ Failed to configure email templates:', err);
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


