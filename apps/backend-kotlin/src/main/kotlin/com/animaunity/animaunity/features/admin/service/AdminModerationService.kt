package com.animaunity.animaunity.features.admin.service
import com.animaunity.animaunity.features.pet.model.Pet

import com.animaunity.animaunity.features.shelter.repository.ShelterRepository
import com.animaunity.animaunity.features.supplychain.repository.AdoptionRequestRepository
import com.animaunity.animaunity.features.pet.repository.PetRepository
import com.animaunity.animaunity.features.admin.dto.*
import com.animaunity.animaunity.model.User
import org.slf4j.LoggerFactory
import org.springframework.stereotype.Service
import org.springframework.transaction.annotation.Transactional
import java.util.UUID

@Service
class AdminModerationService(
    private val shelterRepository: ShelterRepository,
    private val adoptionRequestRepository: AdoptionRequestRepository,
    private val petRepository: PetRepository
) {

    private val log = LoggerFactory.getLogger(AdminModerationService::class.java)

    /**
     * Memproses verifikasi kelayakan legalitas dokumen shelter kemitraan + Audit Log.
     */
    @Transactional
    fun verifyShelter(shelterId: UUID, dto: ShelterVerificationDto, adminUser: User): Result<Boolean> {
        return try {
            val shelter = shelterRepository.findById(shelterId)
                .orElseThrow { NoSuchElementException("Data profil pendaftaran shelter tidak ditemukan") }

            shelter.isVerified = dto.approve
            shelter.updatedBy = adminUser.email
            shelterRepository.save(shelter)
            
            // KEPATUHAN REGULASI: Pemicuan Audit Trail System Log
            log.info("[AUDIT LOG] ACTION=VERIFY_SHELTER | TARGET_ID=$shelterId | OPERATOR=${adminUser.email} | STATUS=${if(dto.approve) "APPROVED" else "REJECTED"}")
            
            Result.success(dto.approve)
        } catch (e: Exception) {
            Result.failure(e)
        }
    }

    /**
     * Memproses keputusan persetujuan dokumen lamaran adopsi (Cascade Approval) + Audit Log.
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

            val pet = request.pet ?: throw IllegalStateException("Integritas data rusak: Objek relasi hewan kosong")
            if (dto.status.uppercase() == "APPROVED") {
                pet.status = "ADOPTED"
                pet.updatedBy = adminUser.email
                petRepository.save(pet)
            } else if (dto.status.uppercase() == "REJECTED") {
                pet.status = "AVAILABLE"
                pet.updatedBy = adminUser.email
                petRepository.save(pet)
            }

            adoptionRequestRepository.save(request)
            
            // KEPATUHAN REGULASI: Pemicuan Audit Trail System Log untuk Cascade Mutation
            log.info("[AUDIT LOG] ACTION=REVIEW_ADOPTION | TARGET_REQUEST_ID=$requestId | TARGET_PET_ID=${pet.id} | OPERATOR=${adminUser.email} | FINAL_STATE=${request.status}")

            Result.success(request.status)
        } catch (e: Exception) {
            Result.failure(e)
        }
    }
}
