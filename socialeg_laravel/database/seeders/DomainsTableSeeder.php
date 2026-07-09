<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;

class DomainsTableSeeder extends Seeder
{

    /**
     * Auto generated seed file
     *
     * @return void
     */
    public function run()
    {
        

        \DB::table('domains')->delete();
        
        \DB::table('domains')->insert(array (
            0 => 
            array (
                'id' => 1,
                'name' => 'Travail',
                'slug' => 'travail',
                'description' => 'Ensemble des textes de lois régissant les relations entre employeurs et salariés en Côte d\'Ivoire.',
                'icon' => 'briefcase',
                'created_at' => '2026-07-07 22:52:51',
                'updated_at' => '2026-07-08 00:01:44',
                'color' => NULL,
            ),
            1 => 
            array (
                'id' => 2,
                'name' => 'Prevoyance',
                'slug' => 'prevoyance',
                'description' => 'Règles et lois relatives à la sécurité sociale, la retraite et les risques professionnels.',
                'icon' => 'shield',
                'created_at' => '2026-07-07 22:52:52',
                'updated_at' => '2026-07-08 00:01:44',
                'color' => NULL,
            ),
        ));
        
        
    }
}