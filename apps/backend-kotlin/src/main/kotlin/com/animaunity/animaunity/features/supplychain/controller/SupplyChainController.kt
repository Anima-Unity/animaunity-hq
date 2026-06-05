package com.animaunity.animaunity.features.supplychain.controller

import com.animaunity.animaunity.dto.ErrorResponse
import com.animaunity.animaunity.features.supplychain.dto.*
import com.animaunity.animaunity.features.supplychain.repository.PetRepository
import com.animaunity.animaunity.features.supplychain.service.SupplyChainService
import com.animaunity.animaunity.model.User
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
    private val petRepository: PetRepository
) {

    @Operation(
        summary = "Mengambil seluruh katalog hewan peliharaan aktif (Publik / Anonim)",
        description = "Mendapatkan daftar hewan peliharaan yang siap diadopsi untuk dikonsumsi oleh halaman utama katalog aplikasi mobile."
    )
    @ApiResponses(
        ApiResponse(
            responseCode = "200",
            description = "Daftar katalog hewan berhasil diambil",
            content = [Content(mediaType = "application/json", array = ArraySchema(schema = Schema(implementation = PetResponseDto::class)))]
        )
    )
    @GetMapping("/pets")
    fun getAllPublicPets(): ResponseEntity<Any> {
        return try {
            // Mengambil hanya hewan yang berstatus AVAILABLE untuk konsumsi publik
            val pets = petRepository.findByStatus("AVAILABLE").map { pet ->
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

    @Operation(
        summary = "Mendaftarkan hewan asuhan baru (Khusus Pengelola Shelter)",
        description = "Memasukkan data profil hewan baru ke rute inventori internal shelter. Membutuhkan akun mitra shelter yang valid.",
        security = [SecurityRequirement(name = "bearerAuth")]
    )
    @PostMapping("/shelter/pets") // Sesuai Spesifikasi: /api/v1/shelter/pets
    fun createPet(
        @Valid @RequestBody dto: PetCreateDto
    ): ResponseEntity<Any> {
        return try {
            val authentication = SecurityContextHolder.getContext().authentication
            val currentUser = authentication.principal as? User 
                ?: return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(ErrorResponse("Sesi Anda tidak valid"))

            val result = supplyChainService.createPet(currentUser, dto)
            result.fold(
                onSuccess = { ResponseEntity.status(HttpStatus.CREATED).body(it) },
                onFailure = { ResponseEntity.status(HttpStatus.UNPROCESSABLE_ENTITY).body(ErrorResponse(it.message ?: "Failed")) }
            )
        } catch (e: Exception) {
            ResponseEntity.status(HttpStatus.UNPROCESSABLE_ENTITY).body(ErrorResponse(e.message ?: "Failed"))
        }
    }

    @Operation(
        summary = "Mengajukan formulir lamaran adopsi hewan resmi",
        description = "Mengirimkan dokumen permohonan adopsi untuk target hewan tertentu berdasarkan parameter ID rute.",
        security = [SecurityRequirement(name = "bearerAuth")]
    )
    @PostMapping("/pets/{id}/adopt") // Sesuai Spesifikasi Path: {id} menggantikan {petId}
    fun applyForAdoption(
        @PathVariable id: UUID, // Sinkron dengan rute baru
        @Valid @RequestBody dto: AdoptionRequestDto
    ): ResponseEntity<Any> {
        return try {
            val authentication = SecurityContextHolder.getContext().authentication
            val currentUser = authentication.principal as? User 
                ?: return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(ErrorResponse("Sesi Anda tidak valid"))

            val result = supplyChainService.createAdoptionRequest(currentUser, id, dto)
            result.fold(
                onSuccess = { ResponseEntity.status(HttpStatus.CREATED).body(it) },
                onFailure = { ResponseEntity.status(HttpStatus.UNPROCESSABLE_ENTITY).body(ErrorResponse(it.message ?: "Failed")) }
            )
        } catch (e: Exception) {
            ResponseEntity.status(HttpStatus.UNPROCESSABLE_ENTITY).body(ErrorResponse(e.message ?: "Failed"))
        }
    }
}
