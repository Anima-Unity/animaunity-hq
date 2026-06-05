package com.animaunity.animaunity.features.donation.repository

import com.animaunity.animaunity.features.donation.model.DonationCampaign
import org.springframework.data.jpa.repository.JpaRepository
import org.springframework.stereotype.Repository
import java.util.UUID
import java.util.Optional

@Repository
interface DonationCampaignRepository : JpaRepository<DonationCampaign, UUID> {
    fun findBySlug(slug: String): Optional<DonationCampaign>
    fun existsBySlug(slug: String): Boolean
}
