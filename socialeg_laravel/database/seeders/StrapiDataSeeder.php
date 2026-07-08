<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use PDO;

class StrapiDataSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $strapiDbPath = base_path('../socialeg_strapi/.tmp/data.db');
        if (!file_exists($strapiDbPath)) {
            $this->command->error("Strapi database not found at: {$strapiDbPath}");
            return;
        }

        $pdo = new PDO("sqlite:{$strapiDbPath}");
        $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);

        // 1. Categories
        $this->command->info("Migrating Categories...");
        $categories = $pdo->query("SELECT * FROM categories")->fetchAll(PDO::FETCH_ASSOC);
        foreach ($categories as $cat) {
            $slug = \Str::slug($cat['name'] ?? 'category');
            DB::table('categories')->updateOrInsert(
                ['id' => $cat['id']],
                [
                    'name' => $cat['name'] ?? '',
                    'slug' => $slug . '-' . $cat['id'],
                    'color_code' => $cat['color_code'] ?? null,
                    'admin_title' => $cat['admin_title'] ?? null,
                ]
            );
        }

        // 2. Experts
        $this->command->info("Migrating Experts...");
        $experts = $pdo->query("SELECT * FROM experts")->fetchAll(PDO::FETCH_ASSOC);
        foreach ($experts as $expert) {
            DB::table('experts')->updateOrInsert(
                ['id' => $expert['id']],
                [
                    'full_name' => $expert['full_name'] ?? '',
                    'profession' => $expert['profession'] ?? null,
                    'bio' => $expert['bio'] ?? null,
                ]
            );
        }

        // 3. Analyses
        $this->command->info("Migrating Analyses...");
        $analyses = $pdo->query("SELECT * FROM analyses")->fetchAll(PDO::FETCH_ASSOC);
        foreach ($analyses as $analysis) {
            // Get expert
            $expertId = null;
            $expertLnk = $pdo->query("SELECT expert_id FROM analyses_expert_lnk WHERE analysis_id = {$analysis['id']} LIMIT 1")->fetch(PDO::FETCH_ASSOC);
            if ($expertLnk) $expertId = $expertLnk['expert_id'];

            // Get category
            $categoryId = null;
            $catLnk = $pdo->query("SELECT category_id FROM analyses_category_lnk WHERE analysis_id = {$analysis['id']} LIMIT 1")->fetch(PDO::FETCH_ASSOC);
            if ($catLnk) $categoryId = $catLnk['category_id'];

            $slug = \Str::slug($analysis['title'] ?? 'analysis');
            $publishedAt = $analysis['published_at'] ?? now();
            if (is_numeric($publishedAt)) {
                $publishedAt = date('Y-m-d H:i:s', intval((float)$publishedAt / 1000));
            }

            DB::table('analyses')->updateOrInsert(
                ['id' => $analysis['id']],
                [
                    'title' => $analysis['title'] ?? '',
                    'slug' => $slug . '-' . $analysis['id'],
                    'excerpt' => $analysis['excerpt'] ?? null,
                    'content' => $analysis['content'] ?? null,
                    'status' => $analysis['status'] ?? 'PUBLISHED',
                    'published_at' => $publishedAt,
                    'view_count' => $analysis['view_count'] ?? 0,
                    'reading_time_minutes' => $analysis['reading_time_minutes'] ?? 0,
                    'is_premium' => $analysis['is_premium'] ?? false,
                    'expert_id' => $expertId,
                    'category_id' => $categoryId,
                ]
            );
        }

        // 4. Resources
        $this->command->info("Migrating Resources...");
        $resources = $pdo->query("SELECT * FROM resources")->fetchAll(PDO::FETCH_ASSOC);
        foreach ($resources as $resource) {
            $readerDocId = null;
            $readerLnk = $pdo->query("SELECT legal_document_id FROM resources_reader_document_lnk WHERE resource_id = {$resource['id']} LIMIT 1")->fetch(PDO::FETCH_ASSOC);
            if ($readerLnk) $readerDocId = $readerLnk['legal_document_id'];

            $publishDate = $resource['publish_date'] ?? null;
            if ($publishDate && is_numeric($publishDate)) {
                $publishDate = date('Y-m-d H:i:s', intval((float)$publishDate / 1000));
            }

            DB::table('resources')->updateOrInsert(
                ['id' => $resource['id']],
                [
                    'title' => $resource['title'] ?? '',
                    'description' => $resource['description'] ?? null,
                    'type' => $resource['type'] ?? null,
                    'access_type' => $resource['access_type'] ?? null,
                    'price' => $resource['price'] ?? null,
                    'pages' => $resource['pages'] ?? null,
                    'author' => $resource['author'] ?? null,
                    'downloads' => $resource['downloads'] ?? 0,
                    'rating' => $resource['rating'] ?? 0,
                    'content' => $resource['content'] ?? null,
                    'publish_date' => $publishDate,
                    'is_premium' => $resource['is_premium'] ?? false,
                    'reader_document_id' => $readerDocId,
                ]
            );
        }

        $this->command->info("Migration completed.");
    }
}
