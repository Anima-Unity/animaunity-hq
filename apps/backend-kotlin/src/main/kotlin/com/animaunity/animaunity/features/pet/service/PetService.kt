package com.animaunity.animaunity.features.pet.service

import com.animaunity.animaunity.features.pet.dto.*
import com.animaunity.animaunity.features.pet.model.Pet
import com.animaunity.animaunity.features.pet.model.PetMedicalRecord
import com.animaunity.animaunity.features.pet.model.PetPhoto
import com.animaunity.animaunity.features.pet.repository.PetMedicalRecordRepository
import com.animaunity.animaunity.features.pet.repository.PetPhotoRepository
import com.animaunity.animaunity.features.pet.repository.PetRepository
import com.animaunity.animaunity.features.pet.specification.PetSpecification
import com.animaunity.animaunity.model.User
import com.animaunity.animaunity.service.StorageService
import org.springframework.data.domain.Page
import org.springframework.data.domain.Pageable
import org.springframework.stereotype.Service
import org.springframework.transaction.annotation.Transactional
import org.springframework.web.multipart.MultipartFile
import java.util.UUID

@Service
@Transactional
class PetService(
    private val petRepository: PetRepository,
    private val petPhotoRepository: PetPhotoRepository,
    private val medicalRecordRepository: PetMedicalRecordRepository,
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
        return petRepository.findAll(spec, pageable).map { it.toDto() }
    }

    @Transactional(readOnly = true)
    fun getMyPetsPaged(
        currentUser: User,
        status: String?,
        search: String?,
        pageable: Pageable
    ): Page<PetResponseDto> {
        val spec = PetSpecification.filterMyPets(currentUser.id!!, currentUser.email, status, search)
        return petRepository.findAll(spec, pageable).map { it.toDto() }
    }

    @Transactional(readOnly = true)
    fun getPetById(id: UUID): Result<PetResponseDto> {
        val pet = petRepository.findById(id).orElse(null)
            ?: return Result.failure(IllegalArgumentException("Pet not found"))
        return Result.success(pet.toDto())
    }

    fun createPet(currentUser: User, dto: PetCreateDto): Result<PetResponseDto> {
        val pet = Pet(
            user = currentUser,
            name = dto.name.trim(),
            species = dto.species?.trim(),
            breed = dto.breed?.trim(),
            color = dto.color?.trim(),
            dateOfBirth = dto.dateOfBirth,
            ageMonths = dto.ageMonths,
            gender = dto.gender?.uppercase(),
            size = dto.size?.uppercase(),
            distinctiveFeatures = dto.distinctiveFeatures?.trim(),
            microchipId = dto.microchipId?.trim(),
            description = dto.description?.trim(),
            status = "AVAILABLE"
        )
        val saved = petRepository.save(pet)
        return Result.success(saved.toDto())
    }

    fun updatePet(currentUser: User, id: UUID, dto: PetUpdateDto): Result<PetResponseDto> {
        val pet = petRepository.findById(id).orElse(null)
            ?: return Result.failure(IllegalArgumentException("Pet not found"))

        val isOwner = pet.user?.id == currentUser.id || pet.createdBy == currentUser.email
        val isAdmin = currentUser.role == "ADMIN" || currentUser.role == "SUPERADMIN"

        if (!isOwner && !isAdmin) {
            return Result.failure(IllegalAccessException("Tidak memiliki izin mengubah data hewan ini"))
        }

        dto.name?.let { pet.name = it.trim() }
        dto.species?.let { pet.species = it.trim() }
        dto.breed?.let { pet.breed = it.trim() }
        dto.color?.let { pet.color = it.trim() }
        dto.dateOfBirth?.let { pet.dateOfBirth = it }
        dto.ageMonths?.let { pet.ageMonths = it }
        dto.gender?.let { pet.gender = it.uppercase() }
        dto.size?.let { pet.size = it.uppercase() }
        dto.distinctiveFeatures?.let { pet.distinctiveFeatures = it.trim() }
        dto.status?.let { pet.status = it.uppercase() }
        dto.description?.let { pet.description = it.trim() }

        val updated = petRepository.save(pet)
        return Result.success(updated.toDto())
    }

    fun uploadPetPhotos(currentUser: User, petId: UUID, files: List<MultipartFile>): Result<PetResponseDto> {
        val pet = petRepository.findById(petId).orElse(null)
            ?: return Result.failure(IllegalArgumentException("Pet not found"))

        val isOwner = pet.user?.id == currentUser.id || pet.createdBy == currentUser.email
        val isAdmin = currentUser.role == "ADMIN" || currentUser.role == "SUPERADMIN"
        if (!isOwner && !isAdmin) {
            return Result.failure(IllegalAccessException("Tidak memiliki izin mengubah foto"))
        }

        val currentPhotoCount = petPhotoRepository.countByPetId(pet.id!!)
        if (currentPhotoCount + files.size > 4) {
            return Result.failure(IllegalArgumentException("Maksimal 4 foto per profil hewan"))
        }

        for ((index, file) in files.withIndex()) {
            val uploadResult = storageService.uploadPublicFile(file, "pets", pet.id.toString())
            val photoUrl = uploadResult.getOrElse {
                return Result.failure(it)
            }

            val photo = PetPhoto(
                pet = pet,
                photoUrl = photoUrl,
                isPrimary = currentPhotoCount == 0L && index == 0,
                sortOrder = (currentPhotoCount + index).toInt()
            )
            petPhotoRepository.save(photo)
        }

        val refreshed = petRepository.findById(petId).get()
        return Result.success(refreshed.toDto())
    }

    fun deletePetPhoto(currentUser: User, petId: UUID, photoId: UUID): Result<PetResponseDto> {
        val pet = petRepository.findById(petId).orElse(null)
            ?: return Result.failure(IllegalArgumentException("Pet not found"))

        val isOwner = pet.user?.id == currentUser.id || pet.createdBy == currentUser.email
        val isAdmin = currentUser.role == "ADMIN" || currentUser.role == "SUPERADMIN"
        if (!isOwner && !isAdmin) {
            return Result.failure(IllegalAccessException("Tidak memiliki izin"))
        }

        petPhotoRepository.deleteByPetIdAndId(petId, photoId)
        val refreshed = petRepository.findById(petId).get()
        return Result.success(refreshed.toDto())
    }

    fun deletePet(currentUser: User, id: UUID): Result<Unit> {
        val pet = petRepository.findById(id).orElse(null)
            ?: return Result.failure(IllegalArgumentException("Pet not found"))

        val isOwner = pet.user?.id == currentUser.id || pet.createdBy == currentUser.email
        val isAdmin = currentUser.role == "ADMIN" || currentUser.role == "SUPERADMIN"
        if (!isOwner && !isAdmin) {
            return Result.failure(IllegalAccessException("Tidak memiliki izin"))
        }

        petRepository.delete(pet)
        return Result.success(Unit)
    }

    // ==========================================
    // MEDICAL RECORDS MODULE
    // ==========================================

    @Transactional(readOnly = true)
    fun getMedicalSummary(petId: UUID): Result<List<PublicMedicalRecordDto>> {
        val pet = petRepository.findById(petId).orElse(null)
            ?: return Result.failure(IllegalArgumentException("Hewan tidak ditemukan"))

        val records = medicalRecordRepository.findAllByPetIdOrderByRecordDateDescCreatedAtDesc(pet.id!!)
        val publicRecords = records
            .filter { it.type.uppercase() == "VACCINE" }
            .map { record ->
                PublicMedicalRecordDto(
                    id = record.id!!,
                    type = record.type,
                    title = record.title,
                    recordDate = record.recordDate,
                    nextDueDate = record.nextDueDate
                )
            }
        return Result.success(publicRecords)
    }

    @Transactional(readOnly = true)
    fun getMedicalRecords(currentUser: User, petId: UUID): Result<List<MedicalRecordResponseDto>> {
        val pet = petRepository.findById(petId).orElse(null)
            ?: return Result.failure(IllegalArgumentException("Hewan tidak ditemukan"))

        val isOwner = pet.user?.id == currentUser.id || pet.createdBy == currentUser.email
        val isAdmin = currentUser.role == "ADMIN" || currentUser.role == "SUPERADMIN"

        if (!isOwner && !isAdmin) {
            return Result.failure(IllegalAccessException("Akses ditolak: Anda tidak memiliki izin melihat rekam medis hewan ini"))
        }

        val records = medicalRecordRepository.findAllByPetIdOrderByRecordDateDescCreatedAtDesc(pet.id!!)
        return Result.success(records.map { it.toDto() })
    }

    fun createMedicalRecord(
        currentUser: User,
        petId: UUID,
        dto: CreateMedicalRecordDto
    ): Result<MedicalRecordResponseDto> {
        val pet = petRepository.findById(petId).orElse(null)
            ?: return Result.failure(IllegalArgumentException("Hewan tidak ditemukan"))

        val isOwner = pet.user?.id == currentUser.id || pet.createdBy == currentUser.email
        val isAdmin = currentUser.role == "ADMIN" || currentUser.role == "SUPERADMIN"

        if (!isOwner && !isAdmin) {
            return Result.failure(IllegalAccessException("Anda tidak memiliki izin menambah rekam medis hewan ini"))
        }

        val record = PetMedicalRecord(
            pet = pet,
            user = currentUser,
            type = dto.type.uppercase(),
            title = dto.title.trim(),
            clinicName = dto.clinicName?.trim(),
            vetName = dto.vetName?.trim(),
            recordDate = dto.recordDate,
            nextDueDate = dto.nextDueDate,
            weightKg = dto.weightKg,
            notes = dto.notes?.trim()
        )

        val saved = medicalRecordRepository.save(record)
        return Result.success(saved.toDto())
    }

    fun deleteMedicalRecord(currentUser: User, petId: UUID, recordId: UUID): Result<Unit> {
        val record = medicalRecordRepository.findByIdAndPetId(recordId, petId)
            ?: return Result.failure(IllegalArgumentException("Rekam medis tidak ditemukan"))

        val isAuthor = record.user.id == currentUser.id
        val isAdmin = currentUser.role == "ADMIN" || currentUser.role == "SUPERADMIN"

        if (!isAuthor && !isAdmin) {
            return Result.failure(IllegalAccessException("Anda tidak memiliki izin menghapus rekam medis ini"))
        }

        medicalRecordRepository.delete(record)
        return Result.success(Unit)
    }

    private fun Pet.toDto(): PetResponseDto {
        val photoList = this.photos.map {
            PetPhotoDto(
                id = it.id!!,
                photoUrl = it.photoUrl,
                isPrimary = it.isPrimary,
                sortOrder = it.sortOrder
            )
        }
        val photoUrls = photoList.map { it.photoUrl }
        val primaryPhoto = photoList.firstOrNull { it.isPrimary }?.photoUrl ?: photoUrls.firstOrNull() ?: this.photoPath

        return PetResponseDto(
            id = this.id!!,
            shelterId = this.shelter?.id,
            shelterName = this.shelter?.name ?: "Personal",
            userId = this.user?.id,
            name = this.name,
            species = this.species,
            breed = this.breed,
            color = this.color,
            dateOfBirth = this.dateOfBirth,
            ageMonths = this.ageMonths,
            gender = this.gender,
            size = this.size,
            distinctiveFeatures = this.distinctiveFeatures,
            microchipId = this.microchipId,
            photoPath = primaryPhoto,
            photoUrls = photoUrls,
            photos = photoList,
            description = this.description,
            status = this.status,
            createdAt = this.createdAt
        )
    }

        private fun PetMedicalRecord.toDto() = MedicalRecordResponseDto(
        id = this.id ?: UUID.randomUUID(),
        petId = this.pet.id ?: UUID.randomUUID(),
        appointmentId = this.appointment?.id,
        doctorProfileId = this.doctorProfile?.id,
        clinicId = this.clinic?.id,
        type = this.type,
        title = this.title,
        diagnosis = this.diagnosis,
        prescription = this.prescription,
        clinicName = this.clinicName ?: this.clinic?.name,
        vetName = this.vetName ?: this.doctorProfile?.fullName,
        recordDate = this.recordDate,
        nextDueDate = this.nextDueDate,
        weightKg = this.weightKg,
        notes = this.notes,
        attachmentPath = this.attachmentPath,
        createdAt = this.createdAt
    )

    
    
}
