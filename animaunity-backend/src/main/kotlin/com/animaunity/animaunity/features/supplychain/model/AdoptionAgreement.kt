package com.animaunity.animaunity.features.supplychain.model
import com.animaunity.animaunity.features.pet.model.Pet

import jakarta.persistence.*
import org.hibernate.envers.Audited
import java.time.OffsetDateTime
import java.time.ZoneOffset
import java.util.UUID

@Entity
@Table(name = "adoption_agreements")
//@Audited // Integrasi otomatis ke Hibernate Envers sesuai spesifikasi ADR-031
class AdoptionAgreement(
    @Id
    val id: UUID = UUID.randomUUID(),

    @OneToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "adoption_request_id", nullable = false)
    val adoptionRequest: AdoptionRequest? = null,

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "pet_id", nullable = false)
    val pet: Pet? = null,

    @Column(name = "provider_id", nullable = false)
    val providerId: UUID? = null,

    @Column(name = "adopter_id", nullable = false)
    val adopterId: UUID? = null,

    @Column(name = "agreement_text", nullable = false, columnDefinition = "TEXT")
    val agreementText: String = "",

    @Column(name = "digital_signature", nullable = false, length = 64)
    var digitalSignature: String = "",

    @Column(nullable = false)
    var status: String = "PENDING", // PENDING, SIGNED

    @Column(name = "created_at", nullable = false, updatable = false)
    var createdAt: OffsetDateTime = OffsetDateTime.now(ZoneOffset.UTC),

    @Column(name = "updated_at", nullable = false)
    var updatedAt: OffsetDateTime = OffsetDateTime.now(ZoneOffset.UTC)
)
