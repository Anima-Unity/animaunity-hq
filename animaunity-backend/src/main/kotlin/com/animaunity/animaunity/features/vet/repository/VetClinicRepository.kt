package com.animaunity.animaunity.features.vet.repository

import com.animaunity.animaunity.features.vet.model.VetClinic
import org.springframework.data.jpa.repository.JpaRepository
import org.springframework.stereotype.Repository
import java.util.UUID

@Repository
interface VetClinicRepository : JpaRepository<VetClinic, UUID> {
    fun findByIsVerifiedTrue(): List<VetClinic>
    fun findByCityIgnoreCaseAndIsVerifiedTrue(city: String): List<VetClinic>
}
