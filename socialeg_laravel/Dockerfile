# Utilisation de l'image optimisée pour Laravel (PHP FPM + Nginx)
FROM serversideup/php:8.4-fpm-nginx

# Passer en utilisateur root pour installer des extensions et gérer les permissions système
USER root

# L'image serversideup intègre "install-php-extensions" pour faciliter l'installation des extensions PHP
# pdo_pgsql, gd, zip, intl, bcmath sont très utiles pour Laravel et Filament
RUN install-php-extensions pdo_pgsql gd zip intl bcmath

# Copier le script de démarrage personnalisé
# Dans les images serversideup, les scripts dans /etc/entrypoint.d/ sont exécutés automatiquement au démarrage
COPY start.sh /etc/entrypoint.d/99-laravel-setup.sh
RUN chmod +x /etc/entrypoint.d/99-laravel-setup.sh

# Repasser sur l'utilisateur non-privilégié (www-data) pour des raisons de sécurité
USER www-data

# Définir le dossier de travail
WORKDIR /var/www/html

# Copier les fichiers Composer en premier pour profiter du cache Docker (si inchangés)
COPY --chown=www-data:www-data composer.json composer.lock ./

# Installer les dépendances (sans les paquets de dev, et avec l'autoloader optimisé)
RUN composer install --no-dev --optimize-autoloader --no-interaction --no-scripts

# Copier le reste du code source
COPY --chown=www-data:www-data . .

# Exécuter les scripts de post-installation Composer (maintenant que tout le code est copié)
RUN composer run-script post-root-package-install || true
RUN composer run-script post-create-project-cmd || true

# Préparer le design de Filament et les images
RUN php artisan filament:assets
RUN php artisan storage:link

# Assurer que les dossiers sensibles de Laravel ont les bonnes permissions
RUN chmod -R 775 storage bootstrap/cache

# Note: L'image gère elle-même l'exposition du port 8080 par défaut (ou 80), 
# et lance Nginx/PHP-FPM via son propre superviseur.
