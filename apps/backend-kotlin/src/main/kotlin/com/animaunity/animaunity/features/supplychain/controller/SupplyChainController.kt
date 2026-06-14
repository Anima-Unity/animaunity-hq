// Path: apps/backend-kotlin/src/main/kotlin/com/animaunity/animaunity/features/supplychain/controller/SupplyChainController.kt
package com.animaunity.animaunity.features.supplychain.controller

import com.animaunity.animaunity.dto.ErrorResponse
import com.animaunity.animaunity.features.supplychain.dto.*
import com.animaunity.animaunity.features.supplychain.repository.PetRepository
import com.animaunity.animaunity.features.supplychain.service.SupplyChainService
import com.animaunity.animaunity.repository.UserRepository
import io.swagger.v3.oas.annotations.Operation
import io.swagger.v3.oas.annotations.media.ArraySchema
import io.swagger.v3.oas.annotations.media.Content
import io.swagger.v3.oas.annotations.media.Schema
import io.swagger.v3.oas.annotations.responses.ApiResponse
import io.swagger.v3.oas.annotations.responses.ApiResponses
import io.swagger.v3.oas.annotations.security.SecurityRequirement
import io.swagger.v3.oas.annotations.tags.Tag
import jakarta.validation.Valid
import org.springframework.http.HttpStatus
import org.springframework.http.ResponseEntity
import org.springframework.security.core.context.SecurityContextHolder
import org.springframework.web.bind.annotation.*
import java.util.UUID

