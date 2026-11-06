package com.animaunity.animaunity.model

import jakarta.persistence.*
import java.time.LocalDateTime
import java.util.UUID
import org.hibernate.envers.Audited

@Entity
@Table(name = "user_oauth_providers")
@Audited
data class UserOAuthProvider(
    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    val id: UUID? = null,

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    var user: User,

    @Column(nullable = false, length = 50)
    var provider: String,

    @Column(name = "provider_user_id", nullable = false)
    var providerUserId: String,

    @Column(name = "linked_at", nullable = false)
    var linkedAt: LocalDateTime = LocalDateTime.now()
)
