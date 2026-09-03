package com.animaunity.animaunity.features.vet.model

import com.animaunity.animaunity.model.User
import jakarta.persistence.*
import org.hibernate.annotations.SQLDelete
import org.hibernate.annotations.SQLRestriction
import java.time.OffsetDateTime
import java.time.ZoneOffset
import java.util.UUID

@Entity
@Table(name = "vet_reviews")
@SQLDelete(sql = "UPDATE vet_reviews SET deleted_at = NOW() AT TIME ZONE 'UTC' WHERE id = ? AND version = ?")
@SQLRestriction("deleted_at IS NULL")
data class VetReview(
    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    val id: UUID? = null,

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "clinic_id", nullable = false)
    var clinic: VetClinic? = null,

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "doctor_profile_id")
    var doctorProfile: DoctorProfile? = null,

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    var user: User? = null,

    @OneToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "appointment_id", nullable = false, unique = true)
    var appointment: Appointment? = null,

    @Column(nullable = false)
    var rating: Int = 5,

    @Column(columnDefinition = "TEXT")
    var comment: String? = null,

    @Column(name = "doctor_reply", columnDefinition = "TEXT")
    var doctorReply: String? = null,

    @Column(name = "doctor_replied_at")
    var doctorRepliedAt: OffsetDateTime? = null,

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
)