@Tag(name = "🐾 Supply Chain (Pet & Adoption)", description = "API Endpoint untuk manajemen sirkulasi hewan peliharaan dan pemrosesan dokumen pengajuan adopsi")
@RestController
@RequestMapping("/api/v1")
class SupplyChainController(
    private val supplyChainService: SupplyChainService,
    private val petRepository: PetRepository,
    private val userRepository: UserRepository // 🟢 Injeksikan UserRepository untuk resolusi String -> Entity User
) {

    @GetMapping("/pets")
    fun getAllPublicPets(): ResponseEntity<Any> {
        return try {
            // 🟢 Perbaikan: Gunakan query JOIN FETCH untuk mengunci data anti LazyLoadingException
            val pets = petRepository.findByStatusWithShelter("AVAILABLE").map { pet ->
                PetResponseDto(
                    id = pet.id ?: UUID.randomUUID(),
                    shelterId = pet.shelter?.id ?: UUID.randomUUID(),
                    shelterName = pet.shelter?.name ?: "Unknown Shelter",
                    name = pet.name,
                    breed = pet.breed,
                    ageMonths = pet.ageMonths,
                    gender = pet.gender,
                    size = pet.size,
                    description = pet.description,
                    status = pet.status
                )
            }
            ResponseEntity.ok(pets)
        } catch (e: Exception) {
            ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(ErrorResponse(e.message ?: "Failed to fetch catalog"))
        }
    }

    @PostMapping("/shelter/pets")
    @Operation(summary = "Mendaftarkan hewan asuhan baru (Khusus Pengelola Shelter)", security = [SecurityRequirement(name = "bearerAuth")])
    fun createPet(
        @Valid @RequestBody dto: PetCreateDto
    ): ResponseEntity<Any> {
        return try {
            val authentication = SecurityContextHolder.getContext().authentication
            
            // 🟢 Perbaikan: Ambil principal bertipe String ID
            val userIdStr = authentication.principal as? String
                ?: return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(ErrorResponse("Sesi Anda tidak valid"))

            val currentUser = userRepository.findById(UUID.fromString(userIdStr)).orElse(null)
                ?: return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(ErrorResponse("User tidak ditemukan"))

            val result = supplyChainService.createPet(currentUser, dto)
            result.fold(
                onSuccess = { ResponseEntity.status(HttpStatus.CREATED).body(it) },
                onFailure = { ResponseEntity.status(HttpStatus.UNPROCESSABLE_ENTITY).body(ErrorResponse(it.message ?: "Failed")) }
            )
        } catch (e: Exception) {
            ResponseEntity.status(HttpStatus.UNPROCESSABLE_ENTITY).body(ErrorResponse(e.message ?: "Failed"))
        }
    }

    @PostMapping("/pets/{id}/adopt")
    @Operation(summary = "Mengajukan formulir lamaran adopsi hewan resmi", security = [SecurityRequirement(name = "bearerAuth")])
    fun applyForAdoption(
        @PathVariable id: UUID,
        @Valid @RequestBody dto: AdoptionRequestDto
    ): ResponseEntity<Any> {
        return try {
            val authentication = SecurityContextHolder.getContext().authentication
            
            // 🟢 Perbaikan: Ambil principal bertipe String ID
            val userIdStr = authentication.principal as? String
                ?: return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(ErrorResponse("Sesi Anda tidak valid"))

            val currentUser = userRepository.findById(UUID.fromString(userIdStr)).orElse(null)
                ?: return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(ErrorResponse("User tidak ditemukan"))

            val result = supplyChainService.createAdoptionRequest(currentUser, id, dto)
            result.fold(
                onSuccess = { ResponseEntity.status(HttpStatus.CREATED).body(it) },
                onFailure = { ResponseEntity.status(HttpStatus.UNPROCESSABLE_ENTITY).body(ErrorResponse(it.message ?: "Failed")) }
            )
        } catch (e: Exception) {
            ResponseEntity.status(HttpStatus.UNPROCESSABLE_ENTITY).body(ErrorResponse(e.message ?: "Failed"))
        }
    }

    // =========================================================================
    // 🟢 EXTENSION: KEBIJAKAN P-03 DIGITAL ADOPTION AGREEMENT ENDPOINTS
    // =========================================================================

    @PostMapping("/adoption-requests/{requestId}/approve")
    @Operation(summary = "Menyetujui permohonan adopsi dan menginisialisasi draf dokumen hukum (Khusus Pemilik/Shelter)", security = [SecurityRequirement(name = "bearerAuth")])
    fun approveAdoptionRequest(
        @PathVariable requestId: UUID
    ): ResponseEntity<Any> {
        return try {
            val authentication = SecurityContextHolder.getContext().authentication
            val userIdStr = authentication.principal as? String
                ?: return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(ErrorResponse("Sesi Anda tidak valid"))

            val currentUser = userRepository.findById(UUID.fromString(userIdStr)).orElse(null)
                ?: return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(ErrorResponse("User tidak ditemukan"))

            val result = supplyChainService.approveAdoptionAndInitializeAgreement(currentUser, requestId)
            result.fold(
                onSuccess = { ResponseEntity.ok(mapOf("message" to it)) },
                onFailure = { ResponseEntity.status(HttpStatus.UNPROCESSABLE_ENTITY).body(ErrorResponse(it.message ?: "Failed to approve request")) }
            )
        } catch (e: Exception) {
            ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(ErrorResponse(e.message ?: "Internal Server Error"))
        }
    }

    @PostMapping("/adoption-agreements/{agreementId}/sign")
    @Operation(summary = "Menandatangani dokumen kesepakatan adopsi menggunakan segel digital kriptografi (Khusus Adopter)", security = [SecurityRequirement(name = "bearerAuth")])
    fun signAdoptionAgreement(
        @PathVariable agreementId: UUID
    ): ResponseEntity<Any> {
        return try {
            val authentication = SecurityContextHolder.getContext().authentication
            val userIdStr = authentication.principal as? String
                ?: return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(ErrorResponse("Sesi Anda tidak valid"))

            val currentUser = userRepository.findById(UUID.fromString(userIdStr)).orElse(null)
                ?: return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(ErrorResponse("User tidak ditemukan"))

            val result = supplyChainService.signAdoptionAgreement(currentUser, agreementId)
            result.fold(
                onSuccess = { ResponseEntity.ok(mapOf("message" to it)) },
                onFailure = { ResponseEntity.status(HttpStatus.UNPROCESSABLE_ENTITY).body(ErrorResponse(it.message ?: "Failed to sign agreement")) }
            )
        } catch (e: Exception) {
            ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(ErrorResponse(e.message ?: "Internal Server Error"))
        }
    }
}
