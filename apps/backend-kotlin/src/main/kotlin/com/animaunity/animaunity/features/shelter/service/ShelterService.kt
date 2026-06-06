// Path: apps/backend-kotlin/src/main/kotlin/com/animaunity/animaunity/features/shelter/service/ShelterService.kt
package com.animaunity.animaunity.features.shelter.service

import com.animaunity.animaunity.features.shelter.dto.ShelterRegisterDto
import com.animaunity.animaunity.features.shelter.model.Shelter
import com.animaunity.animaunity.features.shelter.repository.ShelterRepository
import com.animaunity.animaunity.model.User
import org.springframework.stereotype.Service
import org.springframework.transaction.annotation.Transactional
import java.util.UUID
import java.util.Locale

@Service
class ShelterService(
    private val shelterRepository: ShelterRepository
) {
    @Transactional
    fun registerShelter(dto: ShelterRegisterDto, currentUser: User): Result<Shelter> {
        return try {
            val userId = currentUser.id ?: return Result.failure(IllegalArgumentException("User ID tidak valid"))
            
            // 🟢 Perbaikan Performa: Cek eksistensi menggunakan index DB
            if (shelterRepository.existsByUserId(userId)) {
                return Result.failure(IllegalStateException("Akun Anda telah terikat dengan shelter aktif"))
            }

            // 🟢 Validasi Bisnis: Cegah email instansi kembar
            if (shelterRepository.existsByEmail(dto.email)) {
                return Result.failure(IllegalStateException("Email instansi shelter sudah terdaftar"))
            }

            // 🟢 Generasi Slug Otomatis & Cek Unikitas
            var generatedSlug = generateSlug(dto.name)
            if (shelterRepository.existsBySlug(generatedSlug)) {
                generatedSlug = "$generatedSlug-${UUID.randomUUID().toString().take(5)}"
            }

            val shelter = Shelter(
                user = currentUser,
                name = dto.name,
                slug = generatedSlug,
                email = dto.email,
                phone = dto.phone,
                address = dto.address,
                city = dto.city,
                country = dto.country,
                legalDocumentUrl = dto.legalDocumentUrl,
                isVerified = false,
                createdBy = currentUser.email,
                updatedBy = currentUser.email
            )

            Result.success(shelterRepository.save(shelter))
        } catch (e: Exception) {
            Result.failure(e)
        }
    }

    private fun generateSlug(input: String): String {
        return input.lowercase(Locale.getDefault())
            .replace(Regex("[^a-z0-9\\s-]"), "")
            .replace(Regex("\\s+"), "-")
            .trim()
    }
}
