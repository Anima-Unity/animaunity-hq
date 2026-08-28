// File: apps/backend-kotlin/src/main/kotlin/com/animaunity/animaunity/features/pet/service/PetService.kt
package com.animaunity.animaunity.features.pet.service

import com.animaunity.animaunity.features.pet.dto.PetCreateDto
import com.animaunity.animaunity.features.pet.dto.PetPhotoDto
import com.animaunity.animaunity.features.pet.dto.PetResponseDto
import com.animaunity.animaunity.features.pet.dto.PetUpdateDto
import com.animaunity.animaunity.features.pet.model.Pet
import com.animaunity.animaunity.features.pet.model.PetPhoto
import com.animaunity.animaunity.features.pet.repository.PetPhotoRepository
import com.animaunity.animaunity.features.pet.repository.PetRepository
import com.animaunity.animaunity.features.pet.specification.PetSpecification
import com.animaunity.animaunity.features.shelter.repository.ShelterRepository
import com.animaunity.animaunity.model.User
import com.animaunity.animaunity.service.StorageService
import org.springframework.data.domain.Page
import org.springframework.data.domain.Pageable
import org.springframework.stereotype.Service
import org.springframework.transaction.annotation.Transactional
import org.springframework.web.multipart.MultipartFile
import java.time.OffsetDateTime
import java.time.ZoneOffset
import java.util.UUID

