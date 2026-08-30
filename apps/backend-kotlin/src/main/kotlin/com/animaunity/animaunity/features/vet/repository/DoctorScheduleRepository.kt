package com.animaunity.animaunity.features.vet.repository

import com.animaunity.animaunity.features.vet.model.DoctorSchedule
import org.springframework.data.jpa.repository.JpaRepository
import org.springframework.stereotype.Repository
import java.util.UUID

@Repository
interface DoctorScheduleRepository : JpaRepository<DoctorSchedule, UUID> {
    fun findByUserId(userId: UUID): List<DoctorSchedule>
    fun deleteByUserIdAndDayOfWeek(userId: UUID, dayOfWeek: String)
}
