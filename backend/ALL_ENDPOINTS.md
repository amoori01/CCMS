# Complete API Endpoints Documentation

## Authentication Endpoints

### Auth Routes (`/api/auth`)
| Method | Endpoint | Description | Required Role |
|--------|----------|-------------|---------------|
| POST | `/api/auth/register` | Register new user | None |
| POST | `/api/auth/login` | Login user | None |
| GET | `/api/auth/profile` | Get user profile | Any authenticated user |

### Auth Endpoints Details

#### Register User
```bash
POST /api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "role": "user"  // optional: user, admin, super_admin
}
```

#### Login User
```bash
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

#### Get Profile
```bash
GET /api/auth/profile
Authorization: Bearer YOUR_JWT_TOKEN
```

## Admin Endpoints

### Admin Routes (`/api/admin`)

#### Dashboard & Overview
| Method | Endpoint | Description | Required Role |
|--------|----------|-------------|---------------|
| GET | `/api/admin/dashboard` | Admin dashboard with stats | admin, super_admin, moderator |

#### User Management
| Method | Endpoint | Description | Required Role |
|--------|----------|-------------|---------------|
| GET | `/api/admin/users` | Get all users | admin, super_admin |
| GET | `/api/admin/users/:id` | Get user by ID | admin, super_admin |
| PUT | `/api/admin/users/:id/role` | Update user role | admin, super_admin |
| DELETE | `/api/admin/users/:id` | Delete user | admin, super_admin |
| POST | `/api/admin/users` | Create new user | admin, super_admin |

#### System Management
| Method | Endpoint | Description | Required Role |
|--------|----------|-------------|---------------|
| GET | `/api/admin/system/stats` | System statistics | super_admin only |
| POST | `/api/admin/system/settings` | Update system settings | super_admin only |

#### Content Management
| Method | Endpoint | Description | Required Role |
|--------|----------|-------------|---------------|
| GET | `/api/admin/content` | Content management | admin, super_admin, moderator |
| POST | `/api/admin/content` | Create content | admin, super_admin, moderator |
| PUT | `/api/admin/content/:id` | Update content | admin, super_admin, moderator |
| DELETE | `/api/admin/content/:id` | Delete content | admin, super_admin, moderator |

#### Moderator Specific
| Method | Endpoint | Description | Required Role |
|--------|----------|-------------|---------------|
| GET | `/api/admin/moderator/content` | Moderator content panel | moderator, admin, super_admin |
| POST | `/api/admin/moderator/review` | Review content | moderator, admin, super_admin |

## Complete Endpoint Examples

### 1. Authentication Flow

#### Register Regular User
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Regular User",
    "email": "user@example.com",
    "password": "user123"
  }'
```

#### Register Admin User
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Admin User",
    "email": "admin@example.com",
    "password": "admin123",
    "role": "admin"
  }'
```

#### Register Super Admin
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Super Admin",
    "email": "superadmin@example.com",
    "password": "super123",
    "role": "super_admin"
  }'
```

#### Register Moderator
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Moderator User",
    "email": "moderator@example.com",
    "password": "mod123",
    "role": "moderator"
  }'
```

### 2. Admin Operations

#### Get Admin Dashboard
```bash
curl -X GET http://localhost:5000/api/admin/dashboard \
  -H "Authorization: Bearer ADMIN_JWT_TOKEN"
```

#### Get All Users (Admin)
```bash
curl -X GET http://localhost:5000/api/admin/users \
  -H "Authorization: Bearer ADMIN_JWT_TOKEN"
```

#### Get All Users (Super Admin)
```bash
curl -X GET http://localhost:5000/api/admin/users \
  -H "Authorization: Bearer SUPER_ADMIN_JWT_TOKEN"
```

#### Update User Role
```bash
curl -X PUT http://localhost:5000/api/admin/users/123/role \
  -H "Authorization: Bearer ADMIN_JWT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "role": "moderator"
  }'
```

#### Delete User
```bash
curl -X DELETE http://localhost:5000/api/admin/users/123 \
  -H "Authorization: Bearer ADMIN_JWT_TOKEN"
```

#### Get System Stats (Super Admin Only)
```bash
curl -X GET http://localhost:5000/api/admin/system/stats \
  -H "Authorization: Bearer SUPER_ADMIN_JWT_TOKEN"
```

#### Create New User (Admin)
```bash
curl -X POST http://localhost:5000/api/admin/users \
  -H "Authorization: Bearer ADMIN_JWT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "New User",
    "email": "newuser@example.com",
    "password": "newpass123",
    "role": "user"
  }'
```

### 3. Moderator Operations

#### Access Moderator Content
```bash
curl -X GET http://localhost:5000/api/admin/moderator/content \
  -H "Authorization: Bearer MODERATOR_JWT_TOKEN"
```

#### Review Content
```bash
curl -X POST http://localhost:5000/api/admin/moderator/review \
  -H "Authorization: Bearer MODERATOR_JWT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "contentId": 123,
    "action": "approve",
    "comments": "Content approved"
  }'
```

## Role-Based Access Matrix

| Endpoint | user | moderator | admin | super_admin |
|----------|------|-----------|-------|-----------|
| `/api/auth/register` | ✅ | ✅ | ✅ | ✅ |
| `/api/auth/login` | ✅ | ✅ | ✅ | ✅ |
| `/api/auth/profile` | ✅ | ✅ | ✅ | ✅ |
| `/api/admin/dashboard` | ❌ | ✅ | ✅ | ✅ |
| `/api/admin/users` | ❌ | ❌ | ✅ | ✅ |
| `/api/admin/users/:id` | ❌ | ❌ | ✅ | ✅ |
| `/api/admin/users/:id/role` | ❌ | ❌ | ✅ | ✅ |
| `/api/admin/users/:id` | ❌ | ❌ | ✅ | ✅ |
| `/api/admin/system/stats` | ❌ | ❌ | ❌ | ✅ |
| `/api/admin/content` | ❌ | ✅ | ✅ | ✅ |
| `/api/admin/moderator/content` | ❌ | ✅ | ✅ | ✅ |

## Error Responses

### 401 Unauthorized
```json
{
  "message": "No token provided"
}
```

### 403 Forbidden
```json
{
  "message": "Access denied. Required role: admin or super_admin"
}
```

### 404 Not Found
```json
{
  "message": "User not found"
}
```

### 400 Bad Request
```json
{
  "message": "Invalid role. Must be one of: user, moderator, admin, super_admin"
}
```

## Testing Commands

### Test All Roles
```bash
# Test user access
curl -X GET http://localhost:5000/api/admin/dashboard \
  -H "Authorization: Bearer USER_TOKEN"

# Test moderator access
curl -X GET http://localhost:5000/api/admin/dashboard \
  -H "Authorization: Bearer MODERATOR_TOKEN"

# Test admin access
curl -X GET http://localhost:5000/api/admin/dashboard \
  -H "Authorization: Bearer ADMIN_TOKEN"

# Test super admin access
curl -X GET http://localhost:5000/api/admin/system/stats \
  -H "Authorization: Bearer SUPER_ADMIN_TOKEN"
```

## Environment Setup
Make sure your `.env` file includes:
```
PORT=5000
JWT_SECRET=your_jwt_secret_key
```

## Database Setup
Run the following SQL to set up roles:
```sql
-- Update existing users
UPDATE users SET role = 'admin' WHERE email = 'admin@example.com';
UPDATE users SET role = 'super_admin' WHERE email = 'superadmin@example.com';
UPDATE users SET role = 'moderator' WHERE email = 'moderator@example.com';
