package com.animaunity.animaunity.model

import jakarta.persistence.*
import java.time.LocalDateTime
import java.util.UUID

@Entity
@Table(name = "audit_logs")
data class AuditLog(
    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    val id: UUID? = null,

    @Column(name = "user_id")
    val userId: UUID? = null,

    @Column(name = "action", nullable = false)
    val action: String,

    @Column(name = "entity_type")
    val entityType: String? = null,

    @Column(name = "entity_id")
    val entityId: String? = null,

    @Column(name = "details", columnDefinition = "TEXT")
    val details: String? = null,

    @Column(name = "ip_address")
    val ipAddress: String? = null,

    @Column(name = "user_agent")
    val userAgent: String? = null,

    @Column(name = "created_at")
    var createdAt: LocalDateTime = LocalDateTime.now()
) {
    companion object {
        // Audit actions
        const val ACTION_LOGIN = "LOGIN"
        const val ACTION_LOGOUT = "LOGOUT"
        const val ACTION_REGISTER = "REGISTER"
        const val ACTION_PASSWORD_CHANGE = "PASSWORD_CHANGE"
        const val ACTION_PASSWORD_RESET = "PASSWORD_RESET"
        const val ACTION_EMAIL_VERIFY = "EMAIL_VERIFY"
        const val ACTION_MFA_ENABLE = "MFA_ENABLE"
        const val ACTION_MFA_DISABLE = "MFA_DISABLE"
        const val ACTION_TOKEN_REFRESH = "TOKEN_REFRESH"
        const val ACTION_TOKEN_REVOKE = "TOKEN_REVOKE"
        const val ACTION_FAILED_LOGIN = "FAILED_LOGIN"
    }
}