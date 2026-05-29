# ADR-009: Audit Logging

> **Status:** `Accepted` · **Date:** 2026-05-19 · **Project:** Anima Unity Backend

---

## Context

Anima Unity perlu audit trail untuk security events:
- Login/logout
- Registration
- Password changes
- MFA enable/disable
- Token refresh/revoke
- Failed login attempts

## Decision

Mengimplementasikan Audit Logging dengan:
- **Storage:** PostgreSQL table `audit_logs`
- **Library:** Custom AuditService
- **Events:** Login, logout, register, password change, MFA, etc.

## Implementation

### Database Schema

```sql
CREATE TABLE audit_logs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE SET NULL,
    action VARCHAR(50) NOT NULL,
    entity_type VARCHAR(50),
    entity_id VARCHAR(255),
    details TEXT,
    ip_address VARCHAR(45),
    user_agent VARCHAR(500),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Audit Actions

| Action | Description |
|--------|-------------|
| LOGIN | User successfully logged in |
| LOGOUT | User logged out |
| REGISTER | New user registered |
| FAILED_LOGIN | Login attempt failed |
| PASSWORD_CHANGE | Password changed |
| PASSWORD_RESET | Password reset via email |
| EMAIL_VERIFY | Email verified |
| MFA_ENABLE | MFA enabled |
| MFA_DISABLE | MFA disabled |
| TOKEN_REFRESH | Token refreshed |
| TOKEN_REVOKE | Token revoked |

### Endpoints

| Method | Path | Description |
|--------|------|-------------|
| GET | `/api/v1/admin/audit/logs` | Get audit logs (admin only) |

### Parameters
- `page` - Page number (default: 0)
- `size` - Page size (default: 20)
- `action` - Filter by action
- `userId` - Filter by user ID

## Files Created/Modified

| File | Change |
|------|--------|
| `AuditLog.kt` | New entity |
| `AuditLogRepository.kt` | New repository |
| `AuditService.kt` | New service |
| `AuditController.kt` | New controller |
| `AuthService.kt` | Added audit logging |
| `MfaService.kt` | Added audit logging |
| `V6__create_audit_logs.sql` | Migration |

## Testing

- [x] compileKotlin: SUCCESS
- [x] Audit logs table created
- [x] Login/logout events logged
- [x] Registration events logged
- [x] MFA enable/disable events logged
- [x] Failed login events logged

## References

- PR: https://github.com/Anima-Unity/animaunity-hq/pull/49

---

**Last Updated:** 2026-05-19