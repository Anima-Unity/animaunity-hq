// Path: apps/backend-kotlin/src/main/kotlin/com/animaunity/animaunity/features/supplychain/service/SupplyChainService.kt
package com.animaunity.animaunity.features.supplychain.service

import com.animaunity.animaunity.features.shelter.repository.ShelterRepository
import com.animaunity.animaunity.features.supplychain.dto.*
import com.animaunity.animaunity.features.supplychain.model.AdoptionRequest
import com.animaunity.animaunity.features.supplychain.model.Pet
import com.animaunity.animaunity.features.supplychain.repository.AdoptionRequestRepository
import com.animaunity.animaunity.features.supplychain.repository.PetRepository
import com.animaunity.animaunity.model.User
import org.springframework.stereotype.Service
import org.springframework.transaction.annotation.Transactional
import java.time.format.DateTimeFormatter
import java.util.UUID
import java.time.OffsetDateTime
import java.time.ZoneOffset


@Service
class SupplyChainService(
    private val petRepository: PetRepository,
    private val shelterRepository: ShelterRepository,
    private val adoptionRequestRepository: AdoptionRequestRepository
) {

    @Transactional
    fun createPet(currentUser: User, dto: PetCreateDto): Result<PetResponseDto> {
        return try {
            val userId = currentUser.id ?: return Result.failure(IllegalArgumentException("User ID tidak valid"))

            // 🟢 Kebijakan P-02: Rolling-Window Quota Check (Maks 3 listing per 30 hari untuk User Reguler)
            if (currentUser.role.lowercase() == "user") {
                val thirtyDaysAgo = OffsetDateTime.now(ZoneOffset.UTC).minusDays(30)
                val currentListingsCount = petRepository.countByCreatedByAndCreatedAtGreaterThanEqual(currentUser.email, thirtyDaysAgo)
                
                if (currentListingsCount >= 3) {
                    return Result.failure(IllegalStateException("Batas kuota adopsi mandiri tercapai: Akun reguler maksimal membuat 3 listing dalam 30 hari."))
                }
            }

            // Pengecekan Profil Shelter (Hanya diwajibkan jika role-nya adalah shelter)
            val shelter = shelterRepository.findAll().find { it.user?.id == userId }
            if (currentUser.role.lowercase() == "shelter" && shelter == null) {
                return Result.failure(IllegalStateException("Akses ditolak: Anda harus mendaftarkan profil shelter terlebih dahulu sebelum menambahkan data hewan"))
            }

            val pet = Pet(
                shelter = shelter, // Bisa bernilai null jika adopsi mandiri U2U, sesuai perluasan skema
                name = dto.name,
                breed = dto.breed,
                ageMonths = dto.ageMonths,
                gender = dto.gender,
                size = dto.size,
                description = dto.description,
                status = "AVAILABLE",
                createdBy = currentUser.email,
                updatedBy = currentUser.email
            )

            val savedPet = petRepository.save(pet)
            Result.success(mapToPetResponseDto(savedPet))
        } catch (e: Exception) {
            Result.failure(e)
        }
    }


    @Transactional
    fun createAdoptionRequest(currentUser: User, petId: UUID, dto: AdoptionRequestDto): Result<AdoptionResponseDto> {
        return try {
            val userId = currentUser.id ?: return Result.failure(IllegalArgumentException("User ID tidak valid"))

            val pet = petRepository.findById(petId)
                .orElseThrow { NoSuchElementException("Target hewan peliharaan tidak ditemukan") }

            if (pet.status != "AVAILABLE") {
                return Result.failure(IllegalStateException("Hewan ini sudah tidak tersedia untuk diadopsi (Status: ${pet.status})"))
            }

            if (adoptionRequestRepository.existsByUserIdAndPetIdAndStatus(userId, petId, "PENDING")) {
                return Result.failure(IllegalStateException("Anda telah mengirimkan permohonan untuk hewan ini sebelumnya. Mohon tunggu proses peninjauan dari pihak shelter."))
            }

            val adoptionRequest = AdoptionRequest(
                pet = pet,
                user = currentUser,
                status = "PENDING",
                notes = dto.notes,
                createdBy = currentUser.email,
                updatedBy = currentUser.email
            )

            pet.status = "PENDING"
            petRepository.save(pet)

            val savedRequest = adoptionRequestRepository.save(adoptionRequest)
            Result.success(mapToAdoptionResponseDto(savedRequest))
        } catch (e: Exception) {
            Result.failure(e)
        }
    }

    private fun mapToPetResponseDto(pet: Pet): PetResponseDto {
        // 🟢 Null-Safe Mapping: Mendukung Adopsi Mandiri U2U jika entitas shelter kosong
        val shelterId = pet.shelter?.id
        val shelterName = pet.shelter?.name ?: "Adopsi Mandiri (U2U)"

        return PetResponseDto(
            id = pet.id ?: throw IllegalStateException("Pet ID gagal diturunkan"),
            shelterId = shelterId, // Mengizinkan nilai UUID? null di DTO jika U2U
            shelterName = shelterName,
            name = pet.name,
            breed = pet.breed,
            ageMonths = pet.ageMonths,
            gender = pet.gender,
            size = pet.size,
            description = pet.description,
            status = pet.status
        )
    }


    private fun mapToAdoptionResponseDto(req: AdoptionRequest): AdoptionResponseDto {
        val pet = req.pet ?: throw IllegalStateException("Integritas data rusak: Objek target hewan kosong")
        val adopter = req.user ?: throw IllegalStateException("Integritas data rusak: Objek profile pelamar kosong")

        return AdoptionResponseDto(
            id = req.id ?: throw IllegalStateException("Adoption Request ID gagal diturunkan"),
            petId = pet.id ?: throw IllegalStateException("Pet ID kosong"),
            petName = pet.name,
            adopterId = adopter.id ?: throw IllegalStateException("User ID pelamar kosong"),
            adopterName = adopter.name,
            status = req.status,
            notes = req.notes,
            createdAt = req.createdAt.format(DateTimeFormatter.ISO_OFFSET_DATE_TIME)
        )
    }
}
