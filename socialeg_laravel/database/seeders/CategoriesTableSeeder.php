<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;

class CategoriesTableSeeder extends Seeder
{

    /**
     * Auto generated seed file
     *
     * @return void
     */
    public function run()
    {
        

        \DB::table('categories')->delete();
        
        \DB::table('categories')->insert(array (
            0 => 
            array (
                'id' => 1,
                'name' => 'Fiche d\'Expert',
                'slug' => 'fiche-dexpert',
                'color_code' => '#2563eb',
                'admin_title' => NULL,
                'created_at' => '2026-07-07 23:25:09',
                'updated_at' => '2026-07-07 23:25:09',
            ),
            1 => 
            array (
                'id' => 2,
                'name' => 'Doctrine',
                'slug' => 'doctrine',
                'color_code' => NULL,
                'admin_title' => NULL,
                'created_at' => '2026-07-08 06:16:15',
                'updated_at' => '2026-07-08 06:16:15',
            ),
            2 => 
            array (
                'id' => 3,
                'name' => 'Jurisprudence',
                'slug' => 'jurisprudence',
                'color_code' => NULL,
                'admin_title' => NULL,
                'created_at' => '2026-07-08 06:16:15',
                'updated_at' => '2026-07-08 06:16:15',
            ),
            3 => 
            array (
                'id' => 4,
                'name' => 'Conseils',
                'slug' => 'conseils',
                'color_code' => NULL,
                'admin_title' => NULL,
                'created_at' => '2026-07-08 06:16:15',
                'updated_at' => '2026-07-08 06:16:15',
            ),
        ));
        
        
    }
}