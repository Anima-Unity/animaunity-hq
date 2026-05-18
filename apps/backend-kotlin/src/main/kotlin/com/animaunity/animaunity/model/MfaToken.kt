package com.animaunity.animaunity.model

import jakarta.persistence.*
import java.time.LocalDateTime
import java.util.UUID

@Entity
@Table(name = "mfa_tokens")
data class MfaToken(
    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    val id: UUID? = null,

    @Column(name = "user_id", nullable = false)
    val userId: UUID,

    @Column(name = "secret", nullable = false)
    var secret: String,

    @Column(name = "enabled")
    var enabled: Boolean = false,

    @Column(name = "verified")
    var verified: Boolean = false,

    @Column(name = "created_at")
    var createdAt: LocalDateTime = LocalDateTime.now(),

    @Column(name = "verified_at")
    var verifiedAt: LocalDateTime? = null
) {
    fun isEnabled(): Boolean = enabled && verified
}