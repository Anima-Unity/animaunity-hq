package com.animaunity.animaunity.features.supplychain.repository

import com.animaunity.animaunity.features.supplychain.model.Pet
import org.springframework.data.jpa.repository.JpaRepository
import org.springframework.stereotype.Repository
import java.util.UUID

@Repository
interface PetRepository : JpaRepository<Pet, UUID> {
    
    // Mengambil daftar hewan berdasarkan status (misal: hanya yang 'AVAILABLE' untuk halaman adopsi publik)
    fun findByStatus(status: String): List<Pet>
    
    // Mengambil daftar hewan yang berada di bawah naungan shelter tertentu
    fun findByShelterId(shelterId: UUID): List<Pet>
}
