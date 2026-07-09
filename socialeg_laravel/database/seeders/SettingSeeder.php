<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class SettingSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $settings = [
            ['key' => 'privacy_url', 'label' => 'URL de la Politique de Confidentialité', 'value' => 'https://socialeg-ci.com/privacy'],
            ['key' => 'terms_url', 'label' => 'URL des Conditions d\'Utilisation', 'value' => 'https://socialeg-ci.com/terms'],
            ['key' => 'support_email', 'label' => 'Email du Support Client', 'value' => 'support@socialeg-ci.com'],
            ['key' => 'about_text', 'label' => 'Texte de la page À propos', 'value' => 'Socialeg est la LegalTech de référence en Côte d\'Ivoire.'],
        ];

        foreach ($settings as $setting) {
            \App\Models\Setting::updateOrCreate(
                ['key' => $setting['key']],
                ['label' => $setting['label'], 'value' => $setting['value']]
            );
        }
    }
}
