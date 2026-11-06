package com.animaunity.animaunity.features.vet.repository

import com.animaunity.animaunity.features.vet.model.DoctorSchedule
import org.springframework.data.jpa.repository.JpaRepository
import org.springframework.data.jpa.repository.Modifying
import org.springframework.data.jpa.repository.Query
import org.springframework.data.repository.query.Param
import org.springframework.stereotype.Repository
import java.util.UUID

@Repository
interface DoctorScheduleRepository : JpaRepository<DoctorSchedule, UUID> {
    fun findByUserId(userId: UUID): List<DoctorSchedule>
    fun deleteByUserIdAndDayOfWeek(userId: UUID, dayOfWeek: String)

    fun findByDoctorProfileId(doctorProfileId: UUID): List<DoctorSchedule>

    @Modifying
    @Query("DELETE FROM DoctorSchedule s WHERE s.doctorProfile.id = :doctorProfileId")
    fun deleteByDoctorProfileId(@Param("doctorProfileId") doctorProfileId: UUID)
}
