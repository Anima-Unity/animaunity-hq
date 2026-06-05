package com.animaunity.animaunity.features.shelter.model

import com.animaunity.animaunity.model.User
import jakarta.persistence.*
import org.hibernate.envers.Audited
import org.hibernate.annotations.SQLDelete
import org.hibernate.annotations.Where
import java.time.OffsetDateTime
import java.time.ZoneOffset
import java.util.UUID

@Entity
@Table(name = "shelters")
@Audited
@SQLDelete(sql = "UPDATE shelters SET deleted_at = NOW() AT TIME ZONE 'UTC' WHERE id = ?")
@Where(clause = "deleted_at IS NULL")
data class Shelter(
    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    val id: UUID? = null,

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    var user: User? = null,

    @Column(nullable = false)
    var name: String = "",

    @Column(nullable = false, unique = true)
    var slug: String = "",

    @Column(nullable = false)
    var email: String = "",

    var phone: String? = null,

    @Column(columnDefinition = "TEXT")
    var address: String? = null,

    var city: String? = null,

    var country: String? = null,

    @Column(name = "legal_document_url", columnDefinition = "TEXT")
    var legalDocumentUrl: String? = null,

    @Column(name = "is_verified", nullable = false)
    var isVerified: Boolean = false,

    @Version
    @Column(nullable = false)
    var version: Long = 0L,

    @Column(name = "created_at", nullable = false, updatable = false)
    var createdAt: OffsetDateTime = OffsetDateTime.now(ZoneOffset.UTC),

    @Column(name = "updated_at", nullable = false)
    var updatedAt: OffsetDateTime = OffsetDateTime.now(ZoneOffset.UTC),

    @Column(name = "deleted_at")
    var deletedAt: OffsetDateTime? = null,

    @Column(name = "created_by")
    var createdBy: String? = null,

    @Column(name = "updated_by")
    var updatedBy: String? = null
) {
    @PrePersist
    protected fun onCreate() {
        val now = OffsetDateTime.now(ZoneOffset.UTC)
        createdAt = now
        updatedAt = now
    }

    @PreUpdate
    protected fun onUpdate() {
        updatedAt = OffsetDateTime.now(ZoneOffset.UTC)
    }
}
