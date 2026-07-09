<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;

class LegalDocumentsTableSeeder extends Seeder
{

    /**
     * Auto generated seed file
     *
     * @return void
     */
    public function run()
    {
        

        \DB::table('legal_documents')->delete();
        
        \DB::table('legal_documents')->insert(array (
            0 => 
            array (
                'id' => 1,
                'title' => 'Arrêté n° 1 MTIC/CAB portant extension des dispositions de la Convention collective interprofessionnelle',
                'type' => 'ARRETE',
                'official_source' => 'Arrêté n° 1 MTIC/CAB du 3 janvier 1978',
                'promulgation_date' => '1978-01-03',
                'is_premium' => false,
                'domain_id' => 1,
                'created_at' => '2026-07-07 23:25:09',
                'updated_at' => '2026-07-07 23:25:09',
            ),
            1 => 
            array (
                'id' => 2,
            'title' => 'Arrêté n° 2250 portant détermination de la liste des travaux dangereux interdits aux enfants de moins de dix huit (18) ans',
                'type' => 'ARRETE',
                'official_source' => 'Arrêté n° 2250 du 14 mars 2005',
                'promulgation_date' => '2005-03-14',
                'is_premium' => false,
                'domain_id' => 1,
                'created_at' => '2026-07-07 23:25:09',
                'updated_at' => '2026-07-07 23:25:09',
            ),
            2 => 
            array (
                'id' => 3,
                'title' => 'Arrêté n° 009 révisant l’arrêté n° 2250 portant détermination de la liste des travaux dangereux interdits aux enfants de moins de 18 ans',
                'type' => 'ARRETE',
                'official_source' => 'Arrêté n° 009 MEMEASS/CAB du 19 janvier 2012',
                'promulgation_date' => '2012-01-19',
                'is_premium' => false,
                'domain_id' => 1,
                'created_at' => '2026-07-07 23:25:09',
                'updated_at' => '2026-07-07 23:25:09',
            ),
            3 => 
            array (
                'id' => 4,
                'title' => 'Arrêté n° 2015-855 portant application du barème des salaires minima catégoriels conventionnels de 2015',
                'type' => 'ARRETE',
                'official_source' => 'Arrêté n° 2015-855 du 30 décembre 2015',
                'promulgation_date' => '2015-12-30',
                'is_premium' => false,
                'domain_id' => 1,
                'created_at' => '2026-07-07 23:25:09',
                'updated_at' => '2026-07-07 23:25:09',
            ),
            4 => 
            array (
                'id' => 5,
            'title' => 'Code du Travail Ivoirien (2015)',
                'type' => 'CODE',
                'official_source' => 'Loi n° 2015-532 du 20 juillet 2015',
                'promulgation_date' => '2015-07-20',
                'is_premium' => false,
                'domain_id' => 1,
                'created_at' => '2026-07-07 23:25:09',
                'updated_at' => '2026-07-07 23:25:09',
            ),
            5 => 
            array (
                'id' => 6,
                'title' => 'Convention collective interprofessionnelle de la République de Côte d\'Ivoire',
                'type' => 'CONVENTION',
                'official_source' => 'Convention du 19 juillet 1977',
                'promulgation_date' => '1977-07-19',
                'is_premium' => false,
                'domain_id' => 1,
                'created_at' => '2026-07-07 23:25:09',
                'updated_at' => '2026-07-07 23:25:09',
            ),
            6 => 
            array (
                'id' => 7,
                'title' => 'Décret n° 63-65 portant institution d\'une Médaille d\'Honneur du Travail',
                'type' => 'DECREE',
                'official_source' => 'Décret n° 63-65 du 9 février 1963',
                'promulgation_date' => '1963-02-09',
                'is_premium' => false,
                'domain_id' => 1,
                'created_at' => '2026-07-07 23:25:09',
                'updated_at' => '2026-07-07 23:25:09',
            ),
            7 => 
            array (
                'id' => 8,
                'title' => 'Décret n° 94-218 portant création et organisation du Fonds d\'Insertion des Jeunes Diplômés et de Réinsertion des Déflatés',
                'type' => 'DECREE',
                'official_source' => 'Décret n° 94-218 du 20 avril 1994',
                'promulgation_date' => '1994-04-20',
                'is_premium' => false,
                'domain_id' => 1,
                'created_at' => '2026-07-07 23:25:09',
                'updated_at' => '2026-07-07 23:25:09',
            ),
            8 => 
            array (
                'id' => 9,
                'title' => 'Décret n° 95-542 relatif à la composition et à la durée du mandat des membres de la Commission Consultative du Travail',
                'type' => 'DECREE',
                'official_source' => 'Décret n° 95-542 du 14 juillet 1995',
                'promulgation_date' => '1995-07-14',
                'is_premium' => false,
                'domain_id' => 1,
                'created_at' => '2026-07-07 23:25:09',
                'updated_at' => '2026-07-07 23:25:09',
            ),
            9 => 
            array (
                'id' => 10,
                'title' => 'Annexe au Décret n° 96-209 relatif aux obligations des employeurs',
                'type' => 'DECREE',
                'official_source' => 'Annexe au Décret n° 96-209 du 7 mars 1996',
                'promulgation_date' => '1996-03-07',
                'is_premium' => false,
                'domain_id' => 1,
                'created_at' => '2026-07-07 23:25:09',
                'updated_at' => '2026-07-07 23:25:09',
            ),
            10 => 
            array (
                'id' => 11,
                'title' => 'Décret n° 96-286 relatif à l\'apprentissage',
                'type' => 'DECREE',
                'official_source' => 'Décret n° 96-286 du 3 avril 1996',
                'promulgation_date' => '1996-04-03',
                'is_premium' => false,
                'domain_id' => 1,
                'created_at' => '2026-07-07 23:25:09',
                'updated_at' => '2026-07-07 23:25:09',
            ),
            11 => 
            array (
                'id' => 12,
                'title' => 'Décret n° 96-192 relatif aux conditions de réduction ou de suppression des avantages acquis',
                'type' => 'DECREE',
                'official_source' => 'Décret n° 96-192 du 07 mars 1996',
                'promulgation_date' => '1996-03-07',
                'is_premium' => false,
                'domain_id' => 1,
                'created_at' => '2026-07-07 23:25:09',
                'updated_at' => '2026-07-07 23:25:09',
            ),
            12 => 
            array (
                'id' => 13,
                'title' => 'Décret n° 96-193 relatif aux bureaux de placement payant',
                'type' => 'DECREE',
                'official_source' => 'Décret n° 96-193 du 7 mars 1996',
                'promulgation_date' => '1996-03-07',
                'is_premium' => false,
                'domain_id' => 1,
                'created_at' => '2026-07-07 23:25:09',
                'updated_at' => '2026-07-07 23:25:09',
            ),
            13 => 
            array (
                'id' => 14,
                'title' => 'Décret n° 96-196 relatif aux conditions de constitution d\'une garantie financière ou cautionnement',
                'type' => 'DECREE',
                'official_source' => 'Décret n° 96-196 du 7 mars 1996',
                'promulgation_date' => '1996-03-07',
                'is_premium' => false,
                'domain_id' => 1,
                'created_at' => '2026-07-07 23:25:09',
                'updated_at' => '2026-07-07 23:25:09',
            ),
            14 => 
            array (
                'id' => 15,
                'title' => 'Décret n° 96-206 relatif au comité d\'hygiène, de sécurité et des conditions de travail',
                'type' => 'DECREE',
                'official_source' => 'Décret n° 96-206 du 7 mars 1996',
                'promulgation_date' => '1996-03-07',
                'is_premium' => false,
                'domain_id' => 1,
                'created_at' => '2026-07-07 23:25:09',
                'updated_at' => '2026-07-07 23:25:09',
            ),
            15 => 
            array (
                'id' => 16,
                'title' => 'Décret n° 96-208 relatif à la procédure de conciliation concernant le différend collectif du travail',
                'type' => 'DECREE',
                'official_source' => 'Décret n° 96-208 du 7 mars 1996',
                'promulgation_date' => '1996-03-07',
                'is_premium' => false,
                'domain_id' => 1,
                'created_at' => '2026-07-07 23:25:09',
                'updated_at' => '2026-07-07 23:25:09',
            ),
            16 => 
            array (
                'id' => 17,
                'title' => 'Décret n° 96-287 relatif au contrat de travail',
                'type' => 'DECREE',
                'official_source' => 'Décret n° 96-287 du 3 avril 1996',
                'promulgation_date' => '1996-04-03',
                'is_premium' => false,
                'domain_id' => 1,
                'created_at' => '2026-07-07 23:25:09',
                'updated_at' => '2026-07-07 23:25:09',
            ),
            17 => 
            array (
                'id' => 18,
                'title' => 'Décret n° 96-207 relatif aux délégués du personnel et aux délégués syndicaux',
                'type' => 'DECREE',
                'official_source' => 'Décret n° 96-207 du 7 mars 1996',
                'promulgation_date' => '1996-03-07',
                'is_premium' => false,
                'domain_id' => 1,
                'created_at' => '2026-07-07 23:25:09',
                'updated_at' => '2026-07-07 23:25:09',
            ),
            18 => 
            array (
                'id' => 19,
                'title' => 'Décret n° 96-203 relatif à la durée du travail',
                'type' => 'DECREE',
                'official_source' => 'Décret n° 96-203 du 7 mars 1996',
                'promulgation_date' => '1996-03-07',
                'is_premium' => false,
                'domain_id' => 1,
                'created_at' => '2026-07-07 23:25:09',
                'updated_at' => '2026-07-07 23:25:09',
            ),
            19 => 
            array (
                'id' => 20,
                'title' => 'Décret n° 96-285 relatif à la formation professionnelle',
                'type' => 'DECREE',
                'official_source' => 'Décret n° 96-285 du 3 avril 1996',
                'promulgation_date' => '1996-04-03',
                'is_premium' => false,
                'domain_id' => 1,
                'created_at' => '2026-07-07 23:25:09',
                'updated_at' => '2026-07-07 23:25:09',
            ),
            20 => 
            array (
                'id' => 21,
                'title' => 'Décret n° 96-201 relatif à l\'indemnité de licenciement',
                'type' => 'DECREE',
                'official_source' => 'Décret n° 96-201 du 7 mars 1996',
                'promulgation_date' => '1996-03-07',
                'is_premium' => false,
                'domain_id' => 1,
                'created_at' => '2026-07-07 23:25:09',
                'updated_at' => '2026-07-07 23:25:09',
            ),
            21 => 
            array (
                'id' => 22,
                'title' => 'Décret n° 96-205 déterminant la liste et le régime des jours fériés',
                'type' => 'DECREE',
                'official_source' => 'Décret n° 96-205 du 7 mars 1996',
                'promulgation_date' => '1996-03-07',
                'is_premium' => false,
                'domain_id' => 1,
                'created_at' => '2026-07-07 23:25:09',
                'updated_at' => '2026-07-07 23:25:09',
            ),
            22 => 
            array (
                'id' => 23,
                'title' => 'Décret n° 96-198 relatif aux conditions de suspension du contrat pour maladie du travailleur',
                'type' => 'DECREE',
                'official_source' => 'Décret n° 96-198 du 7 mars 1996',
                'promulgation_date' => '1996-03-07',
                'is_premium' => false,
                'domain_id' => 1,
                'created_at' => '2026-07-07 23:25:09',
                'updated_at' => '2026-07-07 23:25:09',
            ),
            23 => 
            array (
                'id' => 24,
                'title' => 'Décret n° 96-209 relatif aux obligations des employeurs',
                'type' => 'DECREE',
                'official_source' => 'Décret n° 96-209 du 7 mars 1996',
                'promulgation_date' => '1996-03-07',
                'is_premium' => false,
                'domain_id' => 1,
                'created_at' => '2026-07-07 23:25:09',
                'updated_at' => '2026-07-07 23:25:09',
            ),
            24 => 
            array (
                'id' => 25,
                'title' => 'Décret n° 96-195 relatif à l\'engagement à l\'essai et à la durée de la période d\'essai',
                'type' => 'DECREE',
                'official_source' => 'Décret n° 96-195 du 7 mars 1996',
                'promulgation_date' => '1996-03-07',
                'is_premium' => false,
                'domain_id' => 1,
                'created_at' => '2026-07-07 23:25:09',
                'updated_at' => '2026-07-07 23:25:09',
            ),
            25 => 
            array (
                'id' => 26,
                'title' => 'Décret n° 96-200 relatif à la durée du préavis de rupture de contrat de travail',
                'type' => 'DECREE',
                'official_source' => 'Décret n° 96-200 du 7 mars 1996',
                'promulgation_date' => '1996-03-07',
                'is_premium' => false,
                'domain_id' => 1,
                'created_at' => '2026-07-07 23:25:09',
                'updated_at' => '2026-07-07 23:25:09',
            ),
            26 => 
            array (
                'id' => 27,
                'title' => 'Décret n° 96-197 relatif au règlement intérieur',
                'type' => 'DECREE',
                'official_source' => 'Décret n° 96-197 du 7 mars 1996',
                'promulgation_date' => '1996-03-07',
                'is_premium' => false,
                'domain_id' => 1,
                'created_at' => '2026-07-07 23:25:09',
                'updated_at' => '2026-07-07 23:25:09',
            ),
            27 => 
            array (
                'id' => 28,
                'title' => 'Décret n° 96-202 relatif au travail à temps partiel',
                'type' => 'DECREE',
                'official_source' => 'Décret n° 96-202 du 7 mars 1996',
                'promulgation_date' => '1996-03-07',
                'is_premium' => false,
                'domain_id' => 1,
                'created_at' => '2026-07-07 23:25:09',
                'updated_at' => '2026-07-07 23:25:09',
            ),
            28 => 
            array (
                'id' => 29,
                'title' => 'Décret n° 96-204 relatif au travail de nuit',
                'type' => 'DECREE',
                'official_source' => 'Décret n° 96-204 du 7 mars 1996',
                'promulgation_date' => '1996-03-07',
                'is_premium' => false,
                'domain_id' => 1,
                'created_at' => '2026-07-07 23:25:09',
                'updated_at' => '2026-07-07 23:25:09',
            ),
            29 => 
            array (
                'id' => 30,
                'title' => 'Décret n° 96-194 relatif au travail temporaire',
                'type' => 'DECREE',
                'official_source' => 'Décret n° 96-194 du 7 mars 1996',
                'promulgation_date' => '1996-03-07',
                'is_premium' => false,
                'domain_id' => 1,
                'created_at' => '2026-07-07 23:25:09',
                'updated_at' => '2026-07-07 23:25:09',
            ),
            30 => 
            array (
                'id' => 31,
                'title' => 'Décret n° 96-199 relatif aux droits et obligations du travailleur mobilisé',
                'type' => 'DECREE',
                'official_source' => 'Décret n° 96-199 du 7 mars 1996',
                'promulgation_date' => '1996-03-07',
                'is_premium' => false,
                'domain_id' => 1,
                'created_at' => '2026-07-07 23:25:09',
                'updated_at' => '2026-07-07 23:25:09',
            ),
            31 => 
            array (
                'id' => 32,
                'title' => 'Décret n° 98-40 relatif au comité technique consultatif pour l\'étude des questions intéressant l\'hygiène et la sécurité des travailleurs',
                'type' => 'DECREE',
                'official_source' => 'Décret n° 98-40 du 28 janvier 1998',
                'promulgation_date' => '1998-01-28',
                'is_premium' => false,
                'domain_id' => 1,
                'created_at' => '2026-07-07 23:25:09',
                'updated_at' => '2026-07-07 23:25:09',
            ),
            32 => 
            array (
                'id' => 33,
                'title' => 'Décret n° 98-39 relatif au régime des congés payés relevant du Code du Travail',
                'type' => 'DECREE',
                'official_source' => 'Décret n° 98-39 du 28 janvier 1998',
                'promulgation_date' => '1998-01-28',
                'is_premium' => false,
                'domain_id' => 1,
                'created_at' => '2026-07-07 23:25:09',
                'updated_at' => '2026-07-07 23:25:09',
            ),
            33 => 
            array (
                'id' => 34,
                'title' => 'Décret n° 98-41 relatif aux conventions collectives de travail',
                'type' => 'DECREE',
                'official_source' => 'Décret n° 98-41 du 28 janvier 1998',
                'promulgation_date' => '1998-01-28',
                'is_premium' => false,
                'domain_id' => 1,
                'created_at' => '2026-07-07 23:25:09',
                'updated_at' => '2026-07-07 23:25:09',
            ),
            34 => 
            array (
                'id' => 35,
                'title' => 'Décret n° 98-38 relatif aux mesures générales d\'hygiène en milieu du travail',
                'type' => 'DECREE',
                'official_source' => 'Décret n° 98-38 du 28 janvier 1998',
                'promulgation_date' => '1998-01-28',
                'is_premium' => false,
                'domain_id' => 1,
                'created_at' => '2026-07-07 23:25:09',
                'updated_at' => '2026-07-07 23:25:09',
            ),
            35 => 
            array (
                'id' => 36,
            'title' => 'Décret n° 2013-791 portant revalorisation du Salaire Minimum Interprofessionnel Garanti (SMIG)',
                'type' => 'DECREE',
                'official_source' => 'Décret n° 2013-791 du 20 novembre 2013',
                'promulgation_date' => '2013-11-20',
                'is_premium' => false,
                'domain_id' => 1,
                'created_at' => '2026-07-07 23:25:09',
                'updated_at' => '2026-07-07 23:25:09',
            ),
            36 => 
            array (
                'id' => 37,
                'title' => 'Décret n° 2014-370 relatif au régime de la quotité cessible et de la quotité saisissable',
                'type' => 'DECREE',
                'official_source' => 'Décret n° 2014-370 du 18 juin 2014',
                'promulgation_date' => '2014-06-18',
                'is_premium' => false,
                'domain_id' => 1,
                'created_at' => '2026-07-07 23:25:09',
                'updated_at' => '2026-07-07 23:25:09',
            ),
            37 => 
            array (
                'id' => 38,
                'title' => 'Décret n° 2015-451 portant organisation et fonctionnement de l\'Agence Emploi Jeunes',
                'type' => 'DECREE',
                'official_source' => 'Décret n° 2015-451 du 24 juin 2015',
                'promulgation_date' => '2015-06-24',
                'is_premium' => false,
                'domain_id' => 1,
                'created_at' => '2026-07-07 23:25:09',
                'updated_at' => '2026-07-07 23:25:09',
            ),
            38 => 
            array (
                'id' => 39,
                'title' => 'Décret n° 2017-210 relatif à l\'indemnité de licenciement, à l\'indemnité de départ à la retraite et à la participation aux frais funéraires',
                'type' => 'DECREE',
                'official_source' => 'Décret n° 2017-210 du 30 mars 2017',
                'promulgation_date' => '2017-03-30',
                'is_premium' => false,
                'domain_id' => 1,
                'created_at' => '2026-07-07 23:25:09',
                'updated_at' => '2026-07-07 23:25:09',
            ),
            39 => 
            array (
                'id' => 40,
                'title' => 'Décret n° 2022-604 portant organisation du Ministère de l\'Emploi et de la Protection sociale',
                'type' => 'DECREE',
                'official_source' => 'Décret n° 2022-604 du 3 août 2022',
                'promulgation_date' => '2022-08-03',
                'is_premium' => false,
                'domain_id' => 1,
                'created_at' => '2026-07-07 23:25:09',
                'updated_at' => '2026-07-07 23:25:09',
            ),
            40 => 
            array (
                'id' => 41,
                'title' => 'Décret n° 2023-88 portant création, attributions, organisation et fonctionnement du Fonds pour l\'Insertion Professionnelle des Personnes en Situation de Handicap',
                'type' => 'DECREE',
                'official_source' => 'Décret n° 2023-88 du 15 février 2023',
                'promulgation_date' => '2023-02-15',
                'is_premium' => false,
                'domain_id' => 1,
                'created_at' => '2026-07-07 23:25:09',
                'updated_at' => '2026-07-07 23:25:09',
            ),
            41 => 
            array (
                'id' => 42,
                'title' => 'Décret n° 2024-902 relatif aux obligations des employeurs',
                'type' => 'DECREE',
                'official_source' => 'Décret n° 2024-902 du 16 octobre 2024',
                'promulgation_date' => '2024-10-16',
                'is_premium' => false,
                'domain_id' => 1,
                'created_at' => '2026-07-07 23:25:09',
                'updated_at' => '2026-07-07 23:25:09',
            ),
            42 => 
            array (
                'id' => 43,
            'title' => 'Loi n° 2023-582 autorisant le Président à ratifier la Convention concernant le travail dans le secteur de la pêche (Convention n°188)',
                'type' => 'LAW',
                'official_source' => 'Loi n° 2023-582 du 7 juin 2023',
                'promulgation_date' => '2023-06-07',
                'is_premium' => false,
                'domain_id' => 1,
                'created_at' => '2026-07-07 23:25:09',
                'updated_at' => '2026-07-07 23:25:09',
            ),
            43 => 
            array (
                'id' => 44,
            'title' => 'Ordonnance n° 2015-228 portant création de l\'Agence Nationale pour l\'Insertion et l\'Emploi des Jeunes (Agence Emploi Jeunes)',
                'type' => 'ORDINANCE',
                'official_source' => 'Ordonnance n° 2015-228 du 8 avril 2015',
                'promulgation_date' => '2015-04-08',
                'is_premium' => false,
                'domain_id' => 1,
                'created_at' => '2026-07-07 23:25:09',
                'updated_at' => '2026-07-07 23:25:09',
            ),
            44 => 
            array (
                'id' => 45,
                'title' => 'Code de Prévoyance Sociale',
                'type' => 'CODE',
                'official_source' => 'Loi n° 99-477 du 2 août 1999',
                'promulgation_date' => '1999-08-02',
                'is_premium' => false,
                'domain_id' => 2,
                'created_at' => '2026-07-07 23:25:09',
                'updated_at' => '2026-07-07 23:25:09',
            ),
            45 => 
            array (
                'id' => 46,
                'title' => 'Décret n° 2013-554 portant établissement de la liste des maladies professionnelles indemnisables',
                'type' => 'DECREE',
                'official_source' => 'Décret n° 2013-554 du 5 août 2013',
                'promulgation_date' => '2013-08-05',
                'is_premium' => false,
                'domain_id' => 2,
                'created_at' => '2026-07-07 23:25:09',
                'updated_at' => '2026-07-07 23:25:09',
            ),
            46 => 
            array (
                'id' => 47,
                'title' => 'Décret n° 2013-555 portant création, attributions, organisation et fonctionnement de l\'ONATMP-CI',
                'type' => 'DECREE',
                'official_source' => 'Décret n° 2013-555 du 5 aout 2013',
                'promulgation_date' => '2013-08-05',
                'is_premium' => false,
                'domain_id' => 2,
                'created_at' => '2026-07-07 23:25:09',
                'updated_at' => '2026-07-07 23:25:09',
            ),
        ));
        
        
    }
}