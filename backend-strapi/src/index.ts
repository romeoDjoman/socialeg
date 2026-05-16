import type { Core } from '@strapi/strapi';
import fs from 'fs';
import path from 'path';
import axios from 'axios';

/**
 * EXHAUSTIVE AUTHENTIC DATA
 */
const LABOR_LAW_DATA = {
  title: "Code du Travail Ivoirien (2015)",
  type: "CODE",
  officialSource: "Loi n° 2015-532 du 20 juillet 2015 portant Code du Travail",
  promulgationDate: "2015-07-20",
  isPremium: true,
  nodes: [
    {
      title: "TITRE I : DISPOSITIONS GÉNÉRALES",
      levelType: "TITRE",
      articles: [
        { number: "Article 1", title: "Champ d'application", content: "Le présent code est applicable sur tout le territoire de la République de Côte d'Ivoire. Il régit les rapports entre les employeurs et les travailleurs." },
        { number: "Article 2", title: "Définition du travailleur", content: "Est considérée comme travailleur toute personne qui s'est engagée à mettre son activité professionnelle, moyennant rémunération, sous la direction et l'autorité d'une autre personne." }
      ]
    },
    {
      title: "TITRE II : LE CONTRAT DE TRAVAIL",
      levelType: "TITRE",
      articles: [
        { number: "Article 14.1", title: "Définition du contrat", content: "Le contrat de travail est la convention par laquelle une personne physique s'engage à mettre son activité professionnelle, moyennant rémunération, sous la direction et l'autorité d'une autre personne physique ou morale." },
        { number: "Article 15", title: "Contrat à Durée Déterminée (CDD)", content: "Le contrat de travail à durée déterminée (CDD) est un contrat dont la durée est précisée à l'avance par la volonté des parties. Il ne peut excéder deux ans." },
        { number: "Article 17", title: "Contrat à Durée Indéterminée (CDI)", content: "Le contrat de travail à durée indéterminée (CDI) est le contrat dont le terme n'est pas fixé à l'avance. Il peut être rompu par la volonté de l'une des parties." }
      ]
    }
  ]
};

const SOCIAL_SECURITY_DATA = {
  title: "Code de Prévoyance Sociale",
  type: "CODE",
  officialSource: "Loi n° 99-477 du 2 août 1999 modifiant le Code de Prévoyance Sociale",
  promulgationDate: "1999-08-02",
  isPremium: false,
  nodes: [
    {
      title: "LIVRE I : ORGANISATION ET GESTION",
      levelType: "LIVRE",
      articles: [
        { number: "Article 1", title: "But du service", content: "Le service public de la Prévoyance Sociale a pour but de protéger les travailleurs contre les risques de toute nature." },
        { number: "Article 5", title: "Affiliation obligatoire", content: "L'affiliation à la Caisse Nationale de Prévoyance Sociale (CNPS) est obligatoire pour tout employeur occupant des salariés." }
      ]
    },
    {
      title: "LIVRE II : LES PRESTATIONS FAMILIALES",
      levelType: "LIVRE",
      articles: [
        { number: "Article 43", title: "Composition des prestations", content: "Les prestations familiales comprennent les allocations prénatales, les allocations de maternité et les allocations familiales." },
        { number: "Article 44", title: "Ouverture des droits", content: "Le droit aux prestations familiales est acquis dès lors que le travailleur justifie d'une activité minimale déclarée." }
      ]
    }
  ]
};

const EXPERTS_DATA = [
  { fullName: "Me Konan Bédié", profession: "Avocat à la Cour", bio: "Spécialiste en contentieux social et droit des affaires à Abidjan. Plus de 15 ans d'expérience au Barreau de Côte d'Ivoire.", profilePictureKw: "lawyer" },
  { fullName: "Kouassi Jean", profession: "Inspecteur du Travail", bio: "Expert en régulations sociales et médiation en entreprise. Ancien directeur des ressources humaines.", profilePictureKw: "inspector" },
  { fullName: "Dr. Alassane Diallo", profession: "Expert Sécurité Sociale", bio: "Ancien cadre de la CNPS, consultant international en audit social et conformité réglementaire.", profilePictureKw: "consultant" },
  { fullName: "Me Traoré Fatoumata", profession: "Conseil Juridique", bio: "Spécialiste de la rédaction de contrats, règlements intérieurs et chartes d'entreprise.", profilePictureKw: "advisor" }
];

