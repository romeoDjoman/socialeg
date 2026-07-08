<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Facades\DB;
use App\Models\Domain;
use App\Models\LegalDocument;
use App\Models\DocumentNode;
use App\Models\LegalArticle;
use App\Models\Analysis;
use App\Models\Category;
use App\Models\Expert;
use App\Models\News;

class LegalDataSeeder extends Seeder
{
    public function run(): void
    {
        $dataPath = base_path('../socialeg_data');
        
        if (!File::exists($dataPath)) {
            $this->command->error("Directory $dataPath not found.");
            return;
        }

        // Clean tables to avoid any duplicates or old data from Strapi
        $this->command->info("Cleaning existing data to avoid duplicates...");
        \Illuminate\Support\Facades\Schema::disableForeignKeyConstraints();
        LegalArticle::truncate();
        DocumentNode::truncate();
        LegalDocument::truncate();
        Analysis::truncate();
        News::truncate();
        Category::truncate();
        Expert::truncate();
        \Illuminate\Support\Facades\Schema::enableForeignKeyConstraints();

        $files = File::allFiles($dataPath);
        $jsonFiles = array_filter($files, function ($file) {
            return $file->getExtension() === 'json';
        });

        foreach ($jsonFiles as $file) {
            $this->command->info("Processing: " . $file->getFilename());
            
            $content = file_get_contents($file->getPathname());
            $data = json_decode($content, true);

            if (!$data) {
                $this->command->warn("Invalid JSON in " . $file->getFilename());
                continue;
            }

            if (isset($data['document'])) {
                // LEGAL DOCUMENT FORMAT
                $docData = $data['document'];

                $domainSlug = $docData['domain_slug'] ?? 'general';
                $domainName = ucfirst(str_replace('_', ' ', $domainSlug));
                
                $domainData = [
                    'name' => $domainName, 
                    'color' => '#1e293b',
                ];

                if ($domainSlug === 'travail') {
                    $domainData['description'] = 'Ensemble des textes de lois régissant les relations entre employeurs et salariés en Côte d\'Ivoire.';
                    $domainData['icon'] = 'briefcase';
                } elseif ($domainSlug === 'prevoyance') {
                    $domainData['description'] = 'Règles et lois relatives à la sécurité sociale, la retraite et les risques professionnels.';
                    $domainData['icon'] = 'shield';
                }

                $domain = Domain::firstOrCreate(
                    ['slug' => $domainSlug],
                    $domainData
                );

                $legalDocument = LegalDocument::create(
                    [
                        'title' => $docData['title'],
                        'domain_id' => $domain->id,
                        'type' => $docData['type'] ?? 'DOCUMENT',
                        'official_source' => $docData['officialSource'] ?? null,
                        'promulgation_date' => $docData['promulgationDate'] ?? null,
                        'is_premium' => false,
                    ]
                );

                if (isset($data['nodes']) && is_array($data['nodes'])) {
                    foreach ($data['nodes'] as $index => $nodeData) {
                        $this->createNode($nodeData, $legalDocument->id, null, $index);
                    }
                }
            } elseif (isset($data['title']) && isset($data['content'])) {
                $type = $data['type'] ?? '';
                
                if (stripos($type, 'Fiche') !== false || stripos($type, 'Analyse') !== false) {
                    // ANALYSIS / FICHE PRATIQUE FORMAT
                    $categoryName = $type;
                    if (empty($categoryName)) $categoryName = "Fiche Pratique";
                    
                    $category = Category::firstOrCreate(
                        ['slug' => \Str::slug($categoryName)],
                        ['name' => $categoryName, 'color_code' => '#2563eb']
                    );

                    $expertName = $data['author'] ?? 'Équipe Socialeg';
                    $expert = Expert::firstOrCreate(
                        ['full_name' => $expertName],
                        ['profession' => 'Expert Juridique']
                    );

                    $isPremium = (isset($data['accessType']) && strtolower($data['accessType']) === 'premium');

                    Analysis::create([
                        'title' => $data['title'],
                        'slug' => \Str::slug($data['title']) . '-' . uniqid(),
                        'excerpt' => $data['description'] ?? null,
                        'content' => $data['content'],
                        'status' => 'PUBLISHED',
                        'published_at' => now(),
                        'is_premium' => $isPremium,
                        'expert_id' => $expert->id,
                        'category_id' => $category->id,
                    ]);
                } else {
                    // NEWS FORMAT
                    News::create([
                        'title' => $data['title'],
                        'excerpt' => $data['description'] ?? null,
                        'content' => $data['content'],
                        'category' => $type ?: 'Actualité',
                        'publish_date' => now(),
                    ]);
                }
            } else {
                $this->command->warn("Unknown format in " . $file->getFilename());
            }
        }
    }

    private function createNode($nodeData, $documentId, $parentId, $orderIndex)
    {
        $node = DocumentNode::create([
            'legal_document_id' => $documentId,
            'parent_id' => $parentId,
            'title' => $nodeData['title'] ?? 'Sans Titre',
            'level_type' => $nodeData['levelType'] ?? 'SECTION',
            'order_index' => $orderIndex,
        ]);

        if (isset($nodeData['articles']) && is_array($nodeData['articles'])) {
            foreach ($nodeData['articles'] as $articleData) {
                LegalArticle::create([
                    'legal_document_id' => $documentId,
                    'document_node_id' => $node->id,
                    'number' => $articleData['number'] ?? '',
                    'title' => $articleData['title'] ?? null,
                    'content' => $articleData['content'] ?? '',
                ]);
            }
        }

        if (isset($nodeData['children']) && is_array($nodeData['children'])) {
            foreach ($nodeData['children'] as $childIndex => $childNodeData) {
                $this->createNode($childNodeData, $documentId, $node->id, $childIndex);
            }
        }
    }
}
