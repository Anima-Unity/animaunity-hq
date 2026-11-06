-- V27__seed_superadmin_user.sql
-- Bootstrap initial SUPERADMIN account for enterprise RBAC and administrative audits

INSERT INTO users (
    id,
    name,
    email,
    email_verified_at,
    password,
    role,
    created_at,
    updated_at
) VALUES (
    'a0000000-0000-0000-0000-000000000001',
    'Super Administrator',
    'superadmin@animaunity.com',
    NOW(),
    crypt('SuperAdmin2026!', gen_salt('bf', 10)),
    'SUPERADMIN',
    NOW(),
    NOW()
) ON CONFLICT (email) DO UPDATE 
SET role = 'SUPERADMIN',
    email_verified_at = COALESCE(users.email_verified_at, NOW()),
    updated_at = NOW();