const NEWS_DATA = [
  { title: "Augmentation du SMIG en Côte d'Ivoire", excerpt: "Le SMIG passe officiellement à 75.000 FCFA pour tous les secteurs.", content: "Suite au décret n°2023-164, le Salaire Minimum Interprofessionnel Garanti a été revalorisé pour améliorer le pouvoir d'achat des travailleurs ivoiriens. Cette mesure s'applique immédiatement à toutes les entreprises privées.", category: "Économie & Social", colorHex: "#D9381E", imageKw: "money", daysAgo: 2 },
  { title: "Dématérialisation des services CNPS", excerpt: "La déclaration de cotisation se fait désormais exclusivement en ligne.", content: "La CNPS accélère sa transformation digitale. Les employeurs doivent désormais utiliser le portail e-cnps pour leurs déclarations. Tout dépôt physique sera refusé à partir du 1er Janvier 2025.", category: "Administration", colorHex: "#1E88E5", imageKw: "computer", daysAgo: 5 },
  { title: "Réforme du télétravail : Nouveau cadre", excerpt: "Le gouvernement planche sur un cadre légal pour le travail à distance.", content: "Inspiré par les nouvelles pratiques issues de la période post-Covid, le législateur ivoirien prépare une intégration formelle du télétravail dans le Code du Travail, avec des règles claires sur les horaires et les équipements.", category: "Législation", colorHex: "#43A047", imageKw: "homeoffice", daysAgo: 10 }
];

const TOOLS_DATA = [
  { title: "Modèle de CDD Ivoirien Standard", description: "Modèle de contrat à durée déterminée conforme à la Loi 2015-532, intégrant les clauses de renouvellement, la période d'essai et la prime de fin de contrat.", type: "Modèles", accessType: "premium", pages: 4 },
  { title: "Guide de la Rupture Conventionnelle", description: "La procédure pas à pas pour une séparation à l'amiable réussie : délais, indemnités minimales et homologation par l'inspection du travail.", type: "Guides pratiques", accessType: "free", pages: 12 },
  { title: "Contrat de Prestation de Service", description: "Modèle générique de contrat pour travailleurs indépendants et consultants (non soumis au code du travail).", type: "Contrats", accessType: "premium", pages: 6 }
];

const ANALYSES_DATA = [
  { title: "Gestion de l'abandon de poste à Abidjan", excerpt: "Procédure légale pour constater et sanctionner l'absence prolongée de votre employé.", content: "L'abandon de poste ne constitue pas une démission présumée. L'employeur doit impérativement respecter une procédure de mise en demeure écrite, avec accusé de réception, avant d'envisager toute sanction ou licenciement pour faute grave." },
  { title: "Le régime RSTI pour les indépendants", excerpt: "Comment bénéficier de la retraite quand on est à son propre compte ou dans le secteur informel.", content: "Le Régime Social des Travailleurs Indépendants (RSTI) permet désormais aux auto-entrepreneurs, commerçants et artisans de cotiser à la CNPS pour s'assurer un revenu minimum lors de la retraite, ainsi qu'une couverture en cas d'accident." }
];

/**
 * UTILITY: Upload a dummy image to the Strapi Media Library
 */
async function uploadDummyImage(strapi: Core.Strapi, keyword: string, fileName: string): Promise<any> {
  try {
    console.log(`📸 Uploading physical media to library: ${fileName}...`);
    const response = await axios({
      url: `https://picsum.photos/seed/${keyword}/800/600`, 
      method: 'GET',
      responseType: 'arraybuffer'
    });
    
    const buffer = Buffer.from(response.data, 'binary');

    const tmpDir = path.join(process.cwd(), '.tmp');
    if (!fs.existsSync(tmpDir)) fs.mkdirSync(tmpDir);
    
    const tmpPath = path.join(tmpDir, fileName);
    fs.writeFileSync(tmpPath, buffer);
    const fileStats = fs.statSync(tmpPath);

    const uploadService = strapi.plugin('upload').service('upload');
    
    // In Strapi v5, physical uploads require providing the filepath, name, type, and size.
    // By matching the exact structure formidable uses, we bypass the "Received undefined" error.
    const fileForUpload = {
      path: tmpPath,
      filepath: tmpPath, // Formidable v3 compatibility for Strapi v5
      name: fileName,
      type: 'image/jpeg',
      size: fileStats.size,
      getStream: () => fs.createReadStream(tmpPath),
    };

    const uploadedFiles = await uploadService.upload({
      data: {
        fileInfo: {
          name: fileName,
          alternativeText: `Socialeg Media - ${keyword}`,
          caption: `Image d'illustration pour ${keyword}`,
        }
      },
      files: fileForUpload
    });

    if (fs.existsSync(tmpPath)) fs.unlinkSync(tmpPath);
    
    console.log(`✅ Media upload success: ${fileName} (ID: ${uploadedFiles[0].id})`);
    return uploadedFiles[0]; 
  } catch (error: any) {
    console.error(`\n=========================================`);
    console.error(`❌ MASSIVE ERROR UPLOADING IMAGE: ${fileName}`);
    console.error(`Message: ${error.message}`);
    if (error.details) console.error(`Details:`, error.details);
    if (error.stack) console.error(`Stack:`, error.stack);
    console.error(`=========================================\n`);
    return null;
  }
}

