package com.animaunity.animaunity.features.pet.controller

import com.animaunity.animaunity.dto.ErrorResponse
import com.animaunity.animaunity.features.pet.dto.CreateMedicalRecordDto
import com.animaunity.animaunity.features.pet.dto.PetCreateDto
import com.animaunity.animaunity.features.pet.dto.PetUpdateDto
import com.animaunity.animaunity.features.pet.service.PetService
import com.animaunity.animaunity.model.User
import com.animaunity.animaunity.repository.UserRepository
import io.swagger.v3.oas.annotations.Operation
import io.swagger.v3.oas.annotations.security.SecurityRequirement
import io.swagger.v3.oas.annotations.tags.Tag
import jakarta.validation.Valid
import org.springframework.data.domain.Pageable
import org.springframework.data.domain.Sort
import org.springframework.data.web.PageableDefault
import org.springframework.http.HttpStatus
import org.springframework.http.MediaType
import org.springframework.http.ResponseEntity
import org.springframework.security.core.context.SecurityContextHolder
import org.springframework.web.bind.annotation.*
import org.springframework.web.multipart.MultipartFile
import java.util.UUID

@Tag(name = "🐾 Pet Management", description = "API Endpoint untuk katalog, pencarian, dan pengelolaan profil hewan")
@RestController
@RequestMapping("/api/v1/pets")
class PetController(
    private val petService: PetService,
    private val userRepository: UserRepository
) {

    @GetMapping
    @Operation(summary = "Katalog publik dengan filter dinamis dan pagination")
    fun getPets(
        @RequestParam(required = false, defaultValue = "AVAILABLE") status: String?,
        @RequestParam(required = false) species: String?,
        @RequestParam(required = false) breed: String?,
        @RequestParam(required = false) gender: String?,
        @RequestParam(required = false) size: String?,
        @RequestParam(required = false) shelterId: UUID?,
        @RequestParam(required = false) search: String?,
        @PageableDefault(size = 20, sort = ["createdAt"], direction = Sort.Direction.DESC) pageable: Pageable
    ): ResponseEntity<Any> {
        return try {
            val pagedResult = petService.getPetsPaged(status, species, breed, gender, size, shelterId, search, pageable)
            ResponseEntity.ok(pagedResult)
        } catch (e: Exception) {
            ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(ErrorResponse(e.message ?: "Failed to fetch catalog"))
        }
    }

    @GetMapping("/my-pets")
    @Operation(summary = "Daftar hewan milik pengguna yang sedang terautentikasi", security = [SecurityRequirement(name = "bearerAuth")])
    fun getMyPets(
        @RequestParam(required = false) status: String?,
        @RequestParam(required = false) search: String?,
        @PageableDefault(size = 20, sort = ["createdAt"], direction = Sort.Direction.DESC) pageable: Pageable
    ): ResponseEntity<Any> {
        val currentUser = resolveCurrentUser()
            ?: return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(ErrorResponse("Sesi Anda tidak valid"))

        return try {
            val pagedResult = petService.getMyPetsPaged(currentUser, status, search, pageable)
            ResponseEntity.ok(pagedResult)
        } catch (e: Exception) {
            ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(ErrorResponse(e.message ?: "Failed to fetch my pets"))
        }
    }

    @GetMapping("/{id}")
    @Operation(summary = "Detail profil lengkap hewan berdasarkan ID")
    fun getPetById(@PathVariable id: UUID): ResponseEntity<Any> {
        val result = petService.getPetById(id)
        return result.fold(
            onSuccess = { ResponseEntity.ok(it) },
            onFailure = { ResponseEntity.status(HttpStatus.NOT_FOUND).body(ErrorResponse(it.message ?: "Not found")) }
        )
    }

    @PostMapping
    @Operation(summary = "Mendaftarkan listing profil hewan baru", security = [SecurityRequirement(name = "bearerAuth")])
    fun createPet(@Valid @RequestBody dto: PetCreateDto): ResponseEntity<Any> {
        val currentUser = resolveCurrentUser()
            ?: return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(ErrorResponse("Sesi Anda tidak valid"))

        val result = petService.createPet(currentUser, dto)
        return result.fold(
            onSuccess = { ResponseEntity.status(HttpStatus.CREATED).body(it) },
            onFailure = { ResponseEntity.status(HttpStatus.UNPROCESSABLE_ENTITY).body(ErrorResponse(it.message ?: "Failed")) }
        )
    }

    @PutMapping("/{id}")
    @Operation(summary = "Memperbarui profil hewan (Khusus Pemilik/Admin)", security = [SecurityRequirement(name = "bearerAuth")])
    fun updatePet(
        @PathVariable id: UUID,
        @Valid @RequestBody dto: PetUpdateDto
    ): ResponseEntity<Any> {
        val currentUser = resolveCurrentUser()
            ?: return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(ErrorResponse("Sesi Anda tidak valid"))

        val result = petService.updatePet(currentUser, id, dto)
        return result.fold(
            onSuccess = { ResponseEntity.ok(it) },
            onFailure = { ResponseEntity.status(HttpStatus.UNPROCESSABLE_ENTITY).body(ErrorResponse(it.message ?: "Failed")) }
        )
    }

    @PostMapping("/{id}/photos", consumes = [MediaType.MULTIPART_FORM_DATA_VALUE])
    @Operation(summary = "Upload foto profil hewan (Maksimal 4 foto)", security = [SecurityRequirement(name = "bearerAuth")])
    fun uploadPetPhotos(
        @PathVariable id: UUID,
        @RequestParam(value = "files", required = false) files: List<MultipartFile>?,
        @RequestParam(value = "file", required = false) singleFile: MultipartFile?
    ): ResponseEntity<Any> {
        val currentUser = resolveCurrentUser()
            ?: return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(ErrorResponse("Sesi Anda tidak valid"))

        val uploadList = mutableListOf<MultipartFile>()
        files?.let { uploadList.addAll(it) }
        singleFile?.let { uploadList.add(it) }

        if (uploadList.isEmpty()) {
            return ResponseEntity.badRequest().body(ErrorResponse("Wajib menyertakan minimal 1 file foto ('file' atau 'files')"))
        }

        val result = petService.uploadPetPhotos(currentUser, id, uploadList)
        return result.fold(
            onSuccess = { ResponseEntity.ok(it) },
            onFailure = { ResponseEntity.status(HttpStatus.UNPROCESSABLE_ENTITY).body(ErrorResponse(it.message ?: "Failed to upload photos")) }
        )
    }

    @DeleteMapping("/{id}/photos/{photoId}")
    @Operation(summary = "Menghapus salah satu foto profil hewan", security = [SecurityRequirement(name = "bearerAuth")])
    fun deletePetPhoto(
        @PathVariable id: UUID,
        @PathVariable photoId: UUID
    ): ResponseEntity<Any> {
        val currentUser = resolveCurrentUser()
            ?: return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(ErrorResponse("Sesi Anda tidak valid"))

        val result = petService.deletePetPhoto(currentUser, id, photoId)
        return result.fold(
            onSuccess = { ResponseEntity.ok(it) },
            onFailure = { ResponseEntity.status(HttpStatus.UNPROCESSABLE_ENTITY).body(ErrorResponse(it.message ?: "Failed to delete photo")) }
        )
    }

    @DeleteMapping("/{id}")
    @Operation(summary = "Menghapus profil hewan / soft-delete (Khusus Pemilik/Admin)", security = [SecurityRequirement(name = "bearerAuth")])
    fun deletePet(@PathVariable id: UUID): ResponseEntity<Any> {
        val currentUser = resolveCurrentUser()
            ?: return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(ErrorResponse("Sesi Anda tidak valid"))

        val result = petService.deletePet(currentUser, id)
        return result.fold(
            onSuccess = { ResponseEntity.ok(mapOf("message" to "Profil hewan berhasil dihapus")) },
            onFailure = { ResponseEntity.status(HttpStatus.UNPROCESSABLE_ENTITY).body(ErrorResponse(it.message ?: "Failed to delete")) }
        )
    }

    // ==========================================
    // MEDICAL RECORDS ENDPOINTS
    // ==========================================

    @GetMapping("/{id}/medical-summary")
    @Operation(
        summary = "Mengambil ringkasan kesehatan publik hewan (Basic Health Verification)",
        description = "Endpoint publik yang hanya menampilkan informasi vaksinasi tanpa data sensitif."
    )
    fun getMedicalSummary(@PathVariable id: UUID): ResponseEntity<Any> {
        return try {
            val result = petService.getMedicalSummary(id)
            ResponseEntity.ok(result.getOrThrow())
        } catch (e: Exception) {
            ResponseEntity.status(HttpStatus.NOT_FOUND).body(ErrorResponse(e.message ?: "Hewan tidak ditemukan"))
        }
    }

    @GetMapping("/{id}/medical-records")
    @Operation(
        summary = "Mengambil seluruh riwayat rekam medis hewan (Khusus Pemilik/Admin)",
        security = [SecurityRequirement(name = "bearerAuth")]
    )
    fun getMedicalRecords(@PathVariable id: UUID): ResponseEntity<Any> {
        val currentUser = resolveCurrentUser()
            ?: return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(ErrorResponse("Sesi Anda tidak valid atau token kadaluwarsa"))

        val result = petService.getMedicalRecords(currentUser, id)
        return result.fold(
            onSuccess = { ResponseEntity.ok(it) },
            onFailure = { ex ->
                when (ex) {
                    is IllegalAccessException -> ResponseEntity.status(HttpStatus.FORBIDDEN).body(ErrorResponse(ex.message ?: "Akses ditolak"))
                    else -> ResponseEntity.status(HttpStatus.NOT_FOUND).body(ErrorResponse(ex.message ?: "Hewan tidak ditemukan"))
                }
            }
        )
    }


    @PostMapping("/{id}/medical-records")
    @Operation(summary = "Menambahkan entri rekam medis / vaksin baru", security = [SecurityRequirement(name = "bearerAuth")])
    fun createMedicalRecord(
        @PathVariable id: UUID,
        @Valid @RequestBody dto: CreateMedicalRecordDto
    ): ResponseEntity<Any> {
        val currentUser = resolveCurrentUser()
            ?: return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(ErrorResponse("Sesi Anda tidak valid"))

        val result = petService.createMedicalRecord(currentUser, id, dto)
        return result.fold(
            onSuccess = { ResponseEntity.status(HttpStatus.CREATED).body(it) },
            onFailure = { ResponseEntity.status(HttpStatus.UNPROCESSABLE_ENTITY).body(ErrorResponse(it.message ?: "Gagal mencatat rekam medis")) }
        )
    }

    @DeleteMapping("/{id}/medical-records/{recordId}")
    @Operation(summary = "Menghapus salah satu log rekam medis", security = [SecurityRequirement(name = "bearerAuth")])
    fun deleteMedicalRecord(
        @PathVariable id: UUID,
        @PathVariable recordId: UUID
    ): ResponseEntity<Any> {
        val currentUser = resolveCurrentUser()
            ?: return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(ErrorResponse("Sesi Anda tidak valid"))

        val result = petService.deleteMedicalRecord(currentUser, id, recordId)
        return result.fold(
            onSuccess = { ResponseEntity.ok(mapOf("message" to "Rekam medis berhasil dihapus")) },
            onFailure = { ResponseEntity.status(HttpStatus.UNPROCESSABLE_ENTITY).body(ErrorResponse(it.message ?: "Gagal menghapus rekam medis")) }
        )
    }

    private fun resolveCurrentUser(): User? {
        val authentication = SecurityContextHolder.getContext().authentication ?: return null
        val userIdStr = authentication.principal as? String ?: return null
        return try {
            userRepository.findById(UUID.fromString(userIdStr)).orElse(null)
        } catch (_: Exception) {
            null
        }
    }
}
