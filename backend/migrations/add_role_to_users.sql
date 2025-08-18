-- Migration: Add role column to users table
-- This script adds a role column to the existing users table
-- and sets default value for existing users

-- Add role column to users table
ALTER TABLE users 
ADD COLUMN role VARCHAR(50) NOT NULL DEFAULT 'user';

-- Add check constraint to ensure role values are valid
-- Note: This is optional as validation is handled in the application layer
-- ALTER TABLE users 
-- ADD CONSTRAINT check_user_role 
-- CHECK (role IN ('user', 'admin', 'moderator'));

-- Update existing users to have 'user' role (already handled by DEFAULT)
-- UPDATE users SET role = 'user' WHERE role IS NULL;

-- Verify the migration
SELECT id, name, email, role, createdAt, updatedAt 
FROM users 
LIMIT 10;

-- Show table structure after migration
DESCRIBE users;
