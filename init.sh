#!/bin/bash

# Set PYTHONPATH to include the backend directory
export PYTHONPATH=$PYTHONPATH:/app/backend

# Run migrations
python backend/manage.py migrate

# Create superuser if it doesn't exist
python -c "import os; import django; os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'core.settings'); django.setup(); from django.contrib.auth.models import User; User.objects.create_superuser('admin', 'admin@example.com', '123456789') if not User.objects.filter(username='admin').exists() else None"

# Collect static files
python backend/manage.py collectstatic --noinput

# Start server
python backend/manage.py runserver 0.0.0.0:8000
