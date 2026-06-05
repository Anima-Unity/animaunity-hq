package com.animaunity.animaunity.features.donation.repository

import com.animaunity.animaunity.features.donation.model.Donation
import org.springframework.data.jpa.repository.JpaRepository
import org.springframework.stereotype.Repository
import java.util.UUID
import java.util.Optional

@Repository
interface DonationRepository : JpaRepository<Donation, UUID> {
    // Mencari riwayat transaksi berdasarkan snap_token token penagihan Midtrans Snap
    fun findBySnapToken(snapToken: String): Optional<Donation>
}
