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
import java.security.MessageDigest
import java.util.UUID

@Tag(name = "💰 PawHelp (Donation & Webhook)")
@RestController
@RequestMapping("/api/v1")
class DonationController(
    private val donationService: DonationService
) {

    private val midtransServerKey = "SB-Mid-server-AnimaUnity2026MockKey"

    @PostMapping("/pawhelp/campaigns")
    fun createCampaign(@Valid @RequestBody dto: DonationCampaignCreateDto): ResponseEntity<Any> {
        return try {
            val authentication = SecurityContextHolder.getContext().authentication
            val currentUser = authentication.principal as? User 
                ?: return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(ErrorResponse("Sesi tidak valid"))

            val result = donationService.createCampaign(currentUser, dto)
            result.fold(
                onSuccess = { ResponseEntity.status(HttpStatus.CREATED).body(it) },
                onFailure = { ResponseEntity.status(HttpStatus.UNPROCESSABLE_ENTITY).body(ErrorResponse(it.message ?: "Failed")) }
            )
        } catch (e: Exception) {
            ResponseEntity.status(HttpStatus.UNPROCESSABLE_ENTITY).body(ErrorResponse(e.message ?: "Failed"))
        }
    }

    @PostMapping("/pawhelp/campaigns/{campaignId}/donate")
    fun donate(@PathVariable campaignId: UUID, @Valid @RequestBody dto: DonationCreateDto): ResponseEntity<Any> {
        return try {
            val authentication = SecurityContextHolder.getContext().authentication
            val currentUser = authentication.principal as? User

            val result = donationService.initiateDonation(currentUser, campaignId, dto)
            result.fold(
                onSuccess = { ResponseEntity.status(HttpStatus.CREATED).body(it) },
                onFailure = { ResponseEntity.status(HttpStatus.UNPROCESSABLE_ENTITY).body(ErrorResponse(it.message ?: "Failed")) }
            )
        } catch (e: Exception) {
            ResponseEntity.status(HttpStatus.UNPROCESSABLE_ENTITY).body(ErrorResponse(e.message ?: "Failed"))
        }
    }

    @PostMapping("/callback/midtrans")
    @Operation(summary = "Webhook Callback Asynchronous Resmi dari Server Midtrans dengan Validasi SHA512")
    fun handleMidtransCallback(
        @RequestBody payload: Map<String, Any>
    ): ResponseEntity<Any> {
        return try {
            val orderId = payload["order_id"] as? String ?: return ResponseEntity.badRequest().body(ErrorResponse("Missing order_id"))
            val statusCode = payload["status_code"] as? String ?: payload["transaction_status_code"] as? String ?: ""
            val grossAmount = payload["gross_amount"] as? String ?: ""
            val incomingSignature = payload["signature_key"] as? String ?: ""

            // Validasi Keamanan Kriptografi SHA-512 Signature Key
            val rawString = orderId + statusCode + grossAmount + midtransServerKey
            val computedSignature = hashSHA512(rawString)

            if (!computedSignature.equals(incomingSignature, ignoreCase = true)) {
                // Perbaikan: Menggunakan HttpStatus.FORBIDDEN yang valid secara sintaksis Spring
                return ResponseEntity.status(HttpStatus.FORBIDDEN)
                    .body(ErrorResponse("Keamanan data dilanggar: Tanda tangan enkripsi tidak valid!"))
            }

            val snapToken = payload["token"] as? String ?: orderId
            val midtransStatus = payload["transaction_status"] as String
            val paymentType = payload["payment_type"] as? String ?: "unknown"

            val result = donationService.processMidtransNotification(snapToken, midtransStatus, paymentType)
            result.fold(
                onSuccess = { ResponseEntity.ok(mapOf("status" to "OK", "message" to "Webhook secure and verified")) },
                onFailure = { ResponseEntity.status(HttpStatus.BAD_REQUEST).body(ErrorResponse(it.message ?: "Failed")) }
            )
        } catch (e: Exception) {
            ResponseEntity.status(HttpStatus.BAD_REQUEST).body(ErrorResponse(e.message ?: "Failed"))
        }
    }

    private fun hashSHA512(input: String): String {
        val md = MessageDigest.getInstance("SHA-512")
        val digest = md.digest(input.toByteArray())
        return digest.joinToString("") { "%02x".format(it) }
    }
}
