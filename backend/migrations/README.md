# Database Migration: Add Role to Users Table

## Overview
This migration adds a `role` column to the existing `users` table to support role-based access control.

## Files
- `add_role_to_users.sql` - SQL script to add the role column

## Usage

### Option 1: Run SQL directly
```bash
mysql -u your_username -p your_database_name < add_role_to_users.sql
```

### Option 2: Run via Sequelize (if using migrations)
```bash
npx sequelize-cli db:migrate
```

## Rollback
If you need to rollback this migration:

```sql
ALTER TABLE users DROP COLUMN role;
```

## Validation
After running the migration, verify the changes:

```sql
-- Check if role column exists
SELECT COLUMN_NAME FROM INFORMATION_SCHEMA.COLUMNS 
WHERE TABLE_NAME = 'users' AND COLUMN_NAME = 'role';

-- Check sample data
SELECT id, name, email, role FROM users LIMIT 5;
```

## Notes
- Existing users will automatically get 'user' role as default
- New users will default to 'user' role unless specified otherwise
- Role validation is handled at application level in Sequelize model
