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
                                        "subscription", 9900.0, 150, "Flinsc Legal", 1245, 4.8,
                                        "Contenu du document de démonstration pour Code du travail de Côte d'Ivoire",
                                        code, LocalDateTime.now());
                        Resource t2 = new Resource(null, "Textes d'application du Code du travail",
                                        "Ensemble des textes réglementaires", "textes", "one-time", 15000.0, 200,
                                        "Flinsc Legal", 856, 4.6,
                                        "Contenu du document de démonstration pour Textes d'application du Code du travail",
                                        textes, LocalDateTime.now());
                        Resource t3 = new Resource(null, "Décret sur les congés payés",
                                        "Conditions et modalités d'attribution", "decrets", "free", 0.0, 15,
                                        "Flinsc Legal", 2341, 4.9,
                                        "Contenu du document de démonstration pour Décret sur les congés payés",
                                        decrets, LocalDateTime.now());
                        Resource t4 = new Resource(null, "Modèle de contrat de travail CDI",
                                        "Modèle conforme au Code du travail ivoirien", "modeles", "one-time", 5000.0, 5,
                                        "Flinsc Legal", 3421, 4.7,
                                        "Contenu du document de démonstration pour Modèle de contrat de travail CDI",
                                        modeles, LocalDateTime.now());

                        Resource ps1 = new Resource(null, "Code de prévoyance sociale",
                                        "Loi n° 99-477 du 2 août 1999", "code", "subscription", 9900.0, 120,
                                        "Flinsc Legal", 892, 4.7,
                                        "Contenu du document de démonstration pour Code de prévoyance sociale",
                                        codeSocial, LocalDateTime.now());
                        Resource ps3 = new Resource(null, "Décret sur les prestations",
                                        "Conditions d'attribution des prestations", "decrets", "free", 0.0, 20,
                                        "Flinsc Legal", 1876, 4.6,
                                        "Contenu du document de démonstration pour Décret sur les prestations",
                                        decretsSocial, LocalDateTime.now());

                        resourceRepository.saveAll(List.of(t1, t2, t3, t4, ps1, ps3));
                }
        }
}
