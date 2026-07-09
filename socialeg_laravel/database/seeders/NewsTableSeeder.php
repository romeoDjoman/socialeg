<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;

class NewsTableSeeder extends Seeder
{

    /**
     * Auto generated seed file
     *
     * @return void
     */
    public function run()
    {
        

        \DB::table('news')->delete();
        
        \DB::table('news')->insert(array (
            0 => 
            array (
                'id' => 3,
                'title' => 'Fonction Publique : Concours Administratifs 2026',
                'excerpt' => 'Le calendrier et les modalités des concours administratifs 2026 sont désormais disponibles. Des cours de préparation en direct sont organisés.',
                'content' => 'Le **Ministère d\'État, Ministère de la Fonction Publique et de la Modernisation de l\'Administration** a publié le chronogramme des concours administratifs pour l\'année 2026.

Les candidats peuvent désormais consulter leurs convocations pour les compositions écrites et assistées par ordinateur directement sur le site internet officiel **www.fonctionpublique.gouv.ci** à compter du **10 juin 2026**.

Innovation majeure cette année, des **cours de préparation en ligne (LIVE)** sont proposés à tous les candidats inscrits. Ces cours se tiennent tous les **samedis et dimanches à partir de 08h**, du **30 mai au 21 juin 2026**. Par ailleurs, les candidats aux concours professionnels d\'entrée en 2027 à l\'**Ecole Nationale d\'Administration (ENA)** sont informés que les convocations pour la phase d\'admissibilité sont également disponibles.

[Source officielle : Fonction Publique CI](https://gucaci.ciconcours.com)',
                    'category' => 'ADMINISTRATION',
                    'publish_date' => '2026-07-06 06:59:26',
                    'image_path' => 'news/news_real_3.png',
                    'created_at' => '2026-07-08 04:59:26',
                    'updated_at' => '2026-07-08 05:23:10',
                    'color_hex' => '#27ae60',
                    'status' => 'PUBLISHED',
                ),
                1 => 
                array (
                    'id' => 5,
                    'title' => 'Code du Travail et PME : Éviter les lourdes sanctions prud\'homales',
                    'excerpt' => 'Un non-respect des règles de licenciement ou du SMIG peut coûter jusqu\'à 36 mois de salaire de dommages et intérêts à un employeur.',
                'content' => 'Pour les Petites et Moyennes Entreprises (PME) ivoiriennes, la maîtrise du Code du Travail est vitale. En 2026, l\'application stricte des règles concernant les contrats, les licenciements et le respect du **SMIG à 75 000 FCFA** est sous haute surveillance.

Une erreur dans la rédaction d\'un CDD, un licenciement mal conduit ou le paiement d\'un salaire inférieur au SMIG peuvent exposer le dirigeant à des condamnations sévères. Devant le **Tribunal du Travail d\'Abidjan**, les dommages-intérêts accordés aux salariés lésés peuvent atteindre jusqu\'à **36 mois de salaire**.

Les employeurs sont fortement incités à se faire accompagner par des experts RH ou à utiliser des modèles de contrats conformes pour sécuriser leurs relations de travail et éviter des litiges coûteux.

[Source : Cabinet GEDBERED](https://www.gedbered.com/blog/code-du-travail-pme-cote-divoire.html)',
                    'category' => 'FLASH INFO',
                    'publish_date' => '2026-07-06 20:59:26',
                    'image_path' => 'news/news_real_5.png',
                    'created_at' => '2026-07-08 04:59:26',
                    'updated_at' => '2026-07-08 05:23:10',
                    'color_hex' => '#8e44ad',
                    'status' => 'PUBLISHED',
                ),
                2 => 
                array (
                    'id' => 6,
                    'title' => 'Grève de 72h dans la Fonction Publique : Le Cosyfoci dépose un préavis',
                    'excerpt' => 'Les syndicats de la fonction publique menacent d\'une grève pour faire entendre leurs revendications sur les conditions de travail.',
                'content' => 'Le climat social s\'agite au sein de l\'administration publique. Les fonctionnaires, réunis au sein du **Collectif des Syndicats des fonctionnaires de Côte d\'Ivoire (Cosyfoci)**, ont déposé un préavis de grève pour une durée de **72 heures**.

Cette décision fait suite à l\'absence de résolution de plusieurs revendications liées aux primes, aux avancements et à l\'amélioration générale des conditions de travail des agents de l\'État.

Le Ministère de la Fonction Publique a réagi en appelant les différentes parties au dialogue social pour trouver un terrain d\'entente et éviter cette paralysie de l\'administration. Des négociations sont actuellement en cours avec les partenaires sociaux en cette année 2026.

[Source : Presse et PSI](https://publicservices.international)',
                    'category' => 'ÉCONOMIE & SOCIAL',
                    'publish_date' => '2026-06-29 10:59:26',
                    'image_path' => 'news/news_real_6.jpg',
                    'created_at' => '2026-07-08 04:59:26',
                    'updated_at' => '2026-07-08 05:23:10',
                    'color_hex' => '#d35400',
                    'status' => 'PUBLISHED',
                ),
                3 => 
                array (
                    'id' => 4,
                    'title' => 'Accident du Travail : L\'importance du délai de déclaration de 48 heures',
                    'excerpt' => 'Rappel des obligations de l\'employeur et des délais de prescription pour la déclaration des accidents du travail et maladies professionnelles.',
                    'content' => 'La déclaration d\'un accident du travail ou d\'une maladie professionnelle est strictement encadrée par le Code de Prévoyance Sociale ivoirien. Une erreur ou un retard peut entraîner des conséquences juridiques importantes pour l\'entreprise.

Conformément à **l\'article 71 du Code de prévoyance sociale**, l\'employeur est tenu de déclarer à la **CNPS** tout accident du travail survenu ou toute maladie professionnelle constatée dans un **délai de 48 heures** après en avoir eu connaissance.

De son côté, le travailleur ou ses représentants disposent d\'un **délai de prescription de deux ans** à compter du jour de l\'accident ou de la première constatation médicale pour faire valoir ses droits. Dépassé ce délai, le travailleur risque d\'être forclos et de perdre son droit à l\'indemnisation et à la prise en charge médicale.

[Source : Code de Prévoyance Sociale Ivoirien](https://www.cnps.ci)',
                        'category' => 'LÉGISLATION',
                        'publish_date' => '2026-06-27 11:59:26',
                        'image_path' => 'news/news_real_4.jpg',
                        'created_at' => '2026-07-08 04:59:26',
                        'updated_at' => '2026-07-08 05:23:10',
                        'color_hex' => '#c0392b',
                        'status' => 'PUBLISHED',
                    ),
                    4 => 
                    array (
                        'id' => 7,
                        'title' => 'Campagne SOCIAL 2026 de la CNPS',
                        'excerpt' => 'La CNPS lance une vaste campagne de mobilisation pour rapprocher la protection sociale des populations locales.',
                    'content' => 'La **Caisse Nationale de Prévoyance Sociale (CNPS)** intensifie ses actions de terrain avec l\'opération « SOCIAL 2026 : UNE MOBILISATION QUI RAPPROCHE LA PROTECTION SOCIALE DES POPULATIONS ! ».

Cette initiative, qui se déploie du **22 au 26 juin 2026**, vise à sensibiliser les travailleurs du secteur informel, les artisans et les indépendants sur l\'importance de s\'affilier à la sécurité sociale. Des équipes mobiles parcourent différentes localités pour faciliter les enrôlements directs.

La CNPS rappelle que la retraite et la prise en charge des accidents ne doivent plus être un privilège exclusif des salariés du secteur formel, mais un droit accessible à tous les Ivoiriens travaillant à leur propre compte grâce au régime spécifique des travailleurs indépendants (RSTI).

[Source : CNPS Côte d\'Ivoire](https://www.facebook.com/IPSCNPS)',
                        'category' => 'ADMINISTRATION',
                        'publish_date' => '2026-06-29 06:59:26',
                        'image_path' => 'news/news_real_7.jpg',
                        'created_at' => '2026-07-08 04:59:26',
                        'updated_at' => '2026-07-08 05:23:10',
                        'color_hex' => '#16a085',
                        'status' => 'PUBLISHED',
                    ),
                    5 => 
                    array (
                        'id' => 1,
                        'title' => 'Réforme des pensions CNPS : la pension minimum doublée',
                        'excerpt' => 'Le Président de la République a décidé de doubler la pension minimum du secteur privé, une mesure majeure qui renforce les droits des retraités et des orphelins.',
                        'content' => 'Le Gouvernement ivoirien vient d\'annoncer une réforme historique pour les travailleurs du secteur privé. Sous l\'égide du Président de la République, la **pension minimum du secteur privé sera doublée**, renforçant considérablement les droits des retraités et des orphelins.

Selon le Ministre de l\'Emploi et de la Protection Sociale, **Me Adama Kamara**, ces mesures entreront en vigueur **dès la fin du mois d\'octobre 2025**. Cette réforme s\'inscrit dans un bouquet de réformes paramétriques visant à améliorer le niveau de vie des assurés gérés par la **Caisse Nationale de Prévoyance Sociale (CNPS)** et de leurs ayants droit.

Ce réajustement permet de garantir la viabilité du régime de retraite à long terme, tout en offrant aux travailleurs ivoiriens des conditions de vie plus dignes après leur carrière professionnelle.

[Source officielle : Ministère de l\'Emploi et de la Protection Sociale](https://www.emploi.gouv.ci/actualite/152)',
                            'category' => 'LÉGISLATION',
                            'publish_date' => '2026-07-06 05:59:26',
                            'image_path' => 'news/news_real_1.jpeg',
                            'created_at' => '2026-07-08 04:59:26',
                            'updated_at' => '2026-07-08 05:23:10',
                            'color_hex' => '#0052cc',
                            'status' => 'PUBLISHED',
                        ),
                        6 => 
                        array (
                            'id' => 2,
                            'title' => 'Les Syndicats appellent à une revalorisation du SMIG à 150 000 FCFA',
                            'excerpt' => 'À l\'occasion du 1er mai, les principales centrales syndicales ont exprimé leurs doléances, incluant une hausse significative du SMIG face au coût de la vie.',
                        'content' => 'Le **Salaire Minimum Interprofessionnel Garanti (SMIG)**, actuellement fixé à **75 000 FCFA** depuis le 1er janvier 2023, est au cœur des débats sociaux en Côte d\'Ivoire. Face à l\'inflation et au coût de la vie élevé, particulièrement à Abidjan, les syndicats réclament un effort supplémentaire.

Lors de la célébration de la fête du travail le **1er mai 2026**, les organisations syndicales telles que **Dignité**, **Humanisme** et l\'**UGTCI** ont déposé un cahier de doléances appelant à une revalorisation du SMIG à **150 000 FCFA**.

Bien que la hausse précédente de 60 000 à 75 000 FCFA ait été saluée, les syndicats soulignent que les loyers et les transports absorbent la majeure partie des gains obtenus. Les négociations sociales devraient s\'orienter vers l\'amélioration de la Couverture Maladie Universelle (CMU) et des primes de transport si une hausse salariale n\'est pas actée dans l\'immédiat.

[Source : Presse Nationale](https://www.facebook.com/7infoci)',
                            'category' => 'ÉCONOMIE & SOCIAL',
                            'publish_date' => '2026-07-01 04:59:26',
                            'image_path' => 'news/news_real_2.jpg',
                            'created_at' => '2026-07-08 04:59:26',
                            'updated_at' => '2026-07-08 05:23:10',
                            'color_hex' => '#e67e22',
                            'status' => 'PUBLISHED',
                        ),
                    ));
        
        
    }
}