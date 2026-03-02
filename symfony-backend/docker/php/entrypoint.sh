#!/usr/bin/env bash
set -e

if [[ "$1" == apache2* ]] || [ "$1" = 'php-fpm' ]; then
    if [ ! -e /var/www/app/public/index.php ]; then
        if [ -n "$SYMFONY_PARAMS" ]; then
            /usr/bin/symfony new /var/www/app $SYMFONY_PARAMS
        else
            /usr/bin/symfony new /var/www/app $SYMFONY_PARAMS_STD
        fi
    else
        if [ ! -e /var/www/app/vendor ]; then
            cd /var/www/app && composer install
        fi
    fi
fi

echo "PREPARING DATABASE AND ADMIN"
if [ -d "/var/www/app" ]; then
    cd "/var/www/app"
    php bin/console doctrine:database:create --if-not-exists --no-interaction
    php bin/console doctrine:schema:update --force --no-interaction
    php bin/console app:create-admin || true
else
    echo "WARN: Application directory /var/www/app not found. Skipping admin creation."
fi

echo "STARTING APACHE"

exec "$@"