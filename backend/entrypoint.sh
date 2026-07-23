#!/bin/sh
set -e

# ==============================================================================
# CONTAINER STARTUP ENTRYPOINT SCRIPT
# Startup sequence: Wait for DB -> Apply Migrations -> Collect Static -> Server
# ==============================================================================

echo ">>> [Entrypoint] Starting Embroidery Digitizing Backend Container..."

# Step 1: Wait for PostgreSQL database to be reachable
echo ">>> [Entrypoint] Waiting for PostgreSQL database connection at $POSTGRES_HOST:$POSTGRES_PORT..."
while ! nc -z $POSTGRES_HOST $POSTGRES_PORT; do
  sleep 1
done
echo ">>> [Entrypoint] PostgreSQL Database is ready!"

# Step 2: Apply Django Database Migrations
echo ">>> [Entrypoint] Applying database migrations..."
python manage.py migrate --noinput

# Step 3: Collect Static Files
echo ">>> [Entrypoint] Collecting static files..."
python manage.py collectstatic --noinput --clear

# Step 4: Seed Initial Core Data if DB is empty
echo ">>> [Entrypoint] Verifying database seeding..."
python manage.py seed_data || true

# Step 5: Start Production Web Server (Daphne ASGI server for modern async capability)
echo ">>> [Entrypoint] Launching Daphne ASGI Production Server on port 8000..."
exec daphne -b 0.0.0.0 -p 8000 config.asgi:application
