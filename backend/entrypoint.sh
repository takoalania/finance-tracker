#!/bin/sh

# Exit immediately if a command exits with a non-zero status
set -e

echo "Running Prisma generate..."
npx prisma generate

echo "Applying database migrations..."
# Apply migrations safely (for production or Docker)
npx prisma migrate deploy

echo "Starting the development server..."
npm run dev