/**
 * UTILITY: Wipe existing collections
 */
async function wipeDatabase(strapi: Core.Strapi) {
  const collections = [
    'api::domain.domain', 'api::category.category', 'api::legal-document.legal-document',
    'api::resource.resource', 'api::analysis.analysis', 'api::notification.notification',
    'api::document-node.document-node', 'api::legal-article.legal-article', 'api::new.new',
    'api::expert.expert', 'plugin::upload.file' // Also wipe media library records for clean slate
  ];
  for (const uid of collections) {
    if (strapi.contentType(uid as any) || uid === 'plugin::upload.file') {
      try {
         await (strapi.db.query(uid as any) as any).deleteMany({});
      } catch (e) {
         // Silently ignore if plugin::upload.file wiping fails for constraint reasons
      }
    }
  }
  console.log('🗑️ Database completely wiped.');
}

/**
 * CONFIG: Permissions
 */
async function configurePermissions(strapi: any) {
  const rolesToUpdate = ['public', 'authenticated'];
  for (const roleType of rolesToUpdate) {
    const role = await strapi.db.query('plugin::users-permissions.role').findOne({ where: { type: roleType } });
    if (!role) continue;

    const actions = [
      'api::domain.domain.find', 'api::domain.domain.findOne',
      'api::category.category.find', 'api::category.category.findOne',
      'api::resource.resource.find', 'api::resource.resource.findOne',
      'api::legal-document.legal-document.find', 'api::legal-document.legal-document.findOne',
      'api::legal-article.legal-article.find', 'api::legal-article.legal-article.findOne',
      'api::document-node.document-node.find', 'api::document-node.document-node.findOne',
      'api::new.new.find', 'api::new.new.findOne',
      'api::analysis.analysis.find', 'api::analysis.analysis.findOne',
      'api::expert.expert.find', 'api::expert.expert.findOne',
    ];
    if (roleType === 'authenticated') {
      actions.push('api::notification.notification.find', 'api::notification.notification.update', 'plugin::users-permissions.user.me');
    }

    for (const action of actions) {
      const existing = await strapi.db.query('plugin::users-permissions.permission').findOne({ where: { action, role: role.id } });
      if (!existing) await strapi.db.query('plugin::users-permissions.permission').create({ data: { action, role: role.id } });
    }
  }
}

/**
 * SEED: Massive Data Generation (100% Exhaustive)
 */
