package com.animaunity.animaunity.features.vet.repository

import com.animaunity.animaunity.features.vet.model.DoctorProfile
import org.springframework.data.jpa.repository.JpaRepository
import org.springframework.data.jpa.repository.Query
import org.springframework.data.repository.query.Param
import org.springframework.stereotype.Repository
import java.util.Optional
import java.util.UUID

@Repository
interface DoctorProfileRepository : JpaRepository<DoctorProfile, UUID> {
    fun findByUserId(userId: UUID): Optional<DoctorProfile>
    fun findByClinicIdAndStatus(clinicId: UUID, status: String): List<DoctorProfile>
    fun findByLicenseNumber(licenseNumber: String): Optional<DoctorProfile>
    fun findByStatus(status: String): List<DoctorProfile>

    @Query("SELECT COUNT(d) FROM DoctorProfile d WHERE d.clinic.id = :clinicId")
    fun countByClinicId(@Param("clinicId") clinicId: UUID): Long
}
