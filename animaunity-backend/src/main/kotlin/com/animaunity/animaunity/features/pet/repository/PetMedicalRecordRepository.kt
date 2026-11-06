package com.animaunity.animaunity.features.pet.repository

import com.animaunity.animaunity.features.pet.model.PetMedicalRecord
import org.springframework.data.jpa.repository.JpaRepository
import org.springframework.data.jpa.repository.Query
import org.springframework.data.repository.query.Param
import org.springframework.stereotype.Repository
import java.util.UUID

@Repository
interface PetMedicalRecordRepository : JpaRepository<PetMedicalRecord, UUID> {
    fun findAllByPetIdOrderByRecordDateDescCreatedAtDesc(petId: UUID): List<PetMedicalRecord>
    fun findByIdAndPetId(id: UUID, petId: UUID): PetMedicalRecord?

    @Query("""
        SELECT r FROM PetMedicalRecord r
        JOIN FETCH r.pet p
        LEFT JOIN FETCH p.user u
        WHERE r.doctorProfile.id = :doctorProfileId
        ORDER BY r.recordDate DESC, r.createdAt DESC
    """)
    fun findAllByDoctorProfileIdWithPetAndUser(@Param("doctorProfileId") doctorProfileId: UUID): List<PetMedicalRecord>
}
