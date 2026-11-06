package com.animaunity.animaunity.features.supplychain.controller

import com.animaunity.animaunity.dto.ErrorResponse
import com.animaunity.animaunity.features.supplychain.dto.AdoptionRequestDto
import com.animaunity.animaunity.features.supplychain.service.SupplyChainService
import com.animaunity.animaunity.repository.UserRepository
import io.swagger.v3.oas.annotations.Operation
import io.swagger.v3.oas.annotations.security.SecurityRequirement
import io.swagger.v3.oas.annotations.tags.Tag
import jakarta.validation.Valid
import org.springframework.http.HttpStatus
import org.springframework.http.ResponseEntity
import org.springframework.security.core.context.SecurityContextHolder
import org.springframework.web.bind.annotation.*
import java.util.UUID

@Tag(name = "🐾 Adoption Workflow", description = "API Endpoint untuk pemrosesan formulir pengajuan adopsi dan penandatanganan perjanjian digital")
@RestController
@RequestMapping("/api/v1")
class SupplyChainController(
    private val supplyChainService: SupplyChainService,
    private val userRepository: UserRepository
) {

    @PostMapping("/pets/{id}/adopt")
    @Operation(summary = "Mengajukan formulir lamaran adopsi hewan resmi", security = [SecurityRequirement(name = "bearerAuth")])
    fun applyForAdoption(
        @PathVariable id: UUID,
        @Valid @RequestBody dto: AdoptionRequestDto
    ): ResponseEntity<Any> {
        return try {
            val authentication = SecurityContextHolder.getContext().authentication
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
