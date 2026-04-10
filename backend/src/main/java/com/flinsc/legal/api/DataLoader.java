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
                        Category publications = new Category(null, "publications", "Publications", "Publications",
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
        }
}
