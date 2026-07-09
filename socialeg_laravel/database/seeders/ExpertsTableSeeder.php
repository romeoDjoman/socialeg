<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;

class ExpertsTableSeeder extends Seeder
{

    /**
     * Auto generated seed file
     *
     * @return void
     */
    public function run()
    {
        

        \DB::table('experts')->delete();
        
        \DB::table('experts')->insert(array (
            0 => 
            array (
                'id' => 1,
                'full_name' => 'Équipe Socialeg',
                'profession' => 'Expert Juridique',
                'bio' => NULL,
                'profile_picture' => NULL,
                'created_at' => '2026-07-07 23:25:09',
                'updated_at' => '2026-07-07 23:25:09',
            ),
        ));
        
        
    }
}