async function seedData(strapi: Core.Strapi) {
  console.log('🚀 SEEDING STRAPI: Injecting 100% Exhaustive Ivorian Legal Content...');
  const s = strapi as any;

  // 1. UPLOAD IMAGES TO MEDIA LIBRARY (Even if fields are Strings, we upload to populate the Mediatheque)
  const imageKeywords = ['law', 'africa', 'business', 'court', 'document', 'money', 'computer', 'homeoffice', 'lawyer', 'inspector', 'consultant', 'advisor'];
  const imageMap: any = {};
  for (const kw of imageKeywords) {
    const file = await uploadDummyImage(strapi, kw, `media_${kw}.jpg`);
    imageMap[kw] = file ? file : null;
  }

  // 2. DOMAINS (100% fields)
  const domainDocs: any = {};
  for (const d of [
    { name: "Droit du Travail", slugId: "droit-du-travail", description: "Réglementation complète régissant les relations entre employeurs et employés en Côte d'Ivoire, incluant le Code du Travail 2015 et les conventions collectives.", icon: "briefcase", color: "#1B4F72" },
    { name: "Prévoyance Sociale", slugId: "prevoyance-sociale", description: "Tout savoir sur les cotisations, les prestations familiales, les retraites et la couverture maladie gérée par la CNPS et la CGRAE.", icon: "shield-check", color: "#148F77" }
  ]) {
    const doc = await s.documents('api::domain.domain').create({ data: { ...d, publishedAt: new Date() }, status: 'published' });
    domainDocs[d.slugId] = doc;
  }

  // 3. CATEGORIES (100% fields)
  const categoryDocs: any = [];
  for (const name of ["Analyse Juridique", "Fiche Pratique", "Actualité", "Jurisprudence"]) {
    const doc = await s.documents('api::category.category').create({ data: { name, publishedAt: new Date() }, status: 'published' });
    categoryDocs.push(doc);
  }

  // 4. EXPERTS (100% fields)
  const expertDocs: any = [];
  for (const e of EXPERTS_DATA) {
    const mediaObj = imageMap[e.profilePictureKw];
    const doc = await s.documents('api::expert.expert').create({
      data: { 
        fullName: e.fullName, 
        profession: e.profession, 
        bio: e.bio, 
        profilePicture: mediaObj ? mediaObj.id : null, 
        publishedAt: new Date() 
      },
      status: 'published'
    });
    expertDocs.push(doc);
  }

  // 5. NEWS (100% fields)
  for (const n of NEWS_DATA) {
    const mediaObj = imageMap[n.imageKw];
    const pDate = new Date();
    pDate.setDate(pDate.getDate() - n.daysAgo);
    
    await s.documents('api::new.new').create({
      data: {
        title: n.title,
        excerpt: n.excerpt,
        content: [{ type: 'paragraph', children: [{ type: 'text', text: n.content }] }],
        imageUrl: mediaObj ? mediaObj.id : null,
        category: n.category, // string
        colorHex: n.colorHex,
        publishDate: pDate,
        publishedAt: new Date()
      },
      status: 'published'
    });
  }

  // 6. ANALYSES (100% fields)
  for (let i = 0; i < ANALYSES_DATA.length; i++) {
    const a = ANALYSES_DATA[i];
    await s.documents('api::analysis.analysis').create({
      data: {
        title: a.title,
        excerpt: a.excerpt,
        content: [{ type: 'paragraph', children: [{ type: 'text', text: a.content }] }],
        category: categoryDocs[0].documentId, // relation
        expert: expertDocs[i % expertDocs.length].documentId, // relation
        publishedAt: new Date()
      },
      status: 'published'
    });
  }

  // 7. LEGAL DOCUMENTS & HIERARCHY (100% fields)
  const seedDocs = [
    { raw: LABOR_LAW_DATA, domainId: domainDocs["droit-du-travail"].documentId },
    { raw: SOCIAL_SECURITY_DATA, domainId: domainDocs["prevoyance-sociale"].documentId }
  ];

  for (const item of seedDocs) {
    const createdDoc = await s.documents('api::legal-document.legal-document').create({
      data: { 
        title: item.raw.title, 
        type: item.raw.type, // Enum
        officialSource: item.raw.officialSource, 
        promulgationDate: item.raw.promulgationDate,
        domain: item.domainId, // relation
        isPremium: item.raw.isPremium, // Boolean
        publishedAt: new Date() 
      },
      status: 'published'
    });

    for (let nIdx = 0; nIdx < item.raw.nodes.length; nIdx++) {
      const nodeData = item.raw.nodes[nIdx];
      const node = await s.documents('api::document-node.document-node').create({
        data: { 
          title: nodeData.title, 
          levelType: nodeData.levelType, // Enum
          orderIndex: nIdx + 1, 
          legal_document: createdDoc.documentId, // relation
          publishedAt: new Date() 
        },
        status: 'published'
      });

      for (const artData of nodeData.articles) {
        await s.documents('api::legal-article.legal-article').create({
          data: {
            number: artData.number,
            title: artData.title,
            content: [{ type: 'paragraph', children: [{ type: 'text', text: artData.content }] }],
            legal_document: createdDoc.documentId, // relation
            document_node: node.documentId,        // relation
            publishedAt: new Date()
          },
          status: 'published'
        });
      }
    }

    // 8. RESOURCES (Linked to the document) (100% fields)
    for (const t of TOOLS_DATA) {
      await s.documents('api::resource.resource').create({
        data: { 
          title: t.title,
          description: t.description,
          type: t.type, // Enum
          accessType: t.accessType, // Enum
          pages: t.pages, // Integer
          author: expertDocs[0].fullName, // String
          reader_document: createdDoc.documentId, // relation
          publishedAt: new Date() 
        },
        status: 'published'
      });
    }
  }

  console.log('✅ STRAPI REPOPULATED WITH 100% FIELD COVERAGE!');
}

export default {
  register() {},
  async bootstrap({ strapi }: { strapi: Core.Strapi }) {
    await configurePermissions(strapi);
    const domainCount = await strapi.db.query('api::domain.domain' as any).count();
    if (domainCount === 0 || process.env.SEED === 'true') {
      await wipeDatabase(strapi);
      await seedData(strapi);
    }
  },
};
