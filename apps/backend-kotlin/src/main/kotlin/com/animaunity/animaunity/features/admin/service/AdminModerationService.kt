package com.animaunity.animaunity.features.admin.service

import com.animaunity.animaunity.features.shelter.repository.ShelterRepository
import com.animaunity.animaunity.features.supplychain.repository.AdoptionRequestRepository
import com.animaunity.animaunity.features.supplychain.repository.PetRepository
import com.animaunity.animaunity.features.admin.dto.*
import com.animaunity.animaunity.model.User
import org.springframework.stereotype.Service
import org.springframework.transaction.annotation.Transactional
import java.util.UUID

@Service
class AdminModerationService(
    private val shelterRepository: ShelterRepository,
    private val adoptionRequestRepository: AdoptionRequestRepository,
    private val petRepository: PetRepository
) {

    /**
     * Memproses verifikasi kelayakan legalitas dokumen shelter kemitraan.
     */
    @Transactional
    fun verifyShelter(shelterId: UUID, dto: ShelterVerificationDto, adminUser: User): Result<Boolean> {
        return try {
            val shelter = shelterRepository.findById(shelterId)
                .orElseThrow { NoSuchElementException("Data profil pendaftaran shelter tidak ditemukan") }

            shelter.isVerified = dto.approve
            shelter.updatedBy = adminUser.email
            shelterRepository.save(shelter)
            
            Result.success(dto.approve)
        } catch (e: Exception) {
            Result.failure(e)
        }
    }

    /**
     * Memproses keputusan persetujuan dokumen lamaran adopsi (Cascade Approval).
     */
    @Transactional
    fun reviewAdoptionRequest(requestId: UUID, dto: AdoptionApprovalDto, adminUser: User): Result<String> {
        return try {
            val request = adoptionRequestRepository.findById(requestId)
                .orElseThrow { NoSuchElementException("Berkas pengajuan adopsi tidak ditemukan") }

            if (request.status != "PENDING") {
                return Result.failure(IllegalStateException("Berkas ini sudah diproses sebelumnya dan berstatus: ${request.status}"))
            }

            request.status = dto.status.uppercase()
            request.notes = dto.notes
            request.updatedBy = adminUser.email

            // Cascade Logic: Jika disetujui, ubah status hewan secara permanen menjadi ADOPTED
            val pet = request.pet ?: throw IllegalStateException("Integritas data rusak: Objek relasi hewan kosong")
            if (dto.status.uppercase() == "APPROVED") {
                pet.status = "ADOPTED"
                pet.updatedBy = adminUser.email
                petRepository.save(pet)
            } else if (dto.status.uppercase() == "REJECTED") {
                // Jika ditolak, kembalikan status hewan menjadi AVAILABLE agar bisa diajukan oleh orang lain
                pet.status = "AVAILABLE"
                pet.updatedBy = adminUser.email
                petRepository.save(pet)
            }

            adoptionRequestRepository.save(request)
            Result.success(request.status)
        } catch (e: Exception) {
            Result.failure(e)
        }
    }
}
