package com.animaunity.animaunity.features.pet.repository

import com.animaunity.animaunity.features.pet.model.PetPhoto
import org.springframework.data.jpa.repository.JpaRepository
import org.springframework.stereotype.Repository
import java.util.UUID

@Repository
interface PetPhotoRepository : JpaRepository<PetPhoto, UUID> {
    fun findByPetIdOrderBySortOrderAsc(petId: UUID): List<PetPhoto>
    fun countByPetId(petId: UUID): Long
    fun deleteByPetIdAndId(petId: UUID, id: UUID)
}
