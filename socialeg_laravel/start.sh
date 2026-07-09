#!/bin/sh
# start.sh
# Ce script sera exécuté automatiquement par l'image ServerSideUp au démarrage du conteneur.

echo "==============================================="
echo "Démarrage de l'initialisation Laravel (Render)"
echo "==============================================="

# Aller dans le répertoire de l'application
cd /var/www/html

# Mettre en cache la configuration et les routes pour des performances optimales en production
echo "-> Optimisation de l'application (config, routes, etc.)"
php artisan optimize

echo "-> Optimisation des vues et événements"
php artisan view:cache
php artisan event:cache

echo "-> Optimisation de Filament et publication des assets"
php artisan filament:optimize
php artisan filament:assets

echo "-> Création du lien symbolique du stockage"
php artisan storage:link || true

# Exécuter les migrations de base de données
echo "-> Exécution des migrations..."
php artisan migrate --force

echo "-> Génération des permissions Filament Shield..."
php artisan shield:generate --all --ignore-existing-policies --panel=admin

echo "-> Initialisation de la base de données (Seeders)..."
php artisan db:seed --force

echo "==============================================="
echo "Initialisation terminée. Lancement du serveur."
echo "==============================================="
