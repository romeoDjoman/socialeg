package com.flinsc.legal.api;

import com.flinsc.legal.api.model.Category;
import com.flinsc.legal.api.model.Domain;
import com.flinsc.legal.api.model.Resource;
import com.flinsc.legal.api.repository.CategoryRepository;
import com.flinsc.legal.api.repository.DomainRepository;
import com.flinsc.legal.api.repository.ResourceRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.time.LocalDateTime;
import java.util.List;

@Component
public class DataLoader implements CommandLineRunner {

        @Autowired
        private DomainRepository domainRepository;

        @Autowired
        private CategoryRepository categoryRepository;

        @Autowired
        private ResourceRepository resourceRepository;

        @Autowired
        private com.flinsc.legal.api.repository.NewsRepository newsRepository;

        @Autowired
        private com.flinsc.legal.api.repository.ArticleAnalysisRepository articleAnalysisRepository;

        @Autowired
        private com.flinsc.legal.api.repository.LegalDocumentRepository legalDocumentRepository;

        @Autowired
        private com.flinsc.legal.api.repository.DocumentNodeRepository documentNodeRepository;

        @Autowired
        private com.flinsc.legal.api.repository.LegalArticleRepository legalArticleRepository;

        @Autowired
        private com.flinsc.legal.api.repository.ExpertRepository expertRepository;

        @Autowired
        private com.flinsc.legal.api.repository.AnalysisCategoryRepository analysisCategoryRepository;

        @Autowired
        private com.flinsc.legal.api.repository.AnalysisTagRepository analysisTagRepository;

        @Autowired
        private com.flinsc.legal.api.repository.AnalysisRepository analysisRepository;

        @Autowired
        private com.flinsc.legal.api.repository.ToolRepository toolRepository;

