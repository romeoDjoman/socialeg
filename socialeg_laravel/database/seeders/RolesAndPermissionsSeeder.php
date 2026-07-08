<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Spatie\Permission\Models\Role;
use Spatie\Permission\Models\Permission;
use App\Models\User;
use Illuminate\Support\Facades\Hash;

class RolesAndPermissionsSeeder extends Seeder
{
    public function run(): void
    {
        // Création des rôles
        $superAdmin = Role::firstOrCreate(['name' => 'super_admin', 'guard_name' => 'web']);
        $gestionnaire = Role::firstOrCreate(['name' => 'gestionnaire', 'guard_name' => 'web']);
        $redacteur = Role::firstOrCreate(['name' => 'redacteur', 'guard_name' => 'web']);

        // Donner toutes les permissions au gestionnaire sauf la gestion des rôles
        $allPermissions = Permission::all();
        $gestionnairePermissions = $allPermissions->filter(function ($permission) {
            return !str_contains($permission->name, 'role') && !str_contains($permission->name, 'permission');
        });
        $gestionnaire->syncPermissions($gestionnairePermissions);

        // Donner des permissions limitées aux rédacteurs
        $redacteurPermissions = $allPermissions->filter(function ($permission) {
            return str_contains($permission->name, 'view_') || str_contains($permission->name, 'create_') || str_contains($permission->name, 'update_');
        });
        $redacteur->syncPermissions($redacteurPermissions);

        // Créer les utilisateurs
        $paul = User::firstOrCreate(
            ['email' => 'paul.amani@socialeg.com'],
            [
                'name' => 'Paul Amani',
                'password' => Hash::make('password'),
            ]
        );
        $paul->assignRole($gestionnaire);

        $jean = User::firstOrCreate(
            ['email' => 'jean.kottia@socialeg.com'],
            [
                'name' => 'Jean-Emmanuel Kottia',
                'password' => Hash::make('password'),
            ]
        );
        $jean->assignRole($gestionnaire);

        // Assigner super_admin au développeur
        $dev1 = User::where('email', 'cra.djoman@gmail.com')->first();
        if ($dev1) {
            $dev1->assignRole($superAdmin);
        }
        
        $dev2 = User::where('email', 'claudeatsin@gmail.com')->first();
        if ($dev2) {
            $dev2->assignRole($superAdmin);
        }
    }
}
