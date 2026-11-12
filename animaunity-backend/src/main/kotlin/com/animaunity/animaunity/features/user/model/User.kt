package com.animaunity.animaunity.model

import com.animaunity.animaunity.config.PdpAttributeConverter
import jakarta.persistence.*
import java.time.LocalDateTime
import java.util.UUID
import org.hibernate.envers.Audited

@Entity
@Table(name = "users")
@Audited
data class User(
    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    val id: UUID? = null,

    @Column(nullable = false)
    var name: String = "",

    @Column(nullable = false, unique = true)
    var email: String = "",

    @Column(nullable = true)
    var password: String? = null,

    @Column(name = "profile_photo_path")
    var profilePhotoPath: String? = null,

    @Column(nullable = false)
    var role: String = "user",

    @Column(name = "email_verified_at")
    var emailVerifiedAt: LocalDateTime? = null,

    @Column(name = "locked_until")
    var lockedUntil: LocalDateTime? = null,

    @Column(name = "failed_attempts")
    var failedAttempts: Int = 0,

    var bio: String? = null,

    // Tetap aman menggunakan data class, pasang converter di sini
    @Column(name = "phone", length = 512)
    @Convert(converter = PdpAttributeConverter::class)
    var phone: String? = null,

    @Column(name = "date_of_birth")
    var dateOfBirth: LocalDateTime? = null,

    var gender: String? = null,

    var city: String? = null,

    var country: String? = null,

    @Column(name = "avatar_url")
    var avatarUrl: String? = null,

    @Column(name = "deleted_at")
    var deletedAt: LocalDateTime? = null,

    @Column(name = "deactivation_reason")
    var deactivationReason: String? = null,

    @Version
    @Column(name = "profile_version")
    var profileVersion: Long = 1L,

    @Column(name = "created_at")
    var createdAt: LocalDateTime = LocalDateTime.now(),

    @Column(name = "updated_at")
    var updatedAt: LocalDateTime = LocalDateTime.now()
) {
    // Relasi LAZY tetap wajib berada di dalam body class agar tidak merusak hashCode() data class
    @OneToMany(mappedBy = "user", cascade = [CascadeType.ALL], fetch = FetchType.LAZY)
    var oauthProviders: MutableList<UserOAuthProvider> = mutableListOf()
}
