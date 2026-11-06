// File: apps/backend-kotlin/src/main/kotlin/com/animaunity/animaunity/features/pet/repository/PetRepository.kt
package com.animaunity.animaunity.features.pet.repository

import com.animaunity.animaunity.features.pet.model.Pet
import org.springframework.data.jpa.repository.JpaRepository
import org.springframework.data.jpa.repository.JpaSpecificationExecutor
import org.springframework.data.jpa.repository.Query
import org.springframework.data.repository.query.Param
import org.springframework.stereotype.Repository
import java.time.OffsetDateTime
import java.util.UUID

@Repository
interface PetRepository : JpaRepository<Pet, UUID>, JpaSpecificationExecutor<Pet> {

    @Query("SELECT p FROM Pet p LEFT JOIN FETCH p.shelter LEFT JOIN FETCH p.user WHERE p.id = :id")
    fun findByIdWithDetails(@Param("id") id: UUID): Pet?

    fun findByShelterId(shelterId: UUID): List<Pet>

    @Query("SELECT COUNT(p) FROM Pet p WHERE p.createdBy = :email AND p.createdAt >= :since")
    fun countByCreatedByAndCreatedAtGreaterThanEqual(
        @Param("email") email: String,
        @Param("since") since: OffsetDateTime
    ): Long
}
