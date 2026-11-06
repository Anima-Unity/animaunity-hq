package com.animaunity.animaunity.features.vet.repository

import com.animaunity.animaunity.features.vet.model.VetReview
import org.springframework.data.jpa.repository.JpaRepository
import org.springframework.data.jpa.repository.Query
import org.springframework.data.repository.query.Param
import org.springframework.stereotype.Repository
import java.math.BigDecimal
import java.util.Optional
import java.util.UUID

@Repository
interface VetReviewRepository : JpaRepository<VetReview, UUID> {
    fun findByClinicIdOrderByCreatedAtDesc(clinicId: UUID): List<VetReview>
    fun findByAppointmentId(appointmentId: UUID): Optional<VetReview>
    fun existsByAppointmentId(appointmentId: UUID): Boolean

    @Query("SELECT AVG(r.rating) FROM VetReview r WHERE r.clinic.id = :clinicId")
    fun calculateAverageRatingByClinicId(@Param("clinicId") clinicId: UUID): Double?

    @Query("SELECT COUNT(r) FROM VetReview r WHERE r.clinic.id = :clinicId")
    fun countByClinicId(@Param("clinicId") clinicId: UUID): Long
}
