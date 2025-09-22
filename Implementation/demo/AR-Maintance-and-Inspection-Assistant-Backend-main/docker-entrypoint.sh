#!/bin/bash
set -e

echo "Installing dependencies..."
npm install


echo "Running database generation script..."
npm run prisma:generate

echo "Running database migrations..."
npm run prisma:migrate

exec "$@"