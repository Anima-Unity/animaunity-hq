package com.animaunity.animaunity.features.supplychain.repository

import com.animaunity.animaunity.features.supplychain.model.Pet
import org.springframework.data.jpa.repository.JpaRepository
import org.springframework.data.jpa.repository.Query
import org.springframework.data.repository.query.Param
import org.springframework.stereotype.Repository
import java.time.OffsetDateTime
import java.util.UUID

@Repository
interface PetRepository : JpaRepository<Pet, UUID> {

    @Query("SELECT p FROM Pet p JOIN FETCH p.shelter WHERE p.status = :status")
    fun findByStatusWithShelter(@Param("status") status: String): List<Pet>

    fun findByShelterId(shelterId: UUID): List<Pet>

    // 🟢 Kebijakan P-02: Hitung total post pengguna dalam kurun waktu tertentu untuk mendeteksi backyard breeder
    @Query("SELECT COUNT(p) FROM Pet p WHERE p.createdBy = :email AND p.createdAt >= :since")
    fun countByCreatedByAndCreatedAtGreaterThanEqual(
        @Param("email") email: String, 
        @Param("since") since: OffsetDateTime
    ): Long
}
