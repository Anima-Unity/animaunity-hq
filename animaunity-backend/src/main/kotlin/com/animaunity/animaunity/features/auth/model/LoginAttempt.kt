package com.animaunity.animaunity.model

import jakarta.persistence.*
import java.time.LocalDateTime
import java.util.UUID

@Entity
@Table(name = "login_attempts")
data class LoginAttempt(
    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    val id: UUID? = null,

    @Column(name = "user_id")
    val userId: UUID,

    @Column(name = "ip_address")
    val ipAddress: String,

    @Column(name = "attempted_at")
    val attemptedAt: LocalDateTime = LocalDateTime.now(),

    @Column(name = "success")
    val success: Boolean = false
)