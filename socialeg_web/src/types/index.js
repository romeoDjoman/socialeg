/**
 * @file index.js
 * @description Modèles de données (Data Types) correspondant à la structure de la base Laravel.
 * Ces définitions JSDoc permettent l'autocomplétion sans avoir besoin de TypeScript.
 */

/**
 * @typedef {Object} User
 * @property {number} id - Identifiant unique de l'utilisateur
 * @property {string} name - Nom de l'utilisateur
 * @property {string} email - Email de l'utilisateur
 * @property {boolean} isPremium - Indique si l'utilisateur possède un abonnement actif (PRO)
 * @property {string} [avatar] - URL de l'avatar (optionnel)
 */

/**
 * @typedef {Object} LegalDocument
 * @property {number} id - Identifiant unique du document
 * @property {string} title - Titre officiel du document (ex: "Code du Travail ivoirien")
 * @property {string} category - Catégorie (ex: "LÉGISLATION", "ÉCONOMIE & SOCIAL")
 * @property {string} domain_slug - Slug du domaine (ex: "travail", "prevoyance")
 * @property {string} type - Type (ex: "CODE", "DECRET", "LOI")
 * @property {boolean} is_pro - Si true, le document est réservé aux utilisateurs Premium
 * @property {string} [last_updated] - Date de dernière mise à jour
 */

/**
 * @typedef {Object} Article
 * @property {number} id - Identifiant unique de l'article
 * @property {number} document_id - Référence au LegalDocument
 * @property {string} number - Numéro de l'article (ex: "Article 12.4")
 * @property {string} content - Contenu textuel ou Markdown de l'article
 * @property {number} [parent_id] - Pour la hiérarchie (Livre > Titre > Chapitre > Section)
 */

/**
 * @typedef {Object} Tool
 * @property {number} id - Identifiant de l'outil
 * @property {string} name - Nom de l'outil (ex: "Calculateur d'indemnités")
 * @property {string} description - Description de l'outil
 * @property {string} url - URL interne ou externe pour lancer l'outil
 * @property {boolean} is_pro - Si true, outil réservé aux utilisateurs Premium
 */

export {};
