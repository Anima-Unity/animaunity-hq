package com.animaunity.animaunity.features.donation.controller

import com.animaunity.animaunity.dto.ErrorResponse
import com.animaunity.animaunity.features.donation.dto.*
import com.animaunity.animaunity.features.donation.service.DonationService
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

@Tag(name = "💰 PawHelp (Donation & Webhook)", description = "API Endpoint untuk pembuatan kampanye donasi, inisiasi transaksi finansial, dan penampung callback Midtrans")
@RestController
@RequestMapping("/api/v1")
class DonationController(
    private val donationService: DonationService
) {

    @Operation(
        summary = "Menerbitkan kampanye donasi baru (Khusus Mitra Shelter)",
        description = "Membuka wadah penggalangan dana publik baru. Akun pengeksekusi wajib memiliki entitas shelter aktif yang terdaftar di sistem.",
        security = [SecurityRequirement(name = "bearerAuth")]
    )
    @ApiResponses(
        ApiResponse(responseCode = "201", description = "Kampanye donasi aktif berhasil diterbitkan", content = [Content(mediaType = "application/json", schema = Schema(implementation = DonationCampaignResponseDto::class))]),
        ApiResponse(responseCode = "422", description = "Gagal menerbitkan kampanye karena hak akses atau judul duplikat", content = [Content(mediaType = "application/json", schema = Schema(implementation = ErrorResponse::class))])
    )
    @PostMapping("/pawhelp/campaigns")
    fun createCampaign(
        @Valid @RequestBody dto: DonationCampaignCreateDto
    ): ResponseEntity<Any> {
        return try {
            val authentication = SecurityContextHolder.getContext().authentication
            val currentUser = authentication.principal as? User 
                ?: return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(ErrorResponse("Sesi Anda tidak valid"))

            val result = donationService.createCampaign(currentUser, dto)
            result.fold(
                onSuccess = { ResponseEntity.status(HttpStatus.CREATED).body(it) },
                onFailure = { ResponseEntity.status(HttpStatus.UNPROCESSABLE_ENTITY).body(ErrorResponse(it.message ?: "Failed to create campaign")) }
            )
        } catch (e: Exception) {
            ResponseEntity.status(HttpStatus.UNPROCESSABLE_ENTITY).body(ErrorResponse(e.message ?: "Failed to create campaign"))
        }
    }

    @Operation(
        summary = "Menginisiasi niat berdonasi (Menerbitkan Token Midtrans Snap)",
        description = "Mencatat lembar transaksi awal berstatus PENDING dan menghasilkan snap_token untuk memicu modul pop-up pembayaran di sisi frontend.",
        security = [SecurityRequirement(name = "bearerAuth")]
    )
    @ApiResponses(
        ApiResponse(responseCode = "201", description = "Token tagihan berhasil dibuat, siap disalurkan ke SDK Frontend", content = [Content(mediaType = "application/json", schema = Schema(implementation = DonationResponseDto::class))]),
        ApiResponse(responseCode = "422", description = "Target kampanye sudah tidak aktif atau nominal tidak valid", content = [Content(mediaType = "application/json", schema = Schema(implementation = ErrorResponse::class))])
    )
    @PostMapping("/pawhelp/campaigns/{campaignId}/donate")
    fun donate(
        @PathVariable campaignId: UUID,
        @Valid @RequestBody dto: DonationCreateDto
    ): ResponseEntity<Any> {
        return try {
            val authentication = SecurityContextHolder.getContext().authentication
            val currentUser = authentication.principal as? User // Nullable jika di konfigurasi security diperbolehkan anonim

            val result = donationService.initiateDonation(currentUser, campaignId, dto)
            result.fold(
                onSuccess = { ResponseEntity.status(HttpStatus.CREATED).body(it) },
                onFailure = { ResponseEntity.status(HttpStatus.UNPROCESSABLE_ENTITY).body(ErrorResponse(it.message ?: "Failed to initiate donation")) }
            )
        } catch (e: Exception) {
            ResponseEntity.status(HttpStatus.UNPROCESSABLE_ENTITY).body(ErrorResponse(e.message ?: "Failed to initiate donation"))
        }
    }

    @Operation(
        summary = "Webhook Callback Asynchronous Otomatis dari Server Midtrans",
        description = "Endpoint publik tanpa proteksi token JWT. Dipanggil otomatis oleh server Midtrans via HTTP POST untuk memperbarui status transaksi secara real-time."
    )
    @ApiResponses(
        ApiResponse(responseCode = "200", description = "Notifikasi callback berhasil diproses, state database sinkron"),
        ApiResponse(responseCode = "400", description = "Payload atau token transaksi tidak dikenali sistem")
    )
    @PostMapping("/callback/midtrans")
    fun handleMidtransCallback(
        @RequestBody jsonPayload: Map<String, Any>
    ): ResponseEntity<Any> {
        return try {
            // Ekstraksi parameter esensial dari payload standar Midtrans
            val snapToken = jsonPayload["token"] as? String ?: jsonPayload["transaction_id"] as String
            val midtransStatus = jsonPayload["transaction_status"] as String
            val paymentType = jsonPayload["payment_type"] as? String ?: "unknown"

            val result = donationService.processMidtransNotification(snapToken, midtransStatus, paymentType)
            result.fold(
                onSuccess = { ResponseEntity.ok(mapOf("status" to "OK", "message" to "Callback handled successfully")) },
                onFailure = { ResponseEntity.status(HttpStatus.BAD_REQUEST).body(ErrorResponse(it.message ?: "Callback processing failed")) }
            )
        } catch (e: Exception) {
            ResponseEntity.status(HttpStatus.BAD_REQUEST).body(ErrorResponse(e.message ?: "Callback processing failed"))
        }
    }
}
