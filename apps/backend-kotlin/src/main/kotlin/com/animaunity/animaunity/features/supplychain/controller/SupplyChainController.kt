package com.animaunity.animaunity.features.supplychain.controller

import com.animaunity.animaunity.dto.ErrorResponse
import com.animaunity.animaunity.features.supplychain.dto.*
import com.animaunity.animaunity.features.supplychain.service.SupplyChainService
import com.animaunity.animaunity.model.User
import io.swagger.v3.oas.annotations.Operation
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
    private val supplyChainService: SupplyChainService
) {

    @Operation(
        summary = "Mendaftarkan hewan asuhan baru (Khusus Pengelola Shelter)",
        description = "Memasukkan data profil hewan baru ke dalam sistem. Endpoint ini membutuhkan akun pengeksekusi yang telah terikat dengan profil kemitraan shelter yang valid.",
        security = [SecurityRequirement(name = "bearerAuth")]
    )
    @ApiResponses(
        ApiResponse(
            responseCode = "201",
            description = "Profil hewan peliharaan berhasil diterbitkan",
            content = [Content(mediaType = "application/json", schema = Schema(implementation = PetResponseDto::class))]
        ),
        ApiResponse(
            responseCode = "422",
            description = "Akses ditolak karena belum memiliki shelter atau validasi data gagal",
            content = [Content(mediaType = "application/json", schema = Schema(implementation = ErrorResponse::class))]
        )
    )
    @PostMapping("/pets")
    fun createPet(
        @Valid @RequestBody dto: PetCreateDto
    ): ResponseEntity<Any> {
        return try {
            val authentication = SecurityContextHolder.getContext().authentication
            val currentUser = authentication.principal as? User 
                ?: return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body(ErrorResponse("Sesi Anda tidak valid atau telah berakhir"))

            val result = supplyChainService.createPet(currentUser, dto)
            
            result.fold(
                onSuccess = { ResponseEntity.status(HttpStatus.CREATED).body(it) },
                onFailure = { ResponseEntity.status(HttpStatus.UNPROCESSABLE_ENTITY).body(ErrorResponse(it.message ?: "Failed to create pet")) }
            )
        } catch (e: Exception) {
            ResponseEntity.status(HttpStatus.UNPROCESSABLE_ENTITY).body(ErrorResponse(e.message ?: "Failed to create pet"))
        }
    }

    @Operation(
        summary = "Mengajukan formulir lamaran adopsi hewan",
        description = "Mengirimkan dokumen permohonan adopsi untuk target hewan tertentu. Mengubah status ketersediaan hewan menjadi 'PENDING' untuk mengunci slot agar tidak diambil adopter lain.",
        security = [SecurityRequirement(name = "bearerAuth")]
    )
    @ApiResponses(
        ApiResponse(
            responseCode = "201",
            description = "Permohonan adopsi berhasil dikirim dan slot hewan berhasil dikunci",
            content = [Content(mediaType = "application/json", schema = Schema(implementation = AdoptionResponseDto::class))]
        ),
        ApiResponse(
            responseCode = "422",
            description = "Hewan sudah tidak tersedia, atau pengaju terdeteksi mengirimkan lamaran ganda",
            content = [Content(mediaType = "application/json", schema = Schema(implementation = ErrorResponse::class))]
        )
    )
    @PostMapping("/pets/{petId}/adopt")
    fun applyForAdoption(
        @PathVariable petId: UUID,
        @Valid @RequestBody dto: AdoptionRequestDto
    ): ResponseEntity<Any> {
        return try {
            val authentication = SecurityContextHolder.getContext().authentication
            val currentUser = authentication.principal as? User 
                ?: return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body(ErrorResponse("Sesi Anda tidak valid atau telah berakhir"))

            val result = supplyChainService.createAdoptionRequest(currentUser, petId, dto)
            
            result.fold(
                onSuccess = { ResponseEntity.status(HttpStatus.CREATED).body(it) },
                onFailure = { ResponseEntity.status(HttpStatus.UNPROCESSABLE_ENTITY).body(ErrorResponse(it.message ?: "Adoption request failed")) }
            )
        } catch (e: Exception) {
            ResponseEntity.status(HttpStatus.UNPROCESSABLE_ENTITY).body(ErrorResponse(e.message ?: "Adoption request failed"))
        }
    }
}
