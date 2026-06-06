// Path: apps/backend-kotlin/src/main/kotlin/com/animaunity/animaunity/features/supplychain/repository/PetRepository.kt
package com.animaunity.animaunity.features.supplychain.repository

import com.animaunity.animaunity.features.supplychain.model.Pet
import org.springframework.data.jpa.repository.JpaRepository
import org.springframework.data.jpa.repository.Query
import org.springframework.data.repository.query.Param
import org.springframework.stereotype.Repository
import java.util.UUID

@Repository
interface PetRepository : JpaRepository<Pet, UUID> {

    // 🟢 Optimalisasi Kritis: Gunakan JOIN FETCH untuk melenyapkan N+1 dan LazyInitializationException
    @Query("SELECT p FROM Pet p JOIN FETCH p.shelter WHERE p.status = :status")
    fun findByStatusWithShelter(@Param("status") status: String): List<Pet>

    fun findByShelterId(shelterId: UUID): List<Pet>
}