@Service
class PetService(
    private val petRepository: PetRepository,
    private val petPhotoRepository: PetPhotoRepository,
    private val shelterRepository: ShelterRepository,
    private val storageService: StorageService
) {

    @Transactional(readOnly = true)
    fun getPetsPaged(
        status: String?,
        species: String?,
        breed: String?,
        gender: String?,
        size: String?,
        shelterId: UUID?,
        search: String?,
        pageable: Pageable
    ): Page<PetResponseDto> {
        val spec = PetSpecification.filterPets(status, species, breed, gender, size, shelterId, search)
        return petRepository.findAll(spec, pageable).map { mapToPetResponseDto(it) }
    }

    @Transactional(readOnly = true)
    fun getMyPetsPaged(
        currentUser: User,
        status: String?,
        search: String?,
        pageable: Pageable
    ): Page<PetResponseDto> {
        val userId = currentUser.id ?: throw IllegalArgumentException("User ID tidak valid")
        val spec = PetSpecification.filterMyPets(userId, currentUser.email, status, search)
        return petRepository.findAll(spec, pageable).map { mapToPetResponseDto(it) }
    }

    @Transactional(readOnly = true)
    fun getPetById(id: UUID): Result<PetResponseDto> {
        val pet = petRepository.findByIdWithDetails(id)
            ?: return Result.failure(NoSuchElementException("Hewan peliharaan tidak ditemukan"))
        return Result.success(mapToPetResponseDto(pet))
    }

    @Transactional
    fun createPet(currentUser: User, dto: PetCreateDto): Result<PetResponseDto> {
        return try {
            val userId = currentUser.id ?: return Result.failure(IllegalArgumentException("User ID tidak valid"))

            if (currentUser.role.lowercase() == "user") {
                val thirtyDaysAgo = OffsetDateTime.now(ZoneOffset.UTC).minusDays(30)
                val currentListingsCount = petRepository.countByCreatedByAndCreatedAtGreaterThanEqual(
                    currentUser.email ?: "",
                    thirtyDaysAgo
                )

                if (currentListingsCount >= 3) {
                    return Result.failure(IllegalStateException("Batas kuota adopsi mandiri tercapai: Akun reguler maksimal membuat 3 listing dalam 30 hari."))
                }
            }

            val shelter = shelterRepository.findAll().find { it.user?.id == userId }
            if (currentUser.role.lowercase() == "shelter" && shelter == null) {
                return Result.failure(IllegalStateException("Akses ditolak: Daftarkan profil shelter terlebih dahulu"))
            }

            val pet = Pet(
                shelter = shelter,
                user = if (shelter == null) currentUser else null,
                name = dto.name,
                species = dto.species,
                breed = dto.breed,
                color = dto.color,
                dateOfBirth = dto.dateOfBirth,
                ageMonths = dto.ageMonths,
                gender = dto.gender,
                size = dto.size,
                distinctiveFeatures = dto.distinctiveFeatures,
                microchipId = dto.microchipId,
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
    fun updatePet(currentUser: User, petId: UUID, dto: PetUpdateDto): Result<PetResponseDto> {
        return try {
            val pet = petRepository.findById(petId)
                .orElseThrow { NoSuchElementException("Hewan peliharaan tidak ditemukan") }

            validateOwnership(currentUser, pet)

            dto.name?.let { pet.name = it }
            dto.species?.let { pet.species = it }
            dto.breed?.let { pet.breed = it }
            dto.color?.let { pet.color = it }
            dto.dateOfBirth?.let { pet.dateOfBirth = it }
            dto.ageMonths?.let { pet.ageMonths = it }
            dto.gender?.let { pet.gender = it }
            dto.size?.let { pet.size = it }
            dto.distinctiveFeatures?.let { pet.distinctiveFeatures = it }
            dto.description?.let { pet.description = it }
            dto.status?.let { pet.status = it.uppercase() }

            pet.updatedBy = currentUser.email
            val updatedPet = petRepository.save(pet)
            Result.success(mapToPetResponseDto(updatedPet))
        } catch (e: Exception) {
            Result.failure(e)
        }
    }

    @Transactional
    fun uploadPetPhotos(currentUser: User, petId: UUID, files: List<MultipartFile>): Result<PetResponseDto> {
        return try {
            val pet = petRepository.findById(petId)
                .orElseThrow { NoSuchElementException("Hewan peliharaan tidak ditemukan") }

            validateOwnership(currentUser, pet)

            val validFiles = files.filter { !it.isEmpty }
            if (validFiles.isEmpty()) {
                return Result.failure(IllegalArgumentException("File foto tidak boleh kosong"))
            }

            val currentPhotoCount = petPhotoRepository.countByPetId(petId)
            if (currentPhotoCount + validFiles.size > 4) {
                return Result.failure(IllegalStateException("Maksimal foto untuk satu profil hewan adalah 4 foto. Saat ini sudah ada $currentPhotoCount foto."))
            }

            var currentOrder = currentPhotoCount.toInt()
            for (file in validFiles) {
                val uploadResult = storageService.uploadPublicFile(file, "pets", petId.toString())
                val uploadedUrl = uploadResult.getOrThrow()

                val isFirstOverall = currentPhotoCount == 0L && currentOrder == 0
                val petPhoto = PetPhoto(
                    pet = pet,
                    photoUrl = uploadedUrl,
                    isPrimary = isFirstOverall,
                    sortOrder = currentOrder++
                )
                petPhotoRepository.save(petPhoto)

                if (pet.photoPath == null || isFirstOverall) {
                    pet.photoPath = uploadedUrl
                }
            }

            pet.updatedBy = currentUser.email
            val savedPet = petRepository.save(pet)
            Result.success(mapToPetResponseDto(savedPet))
        } catch (e: Exception) {
            Result.failure(e)
        }
    }

    @Transactional
    fun deletePetPhoto(currentUser: User, petId: UUID, photoId: UUID): Result<PetResponseDto> {
        return try {
            val pet = petRepository.findById(petId)
                .orElseThrow { NoSuchElementException("Hewan peliharaan tidak ditemukan") }

            validateOwnership(currentUser, pet)

            val photo = petPhotoRepository.findById(photoId)
                .orElseThrow { NoSuchElementException("Foto tidak ditemukan") }

            if (photo.pet?.id != petId) {
                return Result.failure(IllegalArgumentException("Foto tidak sesuai dengan hewan yang dimaksud"))
            }

            petPhotoRepository.delete(photo)

            val remainingPhotos = petPhotoRepository.findByPetIdOrderBySortOrderAsc(petId)
            if (remainingPhotos.isNotEmpty()) {
                if (!remainingPhotos.any { it.isPrimary }) {
                    remainingPhotos[0].isPrimary = true
                    petPhotoRepository.save(remainingPhotos[0])
                }
                pet.photoPath = remainingPhotos.firstOrNull { it.isPrimary }?.photoUrl ?: remainingPhotos[0].photoUrl
            } else {
                pet.photoPath = null
            }

            pet.updatedBy = currentUser.email
            val savedPet = petRepository.save(pet)
            Result.success(mapToPetResponseDto(savedPet))
        } catch (e: Exception) {
            Result.failure(e)
        }
    }

    @Transactional
    fun deletePet(currentUser: User, petId: UUID): Result<Unit> {
        return try {
            val pet = petRepository.findById(petId)
                .orElseThrow { NoSuchElementException("Hewan peliharaan tidak ditemukan") }

            validateOwnership(currentUser, pet)

            pet.deletedAt = OffsetDateTime.now(ZoneOffset.UTC)
            pet.updatedBy = currentUser.email
            petRepository.delete(pet)
            Result.success(Unit)
        } catch (e: Exception) {
            Result.failure(e)
        }
    }

    private fun validateOwnership(currentUser: User, pet: Pet) {
        val isAdmin = currentUser.role.lowercase() == "admin"
        val isShelterOwner = pet.shelter?.user?.id == currentUser.id
        val isDirectOwner = pet.user?.id == currentUser.id || pet.createdBy == currentUser.email

        if (!isAdmin && !isShelterOwner && !isDirectOwner) {
            throw IllegalStateException("Akses ditolak: Anda bukan pemilik atau pengelola profil hewan ini")
        }
    }

    fun mapToPetResponseDto(pet: Pet): PetResponseDto {
        val photoEntities = petPhotoRepository.findByPetIdOrderBySortOrderAsc(pet.id ?: UUID.randomUUID())
        val photoDtos = photoEntities.map {
            PetPhotoDto(
                id = it.id ?: UUID.randomUUID(),
                photoUrl = it.photoUrl,
                isPrimary = it.isPrimary,
                sortOrder = it.sortOrder
            )
        }
        val photoUrls = if (photoEntities.isNotEmpty()) {
            photoEntities.map { it.photoUrl }
        } else if (!pet.photoPath.isNullOrBlank()) {
            listOf(pet.photoPath!!)
        } else {
            emptyList()
        }

        return PetResponseDto(
            id = pet.id ?: throw IllegalStateException("Pet ID tidak valid"),
            shelterId = pet.shelter?.id,
            shelterName = pet.shelter?.name ?: "Adopsi Mandiri (U2U)",
            userId = pet.user?.id,
            name = pet.name,
            species = pet.species,
            breed = pet.breed,
            color = pet.color,
            dateOfBirth = pet.dateOfBirth,
            ageMonths = pet.ageMonths,
            gender = pet.gender,
            size = pet.size,
            distinctiveFeatures = pet.distinctiveFeatures,
            microchipId = pet.microchipId,
            photoPath = pet.photoPath ?: photoUrls.firstOrNull(),
            photoUrls = photoUrls,
            photos = photoDtos,
            description = pet.description,
            status = pet.status,
            createdAt = pet.createdAt
        )
    }
}
