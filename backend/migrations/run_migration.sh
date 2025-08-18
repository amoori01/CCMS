#!/bin/bash

# Migration script to add role column to users table
# Usage: ./run_migration.sh [database_name] [username] [password]

# Default values
DB_NAME=${1:-ccms_db}
DB_USER=${2:-root}
DB_PASS=${3:-}

# Colors for output
GREEN='\033[0;32m'
RED='\033[0;31m'
NC='\033[0m' # No Color

echo -e "${GREEN}Starting database migration...${NC}"

# Check if MySQL is available
if ! command -v mysql &> /dev/null; then
    echo -e "${RED}Error: MySQL client not found. Please install MySQL client.${NC}"
    exit 1
fi

# Run the migration
if [ -z "$DB_PASS" ]; then
    echo "Running migration without password..."
    mysql -u "$DB_USER" "$DB_NAME" < add_role_to_users.sql
else
    echo "Running migration with password..."
    mysql -u "$DB_USER" -p"$DB_PASS" "$DB_NAME" < add_role_to_users.sql
fi

# Check if migration was successful
if [ $? -eq 0 ]; then
    echo -e "${GREEN}Migration completed successfully!${NC}"
    echo "The role column has been added to the users table."
else
    echo -e "${RED}Migration failed. Please check your database credentials.${NC}"
    exit 1
fi

# Optional: Run verification
echo ""
echo "Running verification..."
if [ -z "$DB_PASS" ]; then
    mysql -u "$DB_USER" "$DB_NAME" -e "SELECT id, name, email, role FROM users LIMIT 5;"
else
    mysql -u "$DB_USER" -p"$DB_PASS" "$DB_NAME" -e "SELECT id, name, email, role FROM users LIMIT 5;"
fi
