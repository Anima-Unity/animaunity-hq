package com.animaunity.animaunity.features.pet.repository

import com.animaunity.animaunity.features.pet.model.PetMedicalRecord
import org.springframework.data.jpa.repository.JpaRepository
import org.springframework.stereotype.Repository
import java.util.UUID

@Repository
interface PetMedicalRecordRepository : JpaRepository<PetMedicalRecord, UUID> {
    fun findAllByPetIdOrderByRecordDateDescCreatedAtDesc(petId: UUID): List<PetMedicalRecord>
    fun findByIdAndPetId(id: UUID, petId: UUID): PetMedicalRecord?
}
