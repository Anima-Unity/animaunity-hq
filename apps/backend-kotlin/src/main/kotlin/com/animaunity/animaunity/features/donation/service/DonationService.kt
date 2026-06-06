package com.animaunity.animaunity.features.donation.service

import com.animaunity.animaunity.features.donation.dto.*
import com.animaunity.animaunity.features.donation.model.Donation
import com.animaunity.animaunity.features.donation.model.DonationCampaign
import com.animaunity.animaunity.features.donation.repository.DonationCampaignRepository
import com.animaunity.animaunity.features.donation.repository.DonationRepository
import com.animaunity.animaunity.features.shelter.repository.ShelterRepository
import com.animaunity.animaunity.model.User
import org.springframework.stereotype.Service
import org.springframework.transaction.annotation.Transactional
import java.time.OffsetDateTime
import java.time.ZoneOffset
import java.util.UUID

@Service
class DonationService(
    private val donationRepository: DonationRepository,
    private val donationCampaignRepository: DonationCampaignRepository,
    private val shelterRepository: ShelterRepository
) {

    /**
     * Membuat kampanye penggalangan dana baru (Khusus Pengelola Shelter Mitra).
     */
    @Transactional
    fun createCampaign(currentUser: User, dto: DonationCampaignCreateDto): Result<DonationCampaignResponseDto> {
        return try {
            val userId = currentUser.id ?: return Result.failure(IllegalArgumentException("User ID tidak valid"))
            
            val shelter = shelterRepository.findAll().find { it.user?.id == userId }
                ?: return Result.failure(IllegalStateException("Akses ditolak: Anda harus mengelola shelter aktif untuk dapat membuka donasi"))

            val generatedSlug = dto.title.lowercase().replace(Regex("[^a-z0-9\\s-]"), "").replace(Regex("\\s+"), "-").trim('-')
            if (donationCampaignRepository.existsBySlug(generatedSlug)) {
                return Result.failure(IllegalStateException("Judul kampanye sudah digunakan, harap gunakan judul lain"))
            }

            val campaign = DonationCampaign(
                shelter = shelter,
                title = dto.title,
                slug = generatedSlug,
                description = dto.description,
                targetAmount = dto.targetAmount,
                currentAmount = java.math.BigDecimal.ZERO,
                status = "ACTIVE",
                createdBy = currentUser.email,
                updatedBy = currentUser.email
            )

            val savedCampaign = donationCampaignRepository.save(campaign)
            Result.success(mapToCampaignResponseDto(savedCampaign))
        } catch (e: Exception) {
            Result.failure(e)
        }
    }

    /**
     * Menginisiasi proses donasi dan menerbitkan token tagihan Midtrans Snap.
     */
    @Transactional
    fun initiateDonation(currentUser: User?, campaignId: UUID, dto: DonationCreateDto): Result<DonationResponseDto> {
        return try {
            val campaign = donationCampaignRepository.findById(campaignId)
                .orElseThrow { NoSuchElementException("Kampanye donasi tidak ditemukan") }

            if (campaign.status != "ACTIVE") {
                return Result.failure(IllegalStateException("Kampanye donasi ini sudah tidak menerima sumbangan dana"))
            }

            // Inisiasi data transaksi awal berstatus PENDING
            val donation = Donation(
                campaign = campaign,
                user = currentUser,
                amount = dto.amount,
                status = "PENDING",
                snapToken = "SNAP-TOKEN-SIMULATED-${UUID.randomUUID()}" // Simulasi Token SDK Midtrans Snap
            )

            val savedDonation = donationRepository.save(donation)
            Result.success(mapToDonationResponseDto(savedDonation))
        } catch (e: Exception) {
            Result.failure(e)
        }
    }

    /**
     * Memproses Webhook Callback asynchronous resmi dari server Midtrans.
     */
    @Transactional
    fun processMidtransNotification(snapToken: String, midtransStatus: String, paymentType: String): Result<Boolean> {
        return try {
            val donation = donationRepository.findBySnapToken(snapToken)
                .orElseThrow { NoSuchElementException("Data rekam transaksi donasi tidak teridentifikasi") }

            // Mencegah idempotensi ganda jika webhook dikirim berulang oleh Midtrans
            if (donation.status == "SETTLEMENT") {
                return Result.success(true)
            }

            if (midtransStatus == "settlement" || midtransStatus == "capture") {
                donation.status = "SETTLEMENT"
                donation.paymentType = paymentType
                donation.settlementTime = OffsetDateTime.now(ZoneOffset.UTC)

                // Akumulasikan dana secara atomik ke kampanye target
                val campaign = donation.campaign ?: throw IllegalStateException("Data relasi kampanye kosong")
                campaign.currentAmount = campaign.currentAmount.add(donation.amount)
                
                // Jika target dana sudah terpenuhi, otomatis kunci status kampanye
                if (campaign.currentAmount >= campaign.targetAmount) {
                    campaign.status = "COMPLETED"
                }

                donationCampaignRepository.save(campaign)
                donationRepository.save(donation)
            } else if (midtransStatus == "expire" || midtransStatus == "cancel") {
                donation.status = "EXPIRED"
                donationRepository.save(donation)
            }

            Result.success(true)
        } catch (e: Exception) {
            Result.failure(e)
        }
    }

    private fun mapToCampaignResponseDto(c: DonationCampaign): DonationCampaignResponseDto {
        return DonationCampaignResponseDto(
            id = c.id ?: throw IllegalStateException("Campaign ID kosong"),
            shelterName = c.shelter?.name ?: "Unknown Shelter",
            title = c.title,
            slug = c.slug,
            description = c.description,
            targetAmount = c.targetAmount,
            currentAmount = c.currentAmount,
            status = c.status
        )
    }

    private fun mapToDonationResponseDto(d: Donation): DonationResponseDto {
        return DonationResponseDto(
            id = d.id ?: throw IllegalStateException("Donation ID kosong"),
            campaignTitle = d.campaign?.title ?: "Unknown Campaign",
            donorName = d.user?.name ?: "Anonim",
            amount = d.amount,
            status = d.status,
            snapToken = d.snapToken
        )
    }
}
