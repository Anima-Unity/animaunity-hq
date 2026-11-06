package com.animaunity.animaunity.features.vet.model

import com.animaunity.animaunity.model.User
import jakarta.persistence.*
import org.hibernate.annotations.JdbcTypeCode
import org.hibernate.annotations.SQLDelete
import org.hibernate.annotations.SQLRestriction
import org.hibernate.type.SqlTypes
import java.math.BigDecimal
import java.time.OffsetDateTime
import java.time.ZoneOffset
import java.util.UUID

@Entity
@Table(name = "vet_clinics")
@SQLDelete(sql = "UPDATE vet_clinics SET deleted_at = NOW() AT TIME ZONE 'UTC' WHERE id = ? AND version = ?")
@SQLRestriction("deleted_at IS NULL")
data class VetClinic(
    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    val id: UUID? = null,

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    var user: User? = null,

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "lead_doctor_id")
    var leadDoctor: DoctorProfile? = null,

    @Column(name = "lead_doctor_sip")
    var leadDoctorSip: String? = null,

    @Column(name = "operational_license_number")
    var operationalLicenseNumber: String? = null,

    @Column(name = "permit_document_url", length = 2048)
    var permitDocumentUrl: String? = null,

    @Column(nullable = false)
    var name: String = "",

    var tagline: String? = null,

    @Column(columnDefinition = "TEXT", nullable = false)
    var address: String = "",

    @Column(nullable = false)
    var city: String = "",

    @Column(nullable = false)
    var phone: String = "",

    var whatsapp: String? = null,

    @Column(name = "doctor_in_charge", nullable = false)
    var doctorInCharge: String = "",

    @Column(name = "doctor_title", nullable = false)
    var doctorTitle: String = "Dokter Penanggung Jawab",

    @Column(nullable = false, precision = 3, scale = 2)
    var rating: BigDecimal = BigDecimal("5.0"),

    @Column(name = "total_reviews", nullable = false)
    var totalReviews: Int = 0,

    @Column(name = "is_open", nullable = false)
    var isOpen: Boolean = true,

    @Column(name = "is_emergency_24h", nullable = false)
    var isEmergency24h: Boolean = false,

    @Column(name = "is_verified", nullable = false)
    var isVerified: Boolean = false,

    @JdbcTypeCode(SqlTypes.ARRAY)
    @Column(name = "facilities", columnDefinition = "text[]")
    var facilities: MutableList<String> = mutableListOf(),

    @Column(name = "image_url", length = 2048)
    var imageUrl: String? = null,

    @Column(name = "banner_url", length = 2048)
    var bannerUrl: String? = null,

    @Column(nullable = false, precision = 10, scale = 7)
    var latitude: BigDecimal = BigDecimal.ZERO,

    @Column(nullable = false, precision = 10, scale = 7)
    var longitude: BigDecimal = BigDecimal.ZERO,

    @Column(nullable = false, length = 30)
    var color: String = "#059669",

    @Column(name = "consultation_fee")
    var consultationFee: String? = null,

    @Column(name = "operating_hours")
    var operatingHours: String? = null,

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
