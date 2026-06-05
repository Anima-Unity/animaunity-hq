package com.animaunity.animaunity.features.shelter.service

import com.animaunity.animaunity.features.shelter.model.Shelter
import com.animaunity.animaunity.features.shelter.repository.ShelterRepository
import com.animaunity.animaunity.model.User
import org.springframework.stereotype.Service
import org.springframework.transaction.annotation.Transactional
import java.util.UUID

@Service
class ShelterService(
    private val shelterRepository: ShelterRepository
) {
    @Transactional
    fun registerShelter(name: String, address: String, city: String, phone: String, legalDocumentUrl: String, currentUser: User): Result<Shelter> {
        return try {
            val userId = currentUser.id ?: return Result.failure(IllegalArgumentException("User ID tidak valid"))
            
            val existingShelter = shelterRepository.findAll().find { it.user?.id == userId }
            if (existingShelter != null) {
                return Result.failure(IllegalStateException("Akun Anda telah terikat dengan shelter aktif"))
            }

            // DoD S3 Simulation: Mengamankan URL Dokumen Fisik
            val secureUrl = "https://s3.amazonaws.com/animaunity-production/legal/${UUID.randomUUID()}.pdf"

            val shelter = Shelter(
                user = currentUser,
                name = name,
                address = address,
                city = city,
                phone = phone,
                legalDocumentUrl = secureUrl,
                isVerified = false,
                createdBy = currentUser.email,
                updatedBy = currentUser.email
            )

            Result.success(shelterRepository.save(shelter))
        } catch (e: Exception) {
            Result.failure(e)
        }
    }
}
