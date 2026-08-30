package com.animaunity.animaunity.features.vet.model

import com.animaunity.animaunity.model.User
import jakarta.persistence.*
import org.hibernate.annotations.SQLDelete
import org.hibernate.annotations.SQLRestriction
import java.time.OffsetDateTime
import java.time.ZoneOffset
import java.util.UUID

@Entity
@Table(name = "doctor_profiles")
@SQLDelete(sql = "UPDATE doctor_profiles SET deleted_at = NOW() AT TIME ZONE 'UTC' WHERE id = ? AND version = ?")
@SQLRestriction("deleted_at IS NULL")
data class DoctorProfile(
    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    val id: UUID? = null,

    @OneToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false, unique = true)
    var user: User? = null,

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "clinic_id")
    var clinic: VetClinic? = null,

    @Column(name = "full_name")
    var fullName: String? = null,

    var title: String? = null,

    @Column(name = "license_number", nullable = false, unique = true)
    var licenseNumber: String = "",

    var specialization: String? = null,

    @Column(columnDefinition = "TEXT")
    var bio: String? = null,

    @Column(name = "practice_address", columnDefinition = "TEXT")
    var practiceAddress: String? = null,

    @Column(name = "photo_url", length = 2048)
    var photoUrl: String? = null,

    @Column(name = "consultation_fee")
    var consultationFee: String? = null,

    @Column(name = "is_lead_doctor", nullable = false)
    var isLeadDoctor: Boolean = false,

    @Column(nullable = false)
    var status: String = "PENDING", // PENDING, APPROVED, REJECTED

    @Column(name = "sip_document_url", length = 2048)
    var sipDocumentUrl: String? = null,

    @Column(name = "rejection_reason", columnDefinition = "TEXT")
    var rejectionReason: String? = null,

    @OneToMany(mappedBy = "doctorProfile", cascade = [CascadeType.ALL], orphanRemoval = true, fetch = FetchType.LAZY)
    var schedules: MutableList<DoctorSchedule> = mutableListOf(),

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