        @Override
        public void run(String... args) throws Exception {
                if (domainRepository.count() == 0) {
                        // Seed Domains
                        Domain travail = new Domain(null, "travail", "Droit du Travail",
                                        "Code du travail, contrats, licenciements, conventions collectives", "bookOpen",
                                        "#D4AF37", 156, null);
                        Domain social = new Domain(null, "protection-sociale", "Droit de Protection Sociale",
                                        "CNPS, sécurité sociale, retraites, prestations familiales", "shield",
                                        "#C0A062", 89, null);
                        domainRepository.saveAll(List.of(travail, social));

                        // Seed Categories
                        Category code = new Category(null, "code", "Codes", "Codes", travail, null);
                        Category textes = new Category(null, "textes", "Textes", "Textes", travail, null);
                        Category decrets = new Category(null, "decrets", "Décrets", "Décrets", travail, null);
                        Category modeles = new Category(null, "modeles", "Modèles", "Modèles", travail, null);
                        Category publications = new Category(null, "publications", "Ressources juridiques", "Ressources juridiques",
                                        travail, null);
                        Category mediatheque = new Category(null, "mediatheque", "Médiathèque", "Médiathèque", travail,
                                        null);

                        categoryRepository.saveAll(List.of(code, textes, decrets, modeles, publications, mediatheque));

                        Category codeSocial = new Category(null, "code", "Codes", "Codes", social, null);
                        Category decretsSocial = new Category(null, "decrets", "Décrets", "Décrets", social, null);
                        categoryRepository.saveAll(List.of(codeSocial, decretsSocial));

                        // Seed Resources
                        // ID, title, description, type (category id in frontend), accessType (free,
                        // subscription, one-time), price, pages, author, downloads, rating, content,
                        // category, publishDate
                        Resource t1 = new Resource(null, "Code du travail de Côte d'Ivoire",
                                        "Loi n° 2015-532 du 20 juillet 2015 portant Code du travail", "code",
                                        "subscription", 9900.0, 150, "Socialeg", 1245, 4.8,
                                        "Contenu du document de démonstration pour Code du travail de Côte d'Ivoire",
                                        code, LocalDateTime.now());
                        Resource t2 = new Resource(null, "Textes d'application du Code du travail",
                                        "Ensemble des textes réglementaires", "textes", "one-time", 15000.0, 200,
                                        "Socialeg", 856, 4.6,
                                        "Contenu du document de démonstration pour Textes d'application du Code du travail",
                                        textes, LocalDateTime.now());
                        Resource t3 = new Resource(null, "Décret sur les congés payés",
                                        "Conditions et modalités d'attribution", "decrets", "free", 0.0, 15,
                                        "Socialeg", 2341, 4.9,
                                        "Contenu du document de démonstration pour Décret sur les congés payés",
                                        decrets, LocalDateTime.now());
                        Resource t4 = new Resource(null, "Modèle de contrat de travail CDI",
                                        "Modèle conforme au Code du travail ivoirien", "modeles", "one-time", 5000.0, 5,
                                        "Socialeg", 3421, 4.7,
                                        "Contenu du document de démonstration pour Modèle de contrat de travail CDI",
                                        modeles, LocalDateTime.now());

                        Resource ps1 = new Resource(null, "Code de prévoyance sociale",
                                        "Loi n° 99-477 du 2 août 1999", "code", "subscription", 9900.0, 120,
                                        "Socialeg", 892, 4.7,
                                        "Contenu du document de démonstration pour Code de prévoyance sociale",
                                        codeSocial, LocalDateTime.now());
                        Resource ps3 = new Resource(null, "Décret sur les prestations",
                                        "Conditions d'attribution des prestations", "decrets", "free", 0.0, 20,
                                        "Socialeg", 1876, 4.6,
                                        "Contenu du document de démonstration pour Décret sur les prestations",
                                        decretsSocial, LocalDateTime.now());

                        resourceRepository.saveAll(List.of(t1, t2, t3, t4, ps1, ps3));
                }

                if (newsRepository.count() == 0) {
                        com.flinsc.legal.api.model.News n1 = new com.flinsc.legal.api.model.News(null,
                                        "Réforme du Code de la famille : ce qui change pour les Ivoiriens",
                                        "Une proposition de loi majeure visant à moderniser le droit de la famille est en débat à l'Assemblée Nationale.",
                                        "Le projet de loi introduit de nouvelles dispositions concernant le mariage, le divorce et la filiation. Parmi les points clés : la simplification des procédures de divorce par consentement mutuel et de nouvelles mesures de protection pour les conjoints survivants.\n\nCette réforme très attendue par les associations familiales vise à rééquilibrer les droits entre les époux, notamment en matière de gestion du patrimoine. Le texte prévoit par exemple la possibilité d'opter pour une séparation de biens modifiée.\n\nPar ailleurs, sur le volet de la filiation, la loi facilite les démarches de reconnaissance paternelle, allégeant ainsi un processus administratif souvent jugé trop lourd.\n\nL'entrée en vigueur de ces mesures est prévue pour le début de l'année prochaine, sous réserve de la publication des décrets d'application.",
                                        "Droit de la famille",
                                        "#4A7FC1",
                                        "https://images.unsplash.com/photo-1581057434517-5e8cd665b16f?w=800&q=80",
                                        "Me. Jean Kacou",
                                        LocalDateTime.now().minusDays(2),
                                        "published");
                        com.flinsc.legal.api.model.News n2 = new com.flinsc.legal.api.model.News(null,
                                        "Nouvelle loi sur la cybersécurité adoptée",
                                        "Face à la montée des menaces numériques, l'arsenal juridique ivoirien s'étend à la cybersécurité et aux données personnelles.",
                                        "L'Assemblée a ratifié le texte imposant de nouvelles obligations aux entreprises traitant des données personnelles. Les amendes en cas de fuite de données ont été drastiquement augmentées, et un nouveau cadre pour le télétravail a été défini.\n\nLa nouvelle loi prévoit la création d'une agence nationale dédiée à la protection des réseaux critiques de l'État et des grandes entreprises. Cette institution aura également pour mission de sensibiliser le grand public aux risques cyber.\n\nDu côté des entreprises, la mise en conformité est le mot d'ordre pour les mois à venir. Les audits de sécurité obligatoires et la nomination de responsables à la protection des données deviennent monnaie courante.\n\nCes obligations s'accompagnent de dispositifs d'aide à la formation pour les PME, afin que toute l'économie ivoirienne profite de ce renforcement numérique.",
                                        "Droit numérique",
                                        "#2E7D5E",
                                        "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&q=80",
                                        "Koffi Franck",
                                        LocalDateTime.now().minusDays(6),
                                        "published");
                        com.flinsc.legal.api.model.News n3 = new com.flinsc.legal.api.model.News(null,
                                        "CNPS : Revalorisation des pensions de retraite dès avril",
                                        "Le gouvernement annonce une revalorisation de 8% des pensions de retraite servies par la CNPS à compter du 1er avril.",
                                        "Cette mesure, attendue par de nombreux retraités, vise à compenser l'inflation. Le décret précise que cette hausse s'appliquera automatiquement sans démarche supplémentaire de la part des pensionnés.\n\nLe ministère de l'emploi et de la protection sociale souligne que cette augmentation représente un effort budgétaire significatif, rendu possible par la bonne gestion des fonds de réserve de la CNPS au cours des cinq dernières années.\n\nLes associations de retraités ont salué cette annonce, tout en rappelant que le coût de la vie pour les seniors reste une préoccupation majeure, en particulier concernant l'accès aux soins médicaux de qualité.\n\nLa CNPS précise qu'une campagne d'information sera bientôt déployée pour rassurer les bénéficiaires sur les modalités d'application et prévenir d'éventuelles arnaques téléphoniques liées à cette annonce.",
                                        "Prévoyance sociale",
                                        "#B07D2E",
                                        "https://images.unsplash.com/photo-1556740714-a8395b3bf30f?w=800&q=80",
                                        "Rédaction Socialeg",
                                        LocalDateTime.now().minusDays(8),
                                        "published");
                        com.flinsc.legal.api.model.News n4 = new com.flinsc.legal.api.model.News(null,
                                        "Fiscalité : les nouvelles mesures pour les PME en 2026",
                                        "La loi de finances 2026 prévoit des allègements fiscaux ciblés pour soutenir les petites et moyennes entreprises.",
                                        "Pour encourager la création d'entreprise et soutenir l'économie locale, de nouveaux crédits d'impôt ont été votés. Les entreprises du secteur technologique et agricole sont particulièrement concernées par ces nouvelles mesures.\n\nLe ministre de l'Économie a détaillé lors d'une conférence de presse les mécanismes d'amortissement accéléré pour les équipements acquis avant la fin du trimestre. Cet incitant fiscal a pour objectif de relancer l'investissement privé.\n\nEn parallèle, le gouvernement a revu à la baisse certaines taxes patronales pour l'embauche des jeunes diplômés de moins de trente ans.\n\nLes experts-comptables s'attendent à un pic d'activité pour accompagner leurs clients dans l'optimisation de leurs déclarations selon ces nouvelles lois.",
                                        "Droit fiscal",
                                        "#8E44AD",
                                        "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=800&q=80",
                                        "Aminata Ouattara",
                                        LocalDateTime.now().minusDays(12),
                                        "published");
                        com.flinsc.legal.api.model.News n5 = new com.flinsc.legal.api.model.News(null,
                                        "Immobilier : le nouveau cadre juridique pour la location",
                                        "Des règles plus strictes entrent en vigueur concernant les baux d'habitation et la protection des locataires.",
                                        "Le ministère a publié un décret plafonnant les cautions et encadrant strictement les conditions d'expulsion. De plus, les propriétaires devront désormais fournir un bilan énergétique détaillé avant toute nouvelle location.\n\nCette réglementation s'attaque de front aux litiges récurrents entre bailleurs et locataires, souvent liés à la retenue abusive de garantie après la remise des clés.\n\nUn fonds de garantie des loyers impayés fait également partie du grand projet du gouvernement, une première dans le droit immobilier du pays qui pourrait changer la donne pour les ménages à revenus modestes.\n\nLes syndicats de propriétaires, de leur côté, pointent du doigt le poids grandissant des formalités administratives et appellent à une meilleure prise en compte des propriétaires bailleurs de petits logements.",
                                        "Droit immobilier",
                                        "#D35400",
                                        "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&q=80",
                                        "Me. Yéo",
                                        LocalDateTime.now().minusDays(15),
                                        "published");

                        newsRepository.saveAll(List.of(n1, n2, n3, n4, n5));
                }

                if (articleAnalysisRepository.count() == 0)

                {
                        com.flinsc.legal.api.model.ArticleAnalysis a1 = new com.flinsc.legal.api.model.ArticleAnalysis(
                                        null,
                                        "Le Code du Travail ivoirien : Guide complet 2026",
                                        "Analyse détaillée des nouvelles dispositions du Code du Travail en vigueur...",
                                        "L'année 2026 marque un tournant dans la législation du travail en Côte d'Ivoire. Cette analyse détaillée passe en revue les grandes modifications apportées par le nouveau code.\n\nChapitre 1: Les contrats de travail et la flexibilité\nIl est désormais plus aisé de conclure des contrats à durée déterminée successifs, sous certaines conditions strictes de formation et d'accompagnement de l'employé.\n\nChapitre 2: Le télétravail\nPour la première fois, le télétravail fait son entrée dans le Code, avec des obligations claires en matière de droit à la déconnexion et de prise en charge des frais professionnels.\n\nEn conclusion, ce nouveau code tente un équilibre délicat entre compétitivité des entreprises et protection renforcée des travailleurs face aux nouvelles réalités économiques.",
                                        "Me. Kouassi Jean-Baptiste",
                                        "Droit du travail",
                                        true, // isPremium
                                        LocalDateTime.now().minusDays(50));
                        com.flinsc.legal.api.model.ArticleAnalysis a2 = new com.flinsc.legal.api.model.ArticleAnalysis(
                                        null,
                                        "CNPS : Cotisations et prestations sociales",
                                        "Guide pratique sur les obligations de cotisation à la Caisse Nationale...",
                                        "Comprendre le système de la CNPS est essentiel pour tout employeur ou salarié en Côte d'Ivoire. Ce guide pratique déchiffre les taux de cotisation applicables en 2026.\n\nLes prestations familiales : qui y a droit ?\nNous détaillons les conditions d'octroi des allocations familiales, de l'assurance maternité et des indemnités journalières de maladie.\n\nLa retraite : comment la préparer ?\nL'âge légal de départ et le mode de calcul de la pension sont expliqués à l'aide d'exemples concrets. Il est crucial de vérifier régulièrement son relevé de carrière.\n\nCe document est une ressource incontournable pour sécuriser la paie et garantir les droits sociaux de tous.",
                                        "Me. Diallo Aminata",
                                        "Prévoyance sociale",
                                        false, // isPremium
                                        LocalDateTime.now().minusDays(53));
                        com.flinsc.legal.api.model.ArticleAnalysis a3 = new com.flinsc.legal.api.model.ArticleAnalysis(
                                        null,
                                        "Les contrats de travail : Types et réglementation",
                                        "Présentation détaillée des différents types de contrats de travail...",
                                        "Le choix du contrat de travail (CDI, CDD, intérim, stage) est une étape déterminante dans la relation employeur-employé. Cette réglementation complexe comporte de nombreux pièges.\n\nLe CDI : la norme, mais avec des exceptions.\nNous analysons les conditions de rupture (licenciement, démission, rupture conventionnelle) et les indemnités associées.\n\nLe CDD : attention au formalisme.\nLa rédaction d'un CDD répond à des exigences très strictes (motif, durée, renouvellement). Le non-respect de ces règles entraîne automatiquement la requalification en CDI.\n\nNotre analyse fournit des modèles types et des conseils pour sécuriser vos embauches.",
                                        "Me. Koné Ibrahim",
                                        "Droit du travail",
                                        true, // isPremium
                                        LocalDateTime.now().minusDays(56));

                        articleAnalysisRepository.saveAll(List.of(a1, a2, a3));
                }

                if (legalArticleRepository.count() < 40) {
                        // Clear old placeholder data to ensure real structure is seeded
                        legalArticleRepository.deleteAll();
                        documentNodeRepository.deleteAll();
                        legalDocumentRepository.deleteAll();

                        List<com.flinsc.legal.api.model.LegalDocument> docsToSave = new java.util.ArrayList<>();

                        // --- CODES (5) ---
                        com.flinsc.legal.api.model.LegalDocument codeTravail = new com.flinsc.legal.api.model.LegalDocument(
                                        null, "CODE", "Code du Travail 2015", "PUBLISHED",
                                        "Loi n° 2015-532 du 20 juillet 2015",
                                        LocalDateTime.of(2015, 7, 20, 0, 0), LocalDateTime.now());
                        com.flinsc.legal.api.model.LegalDocument codePrevoyance = new com.flinsc.legal.api.model.LegalDocument(
                                        null, "CODE", "Code de Prévoyance Sociale", "PUBLISHED",
                                        "Loi n° 99-477 du 2 août 1999",
                                        LocalDateTime.of(1999, 8, 2, 0, 0), LocalDateTime.now());
                        com.flinsc.legal.api.model.LegalDocument codeImpots = new com.flinsc.legal.api.model.LegalDocument(
                                        null, "CODE", "Code Général des Impôts", "PUBLISHED",
                                        "Loi de Finances de l'année en cours",
                                        LocalDateTime.of(2023, 12, 27, 0, 0), LocalDateTime.now());
                        com.flinsc.legal.api.model.LegalDocument codePenal = new com.flinsc.legal.api.model.LegalDocument(
                                        null, "CODE", "Code Pénal Ivoirien", "PUBLISHED",
                                        "Loi n° 2019-574 du 26 juin 2019",
                                        LocalDateTime.of(2019, 6, 26, 0, 0), LocalDateTime.now());
                        com.flinsc.legal.api.model.LegalDocument codeInvest = new com.flinsc.legal.api.model.LegalDocument(
                                        null, "CODE", "Code des Investissements", "PUBLISHED",
                                        "Loi n° 2018-646 du 1er août 2018",
                                        LocalDateTime.of(2018, 8, 1, 0, 0), LocalDateTime.now());
                        docsToSave.addAll(List.of(codeTravail, codePrevoyance, codeImpots, codePenal, codeInvest));

                        // --- LOIS (5) ---
                        com.flinsc.legal.api.model.LegalDocument loiCyber = new com.flinsc.legal.api.model.LegalDocument(
                                        null, "LAW", "Loi sur la Cybercriminalité", "PUBLISHED",
                                        "Loi n° 2013-451 du 19 juin 2013",
                                        LocalDateTime.of(2013, 6, 19, 0, 0), LocalDateTime.now());
                        com.flinsc.legal.api.model.LegalDocument loiDonnees = new com.flinsc.legal.api.model.LegalDocument(
                                        null, "LAW", "Protection des Données à Caractère Personnel", "PUBLISHED",
                                        "Loi n° 2013-450 du 19 juin 2013",
                                        LocalDateTime.of(2013, 6, 19, 0, 0), LocalDateTime.now());
                        com.flinsc.legal.api.model.LegalDocument loiMines = new com.flinsc.legal.api.model.LegalDocument(
                                        null, "LAW", "Code Minier (Loi Spécifique)", "PUBLISHED",
                                        "Loi n° 2014-138 du 24 mars 2014",
                                        LocalDateTime.of(2014, 3, 24, 0, 0), LocalDateTime.now());
                        com.flinsc.legal.api.model.LegalDocument loiConcurrence = new com.flinsc.legal.api.model.LegalDocument(
                                        null, "LAW", "Loi sur la Concurrence", "PUBLISHED",
                                        "Loi n° 2013-877 du 23 décembre 2013",
                                        LocalDateTime.of(2013, 12, 23, 0, 0), LocalDateTime.now());
                        com.flinsc.legal.api.model.LegalDocument loiSocietes = new com.flinsc.legal.api.model.LegalDocument(
                                        null, "LAW", "Création et gestion des sociétés d'Etat", "PUBLISHED",
                                        "Loi n° 2020-626 du 14 août 2020",
                                        LocalDateTime.of(2020, 8, 14, 0, 0), LocalDateTime.now());
                        docsToSave.addAll(List.of(loiCyber, loiDonnees, loiMines, loiConcurrence, loiSocietes));

                        // --- DECRETS (5) ---
                        com.flinsc.legal.api.model.LegalDocument decSmig = new com.flinsc.legal.api.model.LegalDocument(
                                        null, "DECREE", "Décret portant revalorisation du SMIG", "PUBLISHED",
                                        "Décret n° 2022-1002 du 21 décembre 2022",
                                        LocalDateTime.of(2022, 12, 21, 0, 0), LocalDateTime.now());
                        com.flinsc.legal.api.model.LegalDocument decTele = new com.flinsc.legal.api.model.LegalDocument(
                                        null, "DECREE", "Réglementation du télétravail", "PUBLISHED",
                                        "Décret n° 2021-931 du 22 décembre 2021",
                                        LocalDateTime.of(2021, 12, 22, 0, 0), LocalDateTime.now());
                        com.flinsc.legal.api.model.LegalDocument decImpot = new com.flinsc.legal.api.model.LegalDocument(
                                        null, "DECREE", "Modalités d'application du Code des Impôts", "PUBLISHED",
                                        "Décret n° 2023-1114 du 27 décembre 2023",
                                        LocalDateTime.of(2023, 12, 27, 0, 0), LocalDateTime.now());
                        com.flinsc.legal.api.model.LegalDocument decMarche = new com.flinsc.legal.api.model.LegalDocument(
                                        null, "DECREE", "Code des Marchés Publics", "PUBLISHED",
                                        "Décret n° 2019-674 du 24 juillet 2019",
                                        LocalDateTime.of(2019, 7, 24, 0, 0), LocalDateTime.now());
                        com.flinsc.legal.api.model.LegalDocument decConge = new com.flinsc.legal.api.model.LegalDocument(
                                        null, "DECREE", "Organisation des congés payés", "PUBLISHED",
                                        "Décret n° 96-200 du 7 mars 1996",
                                        LocalDateTime.of(1996, 3, 7, 0, 0), LocalDateTime.now());
                        docsToSave.addAll(List.of(decSmig, decTele, decImpot, decMarche, decConge));

                        // --- CONVENTIONS / ACCORDS (5) ---
                        com.flinsc.legal.api.model.LegalDocument convInter = new com.flinsc.legal.api.model.LegalDocument(
                                        null, "CONVENTION", "Convention Collective Interprofessionnelle", "PUBLISHED",
                                        "Convention du 19 juillet 1977 (révisée)",
                                        LocalDateTime.of(1977, 7, 19, 0, 0), LocalDateTime.now());
                        com.flinsc.legal.api.model.LegalDocument convBtp = new com.flinsc.legal.api.model.LegalDocument(
                                        null, "CONVENTION", "Convention Collective Bâtiment et T.P", "PUBLISHED",
                                        "CCN des entreprises du BTP en Côte d'Ivoire",
                                        LocalDateTime.of(2000, 1, 1, 0, 0), LocalDateTime.now());
                        com.flinsc.legal.api.model.LegalDocument convCom = new com.flinsc.legal.api.model.LegalDocument(
                                        null, "CONVENTION", "Convention Collective Secteur du Commerce", "PUBLISHED",
                                        "Accord sectoriel - Négociations syndicales",
                                        LocalDateTime.of(2004, 5, 20, 0, 0), LocalDateTime.now());
                        com.flinsc.legal.api.model.LegalDocument convAgri = new com.flinsc.legal.api.model.LegalDocument(
                                        null, "CONVENTION", "Convention Collective Exploitation Agricole", "PUBLISHED",
                                        "CCN de l'Agriculture",
                                        LocalDateTime.of(1998, 10, 12, 0, 0), LocalDateTime.now());
                        com.flinsc.legal.api.model.LegalDocument convBanque = new com.flinsc.legal.api.model.LegalDocument(
                                        null, "CONVENTION", "Convention Collective des Banques", "PUBLISHED",
                                        "Association Professionnelle des Banques",
                                        LocalDateTime.of(2010, 8, 15, 0, 0), LocalDateTime.now());
                        docsToSave.addAll(List.of(convInter, convBtp, convCom, convAgri, convBanque));

                        legalDocumentRepository.saveAll(docsToSave);


                        // ----------------------------------------------------------------------
                        // CODE DU TRAVAIL - STRUCTURE RÉELLE
                        // ----------------------------------------------------------------------

                        // LIVRE I : DES RAPPORTS INDIVIDUELS DE TRAVAIL
                        com.flinsc.legal.api.model.DocumentNode livre1 = new com.flinsc.legal.api.model.DocumentNode(
                                        null, codeTravail, null, "LIVRE", "LIVRE I : DES RAPPORTS INDIVIDUELS DE TRAVAIL", "livre-1", 1);
                        documentNodeRepository.save(livre1);

                        // TITRE I : DISPOSITIONS GÉNÉRALES
                        com.flinsc.legal.api.model.DocumentNode titre1 = new com.flinsc.legal.api.model.DocumentNode(
                                        null, codeTravail, livre1, "TITRE", "TITRE I : DISPOSITIONS GÉNÉRALES", "titre-1", 1);
                        documentNodeRepository.save(titre1);

                        // CHAPITRE 1 : OBJET ET CHAMP D'APPLICATION
                        com.flinsc.legal.api.model.DocumentNode chap1 = new com.flinsc.legal.api.model.DocumentNode(
                                        null, codeTravail, titre1, "CHAPITRE", "CHAPITRE 1 : OBJET ET CHAMP D'APPLICATION", "chapitre-1", 1);
                        documentNodeRepository.save(chap1);

                        com.flinsc.legal.api.model.LegalArticle art1 = new com.flinsc.legal.api.model.LegalArticle(
                                        null, codeTravail, chap1, "Article 1", "Champ d'application",
                                        "Définition de l'application territoriale et professionnelle du Code.",
                                        "Le présent Code est applicable sur tout le territoire de la République de Côte d'Ivoire. Il régit les rapports entre les employeurs et les travailleurs, tels que définis à l'article 2.",
                                        LocalDateTime.now(), List.of("travail", "ivoire"), "ACTIVE", null);

                        com.flinsc.legal.api.model.LegalArticle art2 = new com.flinsc.legal.api.model.LegalArticle(
                                        null, codeTravail, chap1, "Article 2", "Définition du travailleur",
                                        "Critères définissant la qualité de travailleur selon la loi.",
                                        "Est considéré comme travailleur, au sens du présent Code, quels que soient son sexe, sa race et sa nationalité, toute personne physique qui s'est engagée à mettre son activité professionnelle, moyennant rémunération, sous la direction et l'autorité d'une autre personne physique ou morale.",
                                        LocalDateTime.now(), List.of("définition", "travailleur"), "ACTIVE", null);

                        legalArticleRepository.saveAll(List.of(art1, art2));

                        // TITRE II : DU CONTRAT DE TRAVAIL
                        com.flinsc.legal.api.model.DocumentNode titre2 = new com.flinsc.legal.api.model.DocumentNode(
                                        null, codeTravail, livre1, "TITRE", "TITRE II : DU CONTRAT DE TRAVAIL", "titre-2", 2);
                        documentNodeRepository.save(titre2);

                        // CHAPITRE 2 : DU CONTRAT DE TRAVAIL À DURÉE DÉTERMINÉE (CDD)
                        com.flinsc.legal.api.model.DocumentNode chap2 = new com.flinsc.legal.api.model.DocumentNode(
                                        null, codeTravail, titre2, "CHAPITRE", "CHAPITRE 2 : DU CONTRAT DE TRAVAIL À DURÉE DÉTERMINÉE", "chapitre-2", 2);
                        documentNodeRepository.save(chap2);

                        com.flinsc.legal.api.model.LegalArticle art14_1 = new com.flinsc.legal.api.model.LegalArticle(
                                        null, codeTravail, chap2, "Article 14.1", "Définition du CDD",
                                        "Le contrat de travail à durée déterminée est un contrat dont le terme est fixé à l'avance.",
                                        "Le contrat de travail à durée déterminée est un contrat dont le terme est fixé à l'avance par la volonté des deux parties. Il doit être constaté par écrit.",
                                        LocalDateTime.now(), List.of("CDD", "contrat"), "ACTIVE", null);

                        com.flinsc.legal.api.model.LegalArticle art14_2 = new com.flinsc.legal.api.model.LegalArticle(
                                        null, codeTravail, chap2, "Article 14.2", "Durée maximale",
                                        "Limitations légales sur la durée d'un CDD.",
                                        "Le contrat de travail à durée déterminée ne peut être conclu pour une durée supérieure à deux ans, renouvellement compris.",
                                        LocalDateTime.now(), List.of("CDD", "durée"), "ACTIVE", null);

                        legalArticleRepository.saveAll(List.of(art14_1, art14_2));

                        // ----------------------------------------------------------------------
                        // DUMMY STRUCTURE FOR THE OTHER 19 DOCUMENTS
                        // ----------------------------------------------------------------------
                        for (com.flinsc.legal.api.model.LegalDocument doc : docsToSave) {
                                if (doc == codeTravail) continue;

                                com.flinsc.legal.api.model.DocumentNode dummyTitre = new com.flinsc.legal.api.model.DocumentNode(
                                                null, doc, null, "TITRE", "TITRE UNIQUE : DISPOSITIONS GÉNÉRALES", "titre-unique", 1);
                                documentNodeRepository.save(dummyTitre);

                                com.flinsc.legal.api.model.DocumentNode dummyChapitre = new com.flinsc.legal.api.model.DocumentNode(
                                                null, doc, dummyTitre, "CHAPITRE", "CHAPITRE 1 : PRÉROGATIVES", "chap-1", 1);
                                documentNodeRepository.save(dummyChapitre);

                                com.flinsc.legal.api.model.LegalArticle docArt1 = new com.flinsc.legal.api.model.LegalArticle(
                                                null, doc, dummyChapitre, "Article 1", "Objet",
                                                "Détaille le cadre réglementaire de ce document.",
                                                "Le texte de référence : " + doc.getTitle() + " s'applique intégralement. Ses dispositions annulent et remplacent toutes dispositions antérieures contraires.",
                                                LocalDateTime.now(), List.of("général"), "ACTIVE", null);

                                com.flinsc.legal.api.model.LegalArticle docArt2 = new com.flinsc.legal.api.model.LegalArticle(
                                                null, doc, dummyChapitre, "Article 2", "Application",
                                                null,
                                                "Des textes réglementaires ultérieurs préciseront, en tant que de besoin, les modalités d'application du présent texte.",
                                                LocalDateTime.now(), List.of("application"), "ACTIVE", null);

                                legalArticleRepository.saveAll(List.of(docArt1, docArt2));
                        }
                }

                if (expertRepository.count() == 0 || analysisRepository.count() <= 2) {
                        // Seed Experts
                        com.flinsc.legal.api.model.Expert exp1 = new com.flinsc.legal.api.model.Expert(null, null, "Me Jean-Luc Assi", "Avocat Associé, Droit Social", "Spécialiste en Droit des Affaires et Fiscalité avec 15 ans d'expérience au Barreau de CI.", "https://i.pravatar.cc/150?img=11", "https://linkedin.com", null);
                        com.flinsc.legal.api.model.Expert exp2 = new com.flinsc.legal.api.model.Expert(null, null, "Dr. Kady Diaby", "Docteur en Droit Social", "Consultante RH et enseignante chercheure spécialiste du Droit du travail ivoirien.", "https://i.pravatar.cc/150?img=5", "https://linkedin.com", null);
                        com.flinsc.legal.api.model.Expert exp3 = new com.flinsc.legal.api.model.Expert(null, null, "Me Fabrice Oulaï", "Conseiller Juridique CNPS", "Expert en Prévoyance Sociale et Assurance Maladie Universelle.", "https://i.pravatar.cc/150?img=60", "https://linkedin.com", null);
                        com.flinsc.legal.api.model.Expert exp4 = new com.flinsc.legal.api.model.Expert(null, null, "Mme Awa Coulibaly", "Ancienne Inspectrice du Travail", "Aujourd'hui consultante indépendante en contentieux prud'homal.", "https://i.pravatar.cc/150?img=47", "https://linkedin.com", null);
                        expertRepository.saveAll(List.of(exp1, exp2, exp3, exp4));

                        // Seed Categories
                        com.flinsc.legal.api.model.AnalysisCategory catTravail = new com.flinsc.legal.api.model.AnalysisCategory(null, "Droit du Travail", "droit-du-travail", "#1D4ED8", null);
                        com.flinsc.legal.api.model.AnalysisCategory catSocial = new com.flinsc.legal.api.model.AnalysisCategory(null, "Prévoyance Sociale", "prevoyance-sociale", "#047857", null);
                        com.flinsc.legal.api.model.AnalysisCategory catContentieux = new com.flinsc.legal.api.model.AnalysisCategory(null, "Contentieux Social", "contentieux-social", "#B91C1C", null);
                        analysisCategoryRepository.saveAll(List.of(catTravail, catSocial, catContentieux));

                        // Seed Tags
                        com.flinsc.legal.api.model.AnalysisTag tagCDD = new com.flinsc.legal.api.model.AnalysisTag(null, "CDD", "cdd");
                        com.flinsc.legal.api.model.AnalysisTag tagLicenciement = new com.flinsc.legal.api.model.AnalysisTag(null, "Licenciement", "licenciement");
                        com.flinsc.legal.api.model.AnalysisTag tagCNPS = new com.flinsc.legal.api.model.AnalysisTag(null, "CNPS", "cnps");
                        com.flinsc.legal.api.model.AnalysisTag tagSyndicat = new com.flinsc.legal.api.model.AnalysisTag(null, "Syndicats", "syndicats");
                        analysisTagRepository.saveAll(List.of(tagCDD, tagLicenciement, tagCNPS, tagSyndicat));

                        // Generate 32 Analyses dynamically
                        List<com.flinsc.legal.api.model.Analysis> analysesToSave = new java.util.ArrayList<>();
                        
                        String baseHtml = "<h2>Contexte Juridique</h2><p>Le cadre législatif ivoirien offre un environnement strict mais flexible concernant ce domaine. "
                            + "En vertu du Code du Travail de 2015, les obligations des deux parties doivent être clarifiées dès l'embauche pour éviter tout litige.</p>"
                            + "<h2>Analyse et Interprétation</h2><p>La jurisprudence de la Cour de Cassation démontre régulièrement que la charge de la preuve incombe souvent à l'employeur. "
                            + "Il est donc recommandé de maintenir un archivage strict des communications écrites. <em>L'Article 14.1 est à ce titre fondamental.</em></p>"
                            + "<blockquote>« Nul ne peut déroger aux accords interprofessionnels dès lors que ceux-ci protègent le travailleur. »</blockquote>"
                            + "<h2>Recommandations Pratiques</h2><p>1. Documenter toutes les sanctions disciplinaires.<br>2. S'assurer du dépôt des cotisations sociales CNPS dans les délais.<br>3. Anticiper les préavis selon la convention collective sectorielle.</p>";

                        String[][] data = {
                            {"La requalification du CDD en CDI", "Les pièges juridiques à éviter lors du renouvellement des contrats à durée déterminée.", "catTravail", "exp4", "tagCDD"},
                            {"Procédure de Licenciement pour motif économique", "Étapes clés et respect du délai de préavis vis-à-vis de l'inspection du travail.", "catContentieux", "exp1", "tagLicenciement"},
                            {"Déclaration CNPS : Obligations et pénalités", "Que risque un employeur en cas de non-déclaration ou retard de paiement ?", "catSocial", "exp3", "tagCNPS"},
                            {"Le harcèlement moral au travail en CI", "Cadre probatoire et protections offertes par le nouveau Code pénal et social.", "catContentieux", "exp2", "tagLicenciement"},
                            {"Délégation du personnel : Droits et Devoirs", "Comment organiser sereinement les élections syndicales dans une PME ivoirienne.", "catTravail", "exp4", "tagSyndicat"},
                            {"Le calcul des indemnités de fin de carrière", "Méthode de calcul selon la convention collective interprofessionnelle.", "catTravail", "exp2", "tagLicenciement"},
                            {"Rupture conventionnelle du contrat", "Un concept inexistant au sens strict en CI, mais quelles sont les alternatives ?", "catTravail", "exp1", "tagCDD"},
                            {"La faute lourde vs faute grave", "Quelles sont les implications sur le paiement des droits de licenciement.", "catContentieux", "exp1", "tagLicenciement"},
                            {"Le nouveau régime de retraite CNPS", "Explications détaillées de la pension complémentaire.", "catSocial", "exp3", "tagCNPS"},
                            {"Accidents de travail et prise en charge", "Procédure d'urgence et déclaration à la Caisse Nationale de Prévoyance.", "catSocial", "exp3", "tagCNPS"},
                            {"Le travail de nuit : Rémunération et conditions", "Focus sur la majoration salariale réglementaire en Côte d'Ivoire.", "catTravail", "exp4", "tagCDD"},
                            {"Rupture abusive et dommages & intérêts", "Comment les juges estiment le préjudice subi par le travailleur.", "catContentieux", "exp1", "tagLicenciement"},
                            {"Le télétravail : Vide juridique ou tolérance ?", "Comment contractualiser le remote en l'absence de décret d'application spécifique.", "catTravail", "exp2", "tagCDD"},
                            {"L'abandon de poste : Une démission présumée ?", "La procédure de mise en demeure validée par la jurisprudence.", "catContentieux", "exp4", "tagLicenciement"},
                            {"Heures supplémentaires : Plafonds légaux", "Analyse de la flexibilité du temps de travail et le rôle de l'inspection.", "catTravail", "exp4", "tagSyndicat"},
                            {"Maternité et contrat de travail", "Protection absolue de la travailleuse enceinte face au licenciement.", "catTravail", "exp2", "tagLicenciement"},
                            {"Paiement des congés payés", "Modalités de liquidation de l'indemnité compensatrice de congés.", "catTravail", "exp1", "tagCDD"},
                            {"La retraite anticipée en Côte d'Ivoire", "Sous quelles conditions un salarié peut-il jouir de ses droits à 55 ans ?", "catSocial", "exp3", "tagCNPS"},
                            {"Allocations familiales CNPS", "Qui y a droit et comment l'employeur intervient dans la démarche ?", "catSocial", "exp3", "tagCNPS"},
                            {"La clause de non-concurrence valide", "Trois conditions jurisprudentielles pour empêcher votre ex-salarié d'aller à la concurrence.", "catTravail", "exp1", "tagCDD"},
                            {"Grève : Droits et limites", "La retenue sur salaire en cas de grève licite est-elle autorisée ?", "catContentieux", "exp4", "tagSyndicat"},
                            {"Le chômage technique", "Mesures palliatives en temps de crise économique d'après le Code du travail.", "catTravail", "exp2", "tagLicenciement"},
                            {"Les cotisations CMU vs CNPS", "Assurance maladie universelle, l'employeur doit-il payer les 1000 FCFA ?", "catSocial", "exp3", "tagCNPS"},
                            {"Modification unilatérale du contrat", "Refus du salarié et requalification en licenciement abusif.", "catContentieux", "exp1", "tagLicenciement"},
                            {"L'intérim (Travail temporaire)", "Droits du travailleur intérimaire en matière de prévoyance.", "catTravail", "exp4", "tagCDD"},
                            {"Recours gracieux auprès de l'Inspection", "Étape indispensable avant la saisine du tribunal du travail ?", "catContentieux", "exp4", "tagSyndicat"},
                            {"Rémunération des jours fériés chômés", "La distinction entre salaire mensuel et salaire journalier.", "catTravail", "exp2", "tagCDD"},
                            {"Prime d'ancienneté : Base de calcul", "Intègre-t-elle les heures supplémentaires d'après la nouvelle doctrine ?", "catTravail", "exp1", "tagSyndicat"},
                            {"Prestations de veuvage CNPS", "Filiation, mariage coutumier invalide et la question des ayants droit.", "catSocial", "exp3", "tagCNPS"},
                            {"Contrat Apprentissage vs Stage", "Distinguer les régimes pour éviter toute requalification contractuelle.", "catTravail", "exp2", "tagCDD"},
                            {"Licenciement et maladie prolongée", "Au bout de combien de mois l'employeur peut-il rompre le contrat pour invalidité ?", "catContentieux", "exp1", "tagLicenciement"},
                            {"Les avantages en nature (Logement, Véhicule)", "Impact sur l'assiette des cotisations de prévoyance sociale.", "catSocial", "exp3", "tagCNPS"}
                        };

                        int dayOffset = 1;
                        for (String[] row : data) {
                            com.flinsc.legal.api.model.AnalysisCategory cat = row[2].equals("catTravail") ? catTravail : (row[2].equals("catSocial") ? catSocial : catContentieux);
                            com.flinsc.legal.api.model.Expert exp = row[3].equals("exp1") ? exp1 : (row[3].equals("exp2") ? exp2 : (row[3].equals("exp3") ? exp3 : exp4));
                            com.flinsc.legal.api.model.AnalysisTag tag = row[4].equals("tagCDD") ? tagCDD : (row[4].equals("tagLicenciement") ? tagLicenciement : (row[4].equals("tagCNPS") ? tagCNPS : tagSyndicat));

                            String slug = row[0].toLowerCase().replaceAll("[^a-z0-9]", "-").replaceAll("-+", "-");

                            // Create unique HTML variation for realism
                            String localizedHtml = "<h2>Résumé</h2><p><b>" + row[1] + "</b></p>" + baseHtml;

                            com.flinsc.legal.api.model.Analysis analysis = new com.flinsc.legal.api.model.Analysis(
                                null, row[0], slug, row[1], localizedHtml, 
                                LocalDateTime.now().minusDays(dayOffset).minusHours(dayOffset * 3), 
                                "PUBLISHED", 
                                5 + (dayOffset * 2), // reading time variations
                                120 + (dayOffset * 15), // views
                                exp, cat, java.util.Set.of(tag)
                            );
                            analysesToSave.add(analysis);
                            dayOffset++;
                        }
                        
                        analysisRepository.saveAll(analysesToSave);
                }

                if (toolRepository.count() == 0) {
                        List<com.flinsc.legal.api.model.Tool> toolsToSave = new java.util.ArrayList<>();
                        
                        String[][] toolData = {
                            // CONTRATS
                            {"Contrat à Durée Indéterminée (CDI)", "Modèle exhaustif de CDI respectant le Code du travail ivoirien (Loi n° 2015-532). Clauses de confidentialité et non-concurrence incluses.", "Contrats", "Word", "35 KB"},
                            {"Contrat à Durée Déterminée (CDD)", "Modèle pour besoin temporaire avec spécification du terme et conditions de renouvellement strictes.", "Contrats", "Word", "32 KB"},
                            {"Contrat d'Apprentissage", "Contrat tripartite pour l'embauche d'un apprenti (14 - 24 ans) en atelier ou entreprise.", "Contrats", "Word", "28 KB"},
                            {"Contrat de Stage de Qualification", "Convention de stage pour l'acquisition d'une expérience professionnelle rémunérée selon le barème minimum.", "Contrats", "Word", "25 KB"},
                            {"Avenant au Contrat de Travail", "Modèle pour modifier des conditions substantielles (rémunération, lieu de travail, durée).", "Contrats", "Word", "20 KB"},
                            {"Contrat de Prestation de Service", "Pour travailler avec des consultants ou freelances (Hors cadre du salariat).", "Contrats", "Word", "40 KB"},
                            {"Contrat de Télétravail", "Avenant ou contrat initial intégrant les spécificités du télétravail (indemnités, horaires contrôlés).", "Contrats", "Word", "33 KB"},
                            {"Contrat de Travail Temporaire (Intérim)", "Contrat tripartite liant l'ETT, l'entreprise utilisatrice et le travailleur intérimaire.", "Contrats", "Word", "38 KB"},
                            {"Contrat de Travailleur Étranger", "Modèle avec clauses spécifiques relatives à l'expatriation et au rapatriement.", "Contrats", "Word", "45 KB"},
                            {"Contrat d'Engagement à l'Essai", "Document isolé court pour formaliser une période d'essai avant la conclusion définitive d'un CDI.", "Contrats", "Word", "18 KB"},
                            
                            // MODELES
                            {"Lettre de Licenciement pour Motif Personnel", "Notification formelle de licenciement après le délai de carence post-entretien.", "Modèles", "Word", "15 KB"},
                            {"Mise en demeure pour abandon de poste", "Sommation avec accusé de réception exigeant la reprise immédiate du poste.", "Modèles", "Word", "12 KB"},
                            {"Attestation de Travail", "Modèle attestant de l'emploi du salarié, sans motif de départ.", "Modèles", "PDF", "10 KB"},
                            {"Certificat de Travail", "Document d'inventaire des fonctions occupées, remis obligatoirement au départ.", "Modèles", "PDF", "12 KB"},
                            {"Lettre d'Avertissement Disciplinaire", "Premier degré de sanction avec rappel au règlement intérieur.", "Modèles", "Word", "14 KB"},
                            {"Convocation à un entretien préalable", "Convocation respectant le délai légal avant toute décision de licenciement.", "Modèles", "Word", "13 KB"},
                            {"Lettre de Démission", "Modèle type pour le salarié souhaitant rompre son CDI avec respect du préavis.", "Modèles", "Word", "11 KB"},
                            {"Demande de congés payés", "Formulaire interne officiel pour la planification des congés annuels.", "Modèles", "Excel", "20 KB"},
                            {"Accord de Rupture Amiable", "Protocole d'accord transactionnel pour éviter un contentieux prud'homal.", "Modèles", "Word", "45 KB"},
                            {"Titre de congé annuel", "Fiche légale justifiant du versement de l'allocation congé et du départ effectif.", "Modèles", "PDF", "25 KB"},

                            // GUIDES
                            {"Guide de déclaration CNPS E-Cotisations", "Tutoriel étape par étape pour télédéclarer vos cotisations à la CNPS.", "Guides pratiques", "PDF", "4.2 MB"},
                            {"Barème des Indemnités de Licenciement", "Grille de calcul selon l'ancienneté du travailleur et la convention applicable.", "Guides pratiques", "PDF", "2.1 MB"},
                            {"Procédure d'Élection des Délégués du Personnel", "Guide calendaire pour organiser les élections obligatoires en entreprise.", "Guides pratiques", "PDF", "3.0 MB"},
                            {"Le Travailleur Étranger en Côte d'Ivoire", "Démarches pour l'obtention du visa de travail et carte de séjour.", "Guides pratiques", "PDF", "1.5 MB"},
                            {"Calcul des Heures Supplémentaires", "Taux de majoration (15%, 50%, 75%, 100%) selon le Code du Travail.", "Guides pratiques", "PDF", "1.8 MB"},
                            {"Mémento de l'Inspection du Travail", "Comment gérer un contrôle de l'Inspection et quels registres tenir à jour.", "Guides pratiques", "PDF", "5.4 MB"},
                            {"Mettre en place le CHSCT", "Obligations sur le Comité d'Hygiène, Sécurité et Conditions de Travail.", "Guides pratiques", "PDF", "3.2 MB"},
                            {"Fiscalité des salaires (ITS, IGR, Solidarité)", "Comprendre les retenues à la source sur le bulletin de paie ivoirien.", "Guides pratiques", "Excel", "1.1 MB"},
                            {"Accident du travail : Démarches", "Procédure d'extrême urgence et déclaration formulaire CNPS.", "Guides pratiques", "PDF", "2.5 MB"},
                            {"Guide de gestion de la Paie", "L'essentiel pour construire un bulletin de salaire conforme en CI.", "Guides pratiques", "PDF", "8.0 MB"}
                        };

                        int daysAgo = 1;
                        for (String[] row : toolData) {
                            String title = row[0];
                            String desc = row[1];
                            String cat = row[2];
                            String format = row[3];
                            String size = row[4];
                            
                            // Generate dummy URLs based on format
                            String extension = format.equalsIgnoreCase("Word") ? "docx" : 
                                               format.equalsIgnoreCase("Excel") ? "xlsx" : "pdf";
                            String url = "https://example.com/assets/" + title.toLowerCase().replaceAll("[^a-z0-9]", "-") + "." + extension;
                            
                            // Formulate nice html desc
                            String htmlDesc = "<p><strong>" + title + "</strong></p><p>" + desc + "</p><p><em>Veuillez télécharger le document ci-joint et l'adapter à l'entête de votre entreprise. </em></p>";

                            toolsToSave.add(new com.flinsc.legal.api.model.Tool(
                                null, title, htmlDesc, cat, url, format, size, 
                                LocalDateTime.now().minusDays(daysAgo), 
                                40 + (daysAgo * 12) // random looking views
                            ));
                            daysAgo++;
                        }

                        toolRepository.saveAll(toolsToSave);
                }
        }
}
