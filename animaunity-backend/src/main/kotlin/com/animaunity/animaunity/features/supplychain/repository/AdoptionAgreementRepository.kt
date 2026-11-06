package com.animaunity.animaunity.features.supplychain.repository

import com.animaunity.animaunity.features.supplychain.model.AdoptionAgreement
import org.springframework.data.jpa.repository.JpaRepository
import org.springframework.stereotype.Repository
import java.util.UUID

@Repository
interface AdoptionAgreementRepository : JpaRepository<AdoptionAgreement, UUID> {
    fun findByAdoptionRequestId(adoptionRequestId: UUID): AdoptionAgreement?
}
