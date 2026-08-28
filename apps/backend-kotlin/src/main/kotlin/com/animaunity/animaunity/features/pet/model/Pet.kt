// File: apps/backend-kotlin/src/main/kotlin/com/animaunity/animaunity/features/pet/model/Pet.kt
package com.animaunity.animaunity.features.pet.model

import com.animaunity.animaunity.features.shelter.model.Shelter
import com.animaunity.animaunity.model.User
import jakarta.persistence.*
import org.hibernate.annotations.SQLDelete
import org.hibernate.annotations.Where
import java.time.LocalDate
import java.time.OffsetDateTime
import java.time.ZoneOffset
import java.util.UUID

@Entity
@Table(name = "pets")
@SQLDelete(sql = "UPDATE pets SET deleted_at = NOW() AT TIME ZONE 'UTC' WHERE id = ? AND version = ?")
@Where(clause = "deleted_at IS NULL")
data class Pet(
    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    val id: UUID? = null,

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "shelter_id")
    var shelter: Shelter? = null,

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id")
    var user: User? = null,

    @Column(nullable = false)
    var name: String = "",

    var species: String? = null,

    var breed: String? = null,

    var color: String? = null,

    @Column(name = "date_of_birth")
    var dateOfBirth: LocalDate? = null,

    @Column(name = "age_months")
    var ageMonths: Int? = null,

    var gender: String? = null,

    var size: String? = null,

    @Column(name = "distinctive_features", columnDefinition = "TEXT")
    var distinctiveFeatures: String? = null,

    @Column(name = "microchip_id")
    var microchipId: String? = null,

    @Column(name = "photo_path", length = 2048)
    var photoPath: String? = null,

    @OneToMany(mappedBy = "pet", cascade = [CascadeType.ALL], orphanRemoval = true, fetch = FetchType.LAZY)
    @OrderBy("sortOrder ASC, createdAt ASC")
    var photos: MutableList<PetPhoto> = mutableListOf(),

    @Column(columnDefinition = "TEXT")
    var description: String? = null,

    @Column(nullable = false)
    var status: String = "AVAILABLE",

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
        validateAntiCommercialism()
    }

    @PreUpdate
    protected fun onUpdate() {
        updatedAt = OffsetDateTime.now(ZoneOffset.UTC)
        validateAntiCommercialism()
    }

    fun validateAntiCommercialism() {
        val checkText = "$name ${description ?: ""}".lowercase()
        val forbiddenKeywords = listOf(
            "rp", "harga", "nego", "dijual", "jual", "bayar", "membeli",
            "beli", "mahrit", "fee adopsi", "ongkos ganti", "biaya adopsi"
        )
        if (forbiddenKeywords.any { checkText.contains(it) }) {
            this.status = "SUSPENDED"
        }
    }
}
