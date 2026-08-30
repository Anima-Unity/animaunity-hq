package com.animaunity.animaunity.features.vet.repository

import com.animaunity.animaunity.features.vet.model.Appointment
import org.springframework.data.jpa.repository.JpaRepository
import org.springframework.data.jpa.repository.Query
import org.springframework.data.repository.query.Param
import org.springframework.stereotype.Repository
import java.time.LocalDate
import java.time.LocalTime
import java.util.UUID

@Repository
interface AppointmentRepository : JpaRepository<Appointment, UUID> {
    fun findByUserIdOrderByAppointmentDateDescStartTimeDesc(userId: UUID): List<Appointment>

    fun findByDoctorProfileIdOrderByAppointmentDateDescStartTimeDesc(doctorProfileId: UUID): List<Appointment>

    @Query(
        """
        SELECT a FROM Appointment a 
        WHERE a.doctorProfile.id = :doctorId 
          AND a.appointmentDate = :date 
          AND a.status IN ('PENDING', 'CONFIRMED')
          AND NOT (:endTime <= a.startTime OR :startTime >= a.endTime)
    """
    )
    fun findOverlappingAppointments(
        @Param("doctorId") doctorId: UUID,
        @Param("date") date: LocalDate,
        @Param("startTime") startTime: LocalTime,
        @Param("endTime") endTime: LocalTime
    ): List<Appointment>
}
