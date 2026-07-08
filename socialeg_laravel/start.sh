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

echo "-> Optimisation de Filament"
php artisan filament:optimize

# Exécuter les migrations de base de données
echo "-> Exécution des migrations..."
php artisan migrate --force

echo "==============================================="
echo "Initialisation terminée. Lancement du serveur."
echo "==============================================="
