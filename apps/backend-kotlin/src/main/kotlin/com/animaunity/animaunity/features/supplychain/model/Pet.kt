package com.animaunity.animaunity.features.supplychain.model

import com.animaunity.animaunity.features.shelter.model.Shelter
import jakarta.persistence.*
import org.hibernate.annotations.SQLDelete
import org.hibernate.annotations.Where
import java.time.OffsetDateTime
import java.time.ZoneOffset
import java.util.UUID

@Entity
@Table(name = "pets")
@SQLDelete(sql = "UPDATE pets SET deleted_at = NOW() AT TIME ZONE 'UTC' WHERE id = ?")
@Where(clause = "deleted_at IS NULL")
data class Pet(
    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    val id: UUID? = null,

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "shelter_id", nullable = false)
    var shelter: Shelter? = null,

    @Column(nullable = false)
    var name: String = "",

    var breed: String? = null,

    @Column(name = "age_months")
    var ageMonths: Int? = null,

    var gender: String? = null,

    var size: String? = null,

    @Column(columnDefinition = "TEXT")
    var description: String? = null,

    @Column(nullable = false)
    var status: String = "AVAILABLE", // AVAILABLE, PENDING, ADOPTED, SUSPENDED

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
        
        // Eksekusi penegakan Kebijakan P-01 saat pembuatan data baru
        validateAntiCommercialism()
    }

    @PreUpdate
    protected fun onUpdate() {
        updatedAt = OffsetDateTime.now(ZoneOffset.UTC)
        
        // Eksekusi penegakan Kebijakan P-01 saat terjadi pembaruan data
        validateAntiCommercialism()
    }

    /**
     * Kebijakan Tata Kelola P-01: Filter Transaksional Anti-Komersialisasi Hewan
     * Diisolasi sebagai fungsi internal yang dipanggil secara konsisten di dalam lifecycle hooks resmi.
     */
    fun validateAntiCommercialism() {
        val checkText = "$name ${description ?: ""}".lowercase()

        // Kamus kata terlarang berbasis standarisasi zero-cost moderation Fase 1
        val forbiddenKeywords = listOf(
            "rp", "harga", "nego", "dijual", "jual", "bayar", "membeli",
            "beli", "mahrit", "fee adopsi", "ongkos ganti", "biaya adopsi"
        )

        val containsCommercialism = forbiddenKeywords.any { checkText.contains(it) }

        if (containsCommercialism) {
            this.status = "SUSPENDED"
        }
    }
}
