#!/bin/bash

# Simple way to run the migration
# Usage: cd backend/migrations && ./run_simple.sh

echo "Running SQL migration to add role column..."

# Method 1: Using MySQL command line
mysql -u root -p ccms_db < add_role_to_users.sql

# Method 2: Alternative using environment variables
# mysql -u $DB_USER -p$DB_PASSWORD $DB_NAME < add_role_to_users.sql

echo "Migration complete! Check the users table for the new role column."
