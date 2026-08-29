package com.animaunity.animaunity.features.pet.model

import com.animaunity.animaunity.model.User
import jakarta.persistence.*
import org.hibernate.annotations.SQLDelete
import org.hibernate.annotations.Where
import java.math.BigDecimal
import java.time.LocalDate
import java.time.OffsetDateTime
import java.time.ZoneOffset
import java.util.UUID

@Entity
@Table(name = "pet_medical_records")
@SQLDelete(sql = "UPDATE pet_medical_records SET deleted_at = NOW() AT TIME ZONE 'UTC' WHERE id = ?")
@Where(clause = "deleted_at IS NULL")
data class PetMedicalRecord(
    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    val id: UUID? = null,

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "pet_id", nullable = false)
    var pet: Pet,

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    var user: User,

    @Column(nullable = false)
    var type: String = "VACCINE",

    @Column(nullable = false)
    var title: String = "",

    @Column(name = "clinic_name")
    var clinicName: String? = null,

    @Column(name = "vet_name")
    var vetName: String? = null,

    @Column(name = "record_date", nullable = false)
    var recordDate: LocalDate = LocalDate.now(),

    @Column(name = "next_due_date")
    var nextDueDate: LocalDate? = null,

    @Column(name = "weight_kg", precision = 5, scale = 2)
    var weightKg: BigDecimal? = null,

    @Column(columnDefinition = "TEXT")
    var notes: String? = null,

    @Column(name = "attachment_path", length = 2048)
    var attachmentPath: String? = null,

    @Column(name = "created_at", nullable = false, updatable = false)
    var createdAt: OffsetDateTime = OffsetDateTime.now(ZoneOffset.UTC),

    @Column(name = "updated_at", nullable = false)
    var updatedAt: OffsetDateTime = OffsetDateTime.now(ZoneOffset.UTC),

    @Column(name = "deleted_at")
    var deletedAt: OffsetDateTime? = null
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
