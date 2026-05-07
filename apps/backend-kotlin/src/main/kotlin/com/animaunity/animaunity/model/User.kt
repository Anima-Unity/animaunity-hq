package com.animaunity.animaunity.model

import jakarta.persistence.*
import java.time.Instant

@Entity
@Table(name = "users")
class User(
    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    var id: String = "",
    
    @Column(nullable = false)
    var name: String = "",
    
    @Column(nullable = false, unique = true)
    var email: String = "",
    
    @Column(nullable = false)
    var password: String = "",
    
    var role: String = "user",
    
    @Column(name = "email_verified_at")
    var emailVerifiedAt: Instant? = null,
    
    @Column(name = "created_at")
    var createdAt: Instant = Instant.now(),
    
    @Column(name = "updated_at")
    var updatedAt: Instant = Instant.now()
) {
    fun hasVerifiedEmail(): Boolean = emailVerifiedAt != null
    
    @PreUpdate
    fun preUpdate() {
        updatedAt = Instant.now()
    }
    
    companion object {
        fun fromEmail(email: String): String = java.security.MessageDigest.getInstance("SHA-1")
            .digest(email.toByteArray())
            .joinToString("") { "%02x".format(it) }
    }
}