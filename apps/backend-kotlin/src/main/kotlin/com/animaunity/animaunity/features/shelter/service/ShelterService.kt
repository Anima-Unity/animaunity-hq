package com.animaunity.animaunity.features.shelter.service

import com.animaunity.animaunity.features.shelter.dto.ShelterRegisterDto
import com.animaunity.animaunity.features.shelter.dto.ShelterResponseDto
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
    fun registerShelter(currentUser: User, dto: ShelterRegisterDto): Result<ShelterResponseDto> {
        return try {
            val userId = currentUser.id ?: return Result.failure(IllegalArgumentException("User ID tidak valid"))

            if (shelterRepository.existsByUserId(userId)) {
                return Result.failure(IllegalStateException("Akun Anda sudah terikat dengan sebuah shelter terdaftar"))
            }

            if (shelterRepository.existsByEmail(dto.email)) {
                return Result.failure(IllegalStateException("Email instansi shelter sudah digunakan"))
            }

            val generatedSlug = generateSlug(dto.name)
            if (shelterRepository.existsBySlug(generatedSlug)) {
                return Result.failure(IllegalStateException("Nama shelter sudah digunakan, silakan pilih nama lain"))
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

            val savedShelter = shelterRepository.save(shelter)
            Result.success(mapToResponseDto(savedShelter))
        } catch (e: Exception) {
            Result.failure(e)
        }
    }

    private fun generateSlug(name: String): String {
        return name.lowercase(Locale.getDefault())
            .replace(Regex("[^a-z0-9\\s-]"), "")
            .replace(Regex("\\s+"), "-")
            .trim('-')
    }

    private fun mapToResponseDto(shelter: Shelter): ShelterResponseDto {
        return ShelterResponseDto(
            id = shelter.id ?: throw IllegalStateException("Shelter ID gagal digenerasikan"),
            userId = shelter.user?.id ?: throw IllegalStateException("User tidak ditemukan"),
            name = shelter.name,
            slug = shelter.slug,
            email = shelter.email,
            phone = shelter.phone,
            address = shelter.address,
            city = shelter.city,
            country = shelter.country,
            legalDocumentUrl = shelter.legalDocumentUrl,
            isVerified = shelter.isVerified
        )
    }
}
