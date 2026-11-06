package com.animaunity.animaunity.features.supplychain.repository

import com.animaunity.animaunity.features.supplychain.model.AdoptionRequest
import org.springframework.data.jpa.repository.JpaRepository
import org.springframework.stereotype.Repository
import java.util.UUID

@Repository
interface AdoptionRequestRepository : JpaRepository<AdoptionRequest, UUID> {
    
    // Mengambil riwayat pengajuan adopsi milik pengguna tertentu (untuk halaman profil user)
    fun findByUserId(userId: UUID): List<AdoptionRequest>
    
    // Mengambil daftar pengajuan adopsi yang masuk ke hewan tertentu
    fun findByPetId(petId: UUID): List<AdoptionRequest>
    
    // Cek apakah user yang sama sedang mengajukan adopsi aktif pada hewan yang sama (mencegah double-request)
    fun existsByUserIdAndPetIdAndStatus(userId: UUID, petId: UUID, status: String): Boolean
}
