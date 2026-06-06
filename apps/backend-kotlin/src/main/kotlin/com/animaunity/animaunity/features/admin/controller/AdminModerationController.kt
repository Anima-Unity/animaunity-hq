package com.animaunity.animaunity.features.admin.controller

import com.animaunity.animaunity.dto.ErrorResponse
import com.animaunity.animaunity.features.admin.dto.*
import com.animaunity.animaunity.features.admin.service.AdminModerationService
import com.animaunity.animaunity.model.User
import com.animaunity.animaunity.repository.UserRepository // <-- Tambahan Import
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

@Tag(name = "🛡️ Control Plane & Moderation", description = "API Endpoint khusus Administrator untuk memoderasi kelayakan berkas kemitraan shelter dan dokumen transaksi adopsi")
@RestController
@RequestMapping("/api/v1/admin")
class AdminModerationController(
    private val adminModerationService: AdminModerationService,
    private val userRepository: UserRepository // <-- Tambahan Inject Repository
) {

    // Helper function untuk mengambil user admin dari JWT Context
    private fun getAuthenticatedAdmin(): User? {
        val authentication = SecurityContextHolder.getContext().authentication
        val principal = authentication.principal as? String ?: return null
        
        return try {
            val adminId = UUID.fromString(principal)
            userRepository.findById(adminId).orElse(null)
        } catch (e: Exception) {
            null
        }
    }

    @Operation(
        summary = "Memproses verifikasi berkas hukum kemitraan shelter",
        description = "Mengubah status verifikasi pendaftaran shelter. Hanya dapat dieksekusi oleh pengguna dengan otoritas ROLE_ADMIN.",
        security = [SecurityRequirement(name = "bearerAuth")]
    )
    @ApiResponses(
        ApiResponse(responseCode = "200", description = "Status verifikasi shelter berhasil diperbarui secara permanen"),
        ApiResponse(responseCode = "422", description = "ID shelter tidak ditemukan atau terjadi kesalahan database", content = [Content(mediaType = "application/json", schema = Schema(implementation = ErrorResponse::class))])
    )
    @PutMapping("/shelters/{shelterId}/verify")
    fun verifyShelter(
        @PathVariable shelterId: UUID,
        @Valid @RequestBody dto: ShelterVerificationDto
    ): ResponseEntity<Any> {
        return try {
            val adminUser = getAuthenticatedAdmin()
                ?: return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(ErrorResponse("Sesi Anda tidak valid atau admin tidak ditemukan"))

            val result = adminModerationService.verifyShelter(shelterId, dto, adminUser)
            result.fold(
                onSuccess = { isVerified ->
                    ResponseEntity.ok(mapOf(
                        "success" to true,
                        "message" to "Status moderasi shelter berhasil diperbarui menjadi: ${if (isVerified) "TERVERIFIKASI" else "DITOLAK"}"
                    ))
                },
                onFailure = { ResponseEntity.status(HttpStatus.UNPROCESSABLE_ENTITY).body(ErrorResponse(it.message ?: "Failed to verify shelter")) }
            )
        } catch (e: Exception) {
            ResponseEntity.status(HttpStatus.UNPROCESSABLE_ENTITY).body(ErrorResponse(e.message ?: "Failed to verify shelter"))
        }
    }

    @Operation(
        summary = "Peninjauan dokumen lamaran adopsi hewan (Cascade Approval)",
        description = "Mengambil keputusan akhir terhadap nasib berkas adopsi. Jika status APPROVED dikirim, status dokumen berubah dan status objek hewan otomatis ikut terkunci menjadi ADOPTED.",
        security = [SecurityRequirement(name = "bearerAuth")]
    )
    @ApiResponses(
        ApiResponse(responseCode = "200", description = "Keputusan dokumen adopsi berhasil dieksekusi, status hewan sinkron"),
        ApiResponse(responseCode = "422", description = "Berkas sudah pernah diproses sebelumnya atau validasi aturan bisnis dilanggar", content = [Content(mediaType = "application/json", schema = Schema(implementation = ErrorResponse::class))])
    )
    @PutMapping("/adoption-requests/{requestId}/review")
    fun reviewAdoption(
        @PathVariable requestId: UUID,
        @Valid @RequestBody dto: AdoptionApprovalDto
    ): ResponseEntity<Any> {
        return try {
            val adminUser = getAuthenticatedAdmin()
                ?: return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(ErrorResponse("Sesi Anda tidak valid atau admin tidak ditemukan"))

            val result = adminModerationService.reviewAdoptionRequest(requestId, dto, adminUser)
            result.fold(
                onSuccess = { finalStatus ->
                    ResponseEntity.ok(mapOf(
                        "success" to true,
                        "message" to "Berkas aplikasi adopsi berhasil ditutup dengan status akhir: $finalStatus"
                    ))
                },
                onFailure = { ResponseEntity.status(HttpStatus.UNPROCESSABLE_ENTITY).body(ErrorResponse(it.message ?: "Failed to review adoption request")) }
            )
        } catch (e: Exception) {
            ResponseEntity.status(HttpStatus.UNPROCESSABLE_ENTITY).body(ErrorResponse(e.message ?: "Failed to review adoption request"))
        }
    }
}
