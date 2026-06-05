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

@Service
class SupplyChainService(
    private val petRepository: PetRepository,
    private val shelterRepository: ShelterRepository,
    private val adoptionRequestRepository: AdoptionRequestRepository
) {

    /**
     * Mendaftarkan hewan peliharaan baru di bawah naungan shelter milik user terautentikasi.
     */
    @Transactional
    fun createPet(currentUser: User, dto: PetCreateDto): Result<PetResponseDto> {
        return try {
            val userId = currentUser.id ?: return Result.failure(IllegalArgumentException("User ID tidak valid"))
            
            // Mengambil data shelter pendiri berdasarkan user login
            val shelter = shelterRepository.findAll().find { it.user?.id == userId }
                ?: return Result.failure(IllegalStateException("Akses ditolak: Anda harus mendaftarkan profil shelter terlebih dahulu sebelum menambahkan data hewan"))

            val pet = Pet(
                shelter = shelter,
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

    /**
     * Mengajukan formulir lamaran adopsi hewan oleh calon adopter.
     */
    @Transactional
    fun createAdoptionRequest(currentUser: User, petId: UUID, dto: AdoptionRequestDto): Result<AdoptionResponseDto> {
        return try {
            val userId = currentUser.id ?: return Result.failure(IllegalArgumentException("User ID tidak valid"))

            // 1. Validasi Keberadaan & State Hewan
            val pet = petRepository.findById(petId)
                .orElseThrow { NoSuchElementException("Target hewan peliharaan tidak ditemukan") }

            if (pet.status != "AVAILABLE") {
                return Result.failure(IllegalStateException("Hewan ini sudah tidak tersedia untuk diadopsi (Status: ${pet.status})"))
            }

            // 2. Defensive Check: Mencegah Duplikasi Request yang Masih Menggantung (Pending)
            if (adoptionRequestRepository.existsByUserIdAndPetIdAndStatus(userId, petId, "PENDING")) {
                return Result.failure(IllegalStateException("Anda telah mengirimkan permohonan untuk hewan ini sebelumnya. Mohon tunggu proses peninjauan dari pihak shelter."))
            }

            // 3. Simpan Transaksi Dokumen Adopsi
            val adoptionRequest = AdoptionRequest(
                pet = pet,
                user = currentUser,
                status = "PENDING",
                notes = dto.notes,
                createdBy = currentUser.email,
                updatedBy = currentUser.email
            )

            // 4. Update State Hewan Menjadi PENDING demi mengunci slot transaksi
            pet.status = "PENDING"
            petRepository.save(pet)

            val savedRequest = adoptionRequestRepository.save(adoptionRequest)
            Result.success(mapToAdoptionResponseDto(savedRequest))
        } catch (e: Exception) {
            Result.failure(e)
        }
    }

    private fun mapToPetResponseDto(pet: Pet): PetResponseDto {
        val shelter = pet.shelter ?: throw IllegalStateException("Integritas data rusak: Data shelter pelindung kosong")
        return PetResponseDto(
            id = pet.id ?: throw IllegalStateException("Pet ID gagal diturunkan"),
            shelterId = shelter.id ?: throw IllegalStateException("Shelter ID kosong"),
            shelterName = shelter.name,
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
