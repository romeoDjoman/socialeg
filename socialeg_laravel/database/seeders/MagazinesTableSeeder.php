<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;

class MagazinesTableSeeder extends Seeder
{

    /**
     * Auto generated seed file
     *
     * @return void
     */
    public function run()
    {
        

        \DB::table('magazines')->delete();
        
        \DB::table('magazines')->insert(array (
            0 => 
            array (
                'id' => 1,
                'title' => 'Revue Ivoirienne de Droit du Travail',
                'description' => 'Le trimestriel de référence des praticiens du droit social en Côte d\'Ivoire.',
                'issue_number' => 'N° 45 - Été 2026',
                'published_date' => '2026-06-28',
                'cover_image_path' => NULL,
                'pdf_file_path' => NULL,
                'is_premium' => false,
                'created_at' => '2026-07-08 06:16:16',
                'updated_at' => '2026-07-08 06:16:16',
                'status' => 'PUBLISHED',
            ),
            1 => 
            array (
                'id' => 2,
                'title' => 'Mag RH & Social',
                'description' => 'Dossier spécial sur la digitalisation de la fonction RH et la gestion de la paie.',
                'issue_number' => 'N° 12 - Juin 2026',
                'published_date' => '2026-06-27',
                'cover_image_path' => NULL,
                'pdf_file_path' => NULL,
                'is_premium' => false,
                'created_at' => '2026-07-08 06:16:16',
                'updated_at' => '2026-07-08 06:16:16',
                'status' => 'PUBLISHED',
            ),
            2 => 
            array (
                'id' => 3,
                'title' => 'Les Cahiers de la Fonction Publique',
                'description' => 'L\'actualité statutaire et jurisprudentielle des agents de l\'État.',
                'issue_number' => 'Vol. 3 - 2026',
                'published_date' => '2026-06-30',
                'cover_image_path' => NULL,
                'pdf_file_path' => NULL,
                'is_premium' => false,
                'created_at' => '2026-07-08 06:16:16',
                'updated_at' => '2026-07-08 06:16:16',
                'status' => 'PUBLISHED',
            ),
            3 => 
            array (
                'id' => 4,
                'title' => 'L\'Essentiel du Droit Social',
                'description' => 'Synthèse des arrêts marquants de la Cour d\'Appel d\'Abidjan en matière sociale.',
                'issue_number' => 'Mensuel - Mai 2026',
                'published_date' => '2026-06-07',
                'cover_image_path' => NULL,
                'pdf_file_path' => NULL,
                'is_premium' => true,
                'created_at' => '2026-07-08 06:16:16',
                'updated_at' => '2026-07-08 06:16:16',
                'status' => 'PUBLISHED',
            ),
            4 => 
            array (
                'id' => 5,
                'title' => 'Revue Juridique Socialeg',
                'description' => 'Notre édition exclusive décryptant les lois adoptées au premier semestre.',
                'issue_number' => 'N° 02 - Spécial Réformes',
                'published_date' => '2026-05-31',
                'cover_image_path' => NULL,
                'pdf_file_path' => NULL,
                'is_premium' => true,
                'created_at' => '2026-07-08 06:16:16',
                'updated_at' => '2026-07-08 06:16:16',
                'status' => 'PUBLISHED',
            ),
            5 => 
            array (
                'id' => 6,
                'title' => 'Revue Ivoirienne de Droit du Travail',
                'description' => 'Le trimestriel de référence des praticiens du droit social en Côte d\'Ivoire.',
                'issue_number' => 'N° 45 - Été 2026',
                'published_date' => '2026-05-21',
                'cover_image_path' => 'magazines/covers/cover_6a4deb8504b73.jpg',
                'pdf_file_path' => NULL,
                'is_premium' => false,
                'created_at' => '2026-07-08 06:17:41',
                'updated_at' => '2026-07-08 06:17:41',
                'status' => 'PUBLISHED',
            ),
            6 => 
            array (
                'id' => 7,
                'title' => 'Mag RH & Social',
                'description' => 'Dossier spécial sur la digitalisation de la fonction RH et la gestion de la paie.',
                'issue_number' => 'N° 12 - Juin 2026',
                'published_date' => '2026-05-20',
                'cover_image_path' => 'magazines/covers/cover_6a4deb8523603.jpg',
                'pdf_file_path' => NULL,
                'is_premium' => true,
                'created_at' => '2026-07-08 06:17:41',
                'updated_at' => '2026-07-08 06:17:41',
                'status' => 'PUBLISHED',
            ),
            7 => 
            array (
                'id' => 8,
                'title' => 'Les Cahiers de la Fonction Publique',
                'description' => 'L\'actualité statutaire et jurisprudentielle des agents de l\'État.',
                'issue_number' => 'Vol. 3 - 2026',
                'published_date' => '2026-06-19',
                'cover_image_path' => 'magazines/covers/cover_6a4deb8542e3f.jpg',
                'pdf_file_path' => NULL,
                'is_premium' => false,
                'created_at' => '2026-07-08 06:17:41',
                'updated_at' => '2026-07-08 06:17:41',
                'status' => 'PUBLISHED',
            ),
            8 => 
            array (
                'id' => 9,
                'title' => 'L\'Essentiel du Droit Social',
                'description' => 'Synthèse des arrêts marquants de la Cour d\'Appel d\'Abidjan en matière sociale.',
                'issue_number' => 'Mensuel - Mai 2026',
                'published_date' => '2026-07-01',
                'cover_image_path' => 'magazines/covers/cover_6a4deb8567d5a.jpg',
                'pdf_file_path' => NULL,
                'is_premium' => false,
                'created_at' => '2026-07-08 06:17:41',
                'updated_at' => '2026-07-08 06:17:41',
                'status' => 'PUBLISHED',
            ),
            9 => 
            array (
                'id' => 10,
                'title' => 'Revue Juridique Socialeg',
                'description' => 'Notre édition exclusive décryptant les lois adoptées au premier semestre.',
                'issue_number' => 'N° 02 - Spécial Réformes',
                'published_date' => '2026-05-23',
                'cover_image_path' => 'magazines/covers/cover_6a4deb858773d.jpg',
                'pdf_file_path' => NULL,
                'is_premium' => true,
                'created_at' => '2026-07-08 06:17:41',
                'updated_at' => '2026-07-08 06:17:41',
                'status' => 'PUBLISHED',
            ),
        ));
        
        
    }
}