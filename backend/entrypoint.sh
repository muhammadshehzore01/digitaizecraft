#!/bin/sh

set -e

echo "========================================"
echo "Starting Embroidery Backend..."
echo "========================================"

# ------------------------------------------------------------------------------
# Wait for PostgreSQL
# ------------------------------------------------------------------------------
echo "Waiting for PostgreSQL..."

until nc -z "$POSTGRES_HOST" "$POSTGRES_PORT"; do
    sleep 1
done

echo "PostgreSQL is ready."

# ------------------------------------------------------------------------------
# Wait for Redis (optional)
# ------------------------------------------------------------------------------
echo "Waiting for Redis..."

until nc -z redis 6379; do
    sleep 1
done

echo "Redis is ready."

# ------------------------------------------------------------------------------
# Django Management Commands
# ------------------------------------------------------------------------------
echo "Applying database migrations..."
python manage.py migrate --noinput

echo "Collecting static files..."
python manage.py collectstatic --noinput

# ------------------------------------------------------------------------------
# Seed Initial Data (Optional)
# ------------------------------------------------------------------------------
if [ "$RUN_SEED" = "True" ]; then
    if python manage.py help | grep -q "seed_data"; then
        echo "Running seed_data..."
        python manage.py seed_data
    fi
fi

# ------------------------------------------------------------------------------
# Development vs Production
# ------------------------------------------------------------------------------
if [ "$DEBUG" = "True" ]; then
    echo "========================================"
    echo "Running Development Server"
    echo "========================================"

    exec python manage.py runserver 0.0.0.0:8000

else
    echo "========================================"
    echo "Running Daphne ASGI Server"
    echo "========================================"

    exec daphne \
        -b 0.0.0.0 \
        -p 8000 \
        config.asgi:application
fi
