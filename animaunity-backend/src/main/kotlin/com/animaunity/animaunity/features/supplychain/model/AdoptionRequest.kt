package com.animaunity.animaunity.features.supplychain.model
import com.animaunity.animaunity.features.pet.model.Pet

import com.animaunity.animaunity.model.User
import jakarta.persistence.*
import org.hibernate.annotations.SQLDelete
import org.hibernate.annotations.Where
import java.time.OffsetDateTime
import java.time.ZoneOffset
import java.util.UUID
import org.hibernate.envers.Audited 
import org.hibernate.envers.RelationTargetAuditMode

@Entity
//@Audited
@Table(name = "adoption_requests")
@SQLDelete(sql = "UPDATE adoption_requests SET deleted_at = NOW() AT TIME ZONE 'UTC' WHERE id = ?")
@Where(clause = "deleted_at IS NULL")
data class AdoptionRequest(
    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    val id: UUID? = null,

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "pet_id", nullable = false)
    //@Audited(targetAuditMode = RelationTargetAuditMode.NOT_AUDITED)
    var pet: Pet? = null,

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    var user: User? = null,

    @Column(nullable = false)
    var status: String = "PENDING", // PENDING, APPROVED, REJECTED

    @Column(columnDefinition = "TEXT")
    var notes: String? = null,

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
