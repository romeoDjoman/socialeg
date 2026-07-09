<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;

class AnalysesTableSeeder extends Seeder
{

    /**
     * Auto generated seed file
     *
     * @return void
     */
    public function run()
    {
        

        \DB::table('analyses')->delete();
        
        \DB::table('analyses')->insert(array (
            0 => 
            array (
                'id' => 1,
                'title' => 'La Réforme du Code du Travail : Ce qui change pour les CDD',
                'slug' => 'la-reforme-du-code-du-travail-ce-qui-change-pour-les-cdd',
                'excerpt' => 'Une analyse approfondie des nouvelles dispositions concernant les contrats à durée déterminée en Côte d\'Ivoire.',
                'content' => '<h2>La Réforme du Code du Travail : Ce qui change pour les CDD</h2><p>Une analyse approfondie des nouvelles dispositions concernant les contrats à durée déterminée en Côte d\'Ivoire.</p><p>Ceci est le contenu détaillé de l\'analyse juridique. Dans cette section, les experts de Socialeg décortiquent les enjeux de ce sujet brûlant de l\'actualité du droit social en Côte d\'Ivoire...</p>',
                'status' => 'PUBLISHED',
                'published_at' => '2026-06-21 06:17:39',
                'view_count' => 330,
                'reading_time_minutes' => 10,
                'expert_id' => NULL,
                'category_id' => 2,
                'is_premium' => false,
                'created_at' => '2026-07-08 06:17:39',
                'updated_at' => '2026-07-08 06:17:39',
                'image_path' => 'analyses/analyse_6a4deb83a4e0f.jpg',
            ),
            1 => 
            array (
                'id' => 2,
                'title' => 'Le Télétravail en Côte d\'Ivoire : Vide Juridique ou Opportunité ?',
                'slug' => 'le-teletravail-en-cote-divoire-vide-juridique-ou-opportunite',
                'excerpt' => 'Comment les entreprises ivoiriennes s\'adaptent-elles au télétravail face à une législation encore silencieuse ?',
                'content' => '<h2>Le Télétravail en Côte d\'Ivoire : Vide Juridique ou Opportunité ?</h2><p>Comment les entreprises ivoiriennes s\'adaptent-elles au télétravail face à une législation encore silencieuse ?</p><p>Ceci est le contenu détaillé de l\'analyse juridique. Dans cette section, les experts de Socialeg décortiquent les enjeux de ce sujet brûlant de l\'actualité du droit social en Côte d\'Ivoire...</p>',
                'status' => 'PUBLISHED',
                'published_at' => '2026-06-17 06:17:39',
                'view_count' => 371,
                'reading_time_minutes' => 7,
                'expert_id' => NULL,
                'category_id' => 3,
                'is_premium' => false,
                'created_at' => '2026-07-08 06:17:39',
                'updated_at' => '2026-07-08 06:17:39',
                'image_path' => 'analyses/analyse_6a4deb83c54b2.jpg',
            ),
            2 => 
            array (
                'id' => 3,
                'title' => 'Droit de Grève et Continuité du Service Public',
                'slug' => 'droit-de-greve-et-continuite-du-service-public',
                'excerpt' => 'Étude des récentes jurisprudences de la Cour Suprême sur les limites du droit de grève.',
                'content' => '<h2>Droit de Grève et Continuité du Service Public</h2><p>Étude des récentes jurisprudences de la Cour Suprême sur les limites du droit de grève.</p><p>Ceci est le contenu détaillé de l\'analyse juridique. Dans cette section, les experts de Socialeg décortiquent les enjeux de ce sujet brûlant de l\'actualité du droit social en Côte d\'Ivoire...</p>',
                'status' => 'PUBLISHED',
                'published_at' => '2026-06-11 06:17:39',
                'view_count' => 465,
                'reading_time_minutes' => 6,
                'expert_id' => NULL,
                'category_id' => 4,
                'is_premium' => false,
                'created_at' => '2026-07-08 06:17:39',
                'updated_at' => '2026-07-08 06:17:39',
                'image_path' => 'analyses/analyse_6a4deb83e4447.jpg',
            ),
            3 => 
            array (
                'id' => 4,
                'title' => 'La Protection Sociale des Travailleurs Indépendants',
                'slug' => 'la-protection-sociale-des-travailleurs-independants',
                'excerpt' => 'La CNPS étend sa couverture : analyse des nouveaux mécanismes de protection pour les non-salariés.',
                'content' => '<h2>La Protection Sociale des Travailleurs Indépendants</h2><p>La CNPS étend sa couverture : analyse des nouveaux mécanismes de protection pour les non-salariés.</p><p>Ceci est le contenu détaillé de l\'analyse juridique. Dans cette section, les experts de Socialeg décortiquent les enjeux de ce sujet brûlant de l\'actualité du droit social en Côte d\'Ivoire...</p>',
                'status' => 'PUBLISHED',
                'published_at' => '2026-06-09 06:17:40',
                'view_count' => 350,
                'reading_time_minutes' => 13,
                'expert_id' => NULL,
                'category_id' => 3,
                'is_premium' => true,
                'created_at' => '2026-07-08 06:17:40',
                'updated_at' => '2026-07-08 06:17:40',
                'image_path' => 'analyses/analyse_6a4deb840f07d.jpg',
            ),
            4 => 
            array (
                'id' => 5,
                'title' => 'Harcèlement au Travail : Les Nouveaux Moyens de Recours',
                'slug' => 'harcelement-au-travail-les-nouveaux-moyens-de-recours',
                'excerpt' => 'Un éclairage sur les procédures disciplinaires et pénales disponibles pour les victimes en entreprise.',
                'content' => '<h2>Harcèlement au Travail : Les Nouveaux Moyens de Recours</h2><p>Un éclairage sur les procédures disciplinaires et pénales disponibles pour les victimes en entreprise.</p><p>Ceci est le contenu détaillé de l\'analyse juridique. Dans cette section, les experts de Socialeg décortiquent les enjeux de ce sujet brûlant de l\'actualité du droit social en Côte d\'Ivoire...</p>',
                'status' => 'PUBLISHED',
                'published_at' => '2026-07-04 06:17:40',
                'view_count' => 84,
                'reading_time_minutes' => 15,
                'expert_id' => NULL,
                'category_id' => 4,
                'is_premium' => false,
                'created_at' => '2026-07-08 06:17:40',
                'updated_at' => '2026-07-08 06:17:40',
                'image_path' => 'analyses/analyse_6a4deb842ef0a.jpg',
            ),
            5 => 
            array (
                'id' => 6,
                'title' => 'Les Conventions Collectives dans le Secteur Portuaire',
                'slug' => 'les-conventions-collectives-dans-le-secteur-portuaire',
                'excerpt' => 'Quels sont les acquis sociaux des dockers suite aux dernières négociations collectives ?',
                'content' => '<h2>Les Conventions Collectives dans le Secteur Portuaire</h2><p>Quels sont les acquis sociaux des dockers suite aux dernières négociations collectives ?</p><p>Ceci est le contenu détaillé de l\'analyse juridique. Dans cette section, les experts de Socialeg décortiquent les enjeux de ce sujet brûlant de l\'actualité du droit social en Côte d\'Ivoire...</p>',
                'status' => 'PUBLISHED',
                'published_at' => '2026-06-28 06:17:40',
                'view_count' => 297,
                'reading_time_minutes' => 8,
                'expert_id' => NULL,
                'category_id' => 3,
                'is_premium' => false,
                'created_at' => '2026-07-08 06:17:40',
                'updated_at' => '2026-07-08 06:17:40',
                'image_path' => 'analyses/analyse_6a4deb844e7e4.jpg',
            ),
            6 => 
            array (
                'id' => 7,
                'title' => 'L\'Impact des Nouvelles Technologies sur le Droit à la Déconnexion',
                'slug' => 'limpact-des-nouvelles-technologies-sur-le-droit-a-la-deconnexion',
                'excerpt' => 'Le droit ivoirien est-il prêt à intégrer le droit à la déconnexion pour les cadres ?',
                'content' => '<h2>L\'Impact des Nouvelles Technologies sur le Droit à la Déconnexion</h2><p>Le droit ivoirien est-il prêt à intégrer le droit à la déconnexion pour les cadres ?</p><p>Ceci est le contenu détaillé de l\'analyse juridique. Dans cette section, les experts de Socialeg décortiquent les enjeux de ce sujet brûlant de l\'actualité du droit social en Côte d\'Ivoire...</p>',
                'status' => 'PUBLISHED',
                'published_at' => '2026-06-18 06:17:40',
                'view_count' => 455,
                'reading_time_minutes' => 11,
                'expert_id' => NULL,
                'category_id' => 2,
                'is_premium' => true,
                'created_at' => '2026-07-08 06:17:40',
                'updated_at' => '2026-07-08 06:17:40',
                'image_path' => 'analyses/analyse_6a4deb847041b.jpg',
            ),
            7 => 
            array (
                'id' => 8,
                'title' => 'L\'Emploi des Jeunes : Les Incitations Fiscales aux Entreprises',
                'slug' => 'lemploi-des-jeunes-les-incitations-fiscales-aux-entreprises',
                'excerpt' => 'Analyse des lois de finances récentes et de leur impact sur le recrutement des primo-demandeurs.',
                'content' => '<h2>L\'Emploi des Jeunes : Les Incitations Fiscales aux Entreprises</h2><p>Analyse des lois de finances récentes et de leur impact sur le recrutement des primo-demandeurs.</p><p>Ceci est le contenu détaillé de l\'analyse juridique. Dans cette section, les experts de Socialeg décortiquent les enjeux de ce sujet brûlant de l\'actualité du droit social en Côte d\'Ivoire...</p>',
                'status' => 'PUBLISHED',
                'published_at' => '2026-06-30 06:17:40',
                'view_count' => 106,
                'reading_time_minutes' => 3,
                'expert_id' => NULL,
                'category_id' => 2,
                'is_premium' => false,
                'created_at' => '2026-07-08 06:17:40',
                'updated_at' => '2026-07-08 06:17:40',
                'image_path' => 'analyses/analyse_6a4deb8491a16.jpg',
            ),
            8 => 
            array (
                'id' => 9,
                'title' => 'Licenciement pour Motif Économique : La Procédure Stricte',
                'slug' => 'licenciement-pour-motif-economique-la-procedure-stricte',
                'excerpt' => 'Rappel des étapes obligatoires et des indemnités prévues par le Code du Travail ivoirien.',
                'content' => '<h2>Licenciement pour Motif Économique : La Procédure Stricte</h2><p>Rappel des étapes obligatoires et des indemnités prévues par le Code du Travail ivoirien.</p><p>Ceci est le contenu détaillé de l\'analyse juridique. Dans cette section, les experts de Socialeg décortiquent les enjeux de ce sujet brûlant de l\'actualité du droit social en Côte d\'Ivoire...</p>',
                'status' => 'PUBLISHED',
                'published_at' => '2026-06-30 06:17:40',
                'view_count' => 160,
                'reading_time_minutes' => 3,
                'expert_id' => NULL,
                'category_id' => 2,
                'is_premium' => false,
                'created_at' => '2026-07-08 06:17:40',
                'updated_at' => '2026-07-08 06:17:40',
                'image_path' => 'analyses/analyse_6a4deb84b4c1f.jpg',
            ),
            9 => 
            array (
                'id' => 10,
                'title' => 'Santé et Sécurité au Travail : Les Obligations de l\'Employeur',
                'slug' => 'sante-et-securite-au-travail-les-obligations-de-lemployeur',
                'excerpt' => 'Focus sur les récentes inspections du travail et les mises en demeure dans le secteur du BTP.',
                'content' => '<h2>Santé et Sécurité au Travail : Les Obligations de l\'Employeur</h2><p>Focus sur les récentes inspections du travail et les mises en demeure dans le secteur du BTP.</p><p>Ceci est le contenu détaillé de l\'analyse juridique. Dans cette section, les experts de Socialeg décortiquent les enjeux de ce sujet brûlant de l\'actualité du droit social en Côte d\'Ivoire...</p>',
                'status' => 'PUBLISHED',
                'published_at' => '2026-06-08 06:17:40',
                'view_count' => 317,
                'reading_time_minutes' => 9,
                'expert_id' => NULL,
                'category_id' => 3,
                'is_premium' => true,
                'created_at' => '2026-07-08 06:17:40',
                'updated_at' => '2026-07-08 06:17:40',
                'image_path' => 'analyses/analyse_6a4deb84d8713.jpg',
            ),
        ));
        
        
    }
}