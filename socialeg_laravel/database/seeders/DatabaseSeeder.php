<?php

namespace Database\Seeders;

use App\Models\User;
// use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // User::factory(10)->create();

        // \App\Models\User::factory()->create([
        //     'name' => 'Test User',
        //     'email' => 'test@example.com',
        // ]);

        \App\Models\User::firstOrCreate(
            ['email' => 'cra.djoman@gmail.com'],
            [
                'name' => 'Admin',
                'password' => bcrypt('password')
            ]
        );

        $this->call(RolesAndPermissionsSeeder::class);


        $this->call(CategoriesTableSeeder::class);
        $this->call(DomainsTableSeeder::class);
        $this->call(ExpertsTableSeeder::class);
        $this->call(LegalDocumentsTableSeeder::class);
        $this->call(DocumentNodesTableSeeder::class);
        $this->call(LegalArticlesTableSeeder::class);
        $this->call(ResourcesTableSeeder::class);
        $this->call(AnalysesTableSeeder::class);
        $this->call(MagazinesTableSeeder::class);
        $this->call(NewsTableSeeder::class);
    }
}
