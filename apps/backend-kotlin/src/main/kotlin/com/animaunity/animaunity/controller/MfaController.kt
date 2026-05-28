package com.animaunity.animaunity.controller

import com.animaunity.animaunity.dto.*
import com.animaunity.animaunity.service.MfaService
import io.swagger.v3.oas.annotations.Operation
import io.swagger.v3.oas.annotations.tags.Tag
import io.swagger.v3.oas.annotations.responses.ApiResponse
import io.swagger.v3.oas.annotations.responses.ApiResponses
import io.swagger.v3.oas.annotations.security.SecurityRequirement
import io.swagger.v3.oas.annotations.media.Content
import io.swagger.v3.oas.annotations.media.Schema
import org.springframework.http.HttpStatus
import org.springframework.http.ResponseEntity
import org.springframework.security.core.Authentication
import org.springframework.web.bind.annotation.*
import java.time.format.DateTimeFormatter
import java.util.UUID
import jakarta.validation.Valid

@Tag(name = "3. 🛡️ Account Security & Recovery", description = "Modul pengelolaan pengamanan akun lapis dua memanfaatkan algoritma TOTP Token")
@RestController
@RequestMapping("/api/v1/auth/mfa")
class MfaController(
    private val mfaService: MfaService
) {

    companion object {
        private const val MFA_ISSUER = "AnimaUnity"
    }

    @SecurityRequirement(name = "bearerAuth")
    @Operation(summary = "Inisialisasi Setup MFA", description = "Menerbitkan baris kunci rahasia beserta string URL QR Code terformat untuk dipindai ke Google Authenticator.")
    @ApiResponses(
        value = [
            ApiResponse(responseCode = "200", description = "Inisialisasi secret key berhasil", content = [Content(mediaType = "application/json", schema = Schema(implementation = MfaSetupResponse::class))]),
            ApiResponse(responseCode = "401", description = "Sesi kredensial JWT tidak sah", content = [Content(mediaType = "application/json", schema = Schema(implementation = ErrorDetail::class))]),
            ApiResponse(responseCode = "500", description = "Internal Server Error", content = [Content(mediaType = "application/json", schema = Schema(implementation = ErrorDetail::class))])
        ]
    )
    @PostMapping("/setup")
    fun setupMfa(authentication: Authentication): ResponseEntity<Any> {
        return try {
            val userId = authentication.principal.toString()
            val uuid = UUID.fromString(userId)
            val result = mfaService.generateMfaSecret(uuid)

            result.fold(
                onSuccess = { mfaToken ->
                    val qrCodeUrl = "otpauth://totp/$MFA_ISSUER:${userId}?secret=${mfaToken.secret}&issuer=$MFA_ISSUER"
                    val response = MfaSetupResponse(
                        data = MfaSetupData(
                            secret = mfaToken.secret,
                            qrCodeUrl = qrCodeUrl,
                            enabled = false
                        ),
                        meta = MetaResponse(
                            timestamp = mfaService.getCurrentTimestamp(),
                            version = "1.0"
                        )
                    )
                    ResponseEntity.ok(response)
                },
                onFailure = { e ->
                    ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                        .body(errorMap("https://animaunity.id/errors/mfa-setup-failed", "MFA Setup Failed", 500, e.message ?: "Unknown error", "/api/v1/auth/mfa/setup"))
                }
            )
        } catch (e: Exception) {
            ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body(errorMap("https://animaunity.id/errors/mfa-setup-failed", "MFA Setup Failed", 500, e.message ?: "Unknown error", "/api/v1/auth/mfa/setup"))
        }
    }

    @SecurityRequirement(name = "bearerAuth")
    @Operation(summary = "Verifikasi & Aktifkan status 2FA", description = "Memvalidasi kebenaran kode TOTP isian pengguna untuk meresmikan pengaktifan proteksi MFA.")
    @ApiResponses(
        value = [
            ApiResponse(responseCode = "200", description = "Fitur MFA resmi aktif melindungi akun", content = [Content(mediaType = "application/json", schema = Schema(implementation = MfaVerifyResponse::class))]),
            ApiResponse(responseCode = "401", description = "Kode TOTP salah atau tidak sinkron", content = [Content(mediaType = "application/json", schema = Schema(implementation = ErrorDetail::class))]),
            ApiResponse(responseCode = "500", description = "Internal Server Error", content = [Content(mediaType = "application/json", schema = Schema(implementation = ErrorDetail::class))])
        ]
    )
    @PostMapping("/verify")
    fun verifyMfa(authentication: Authentication, @RequestBody request: VerifyMfaRequest): ResponseEntity<Any> {
        return try {
            val userId = authentication.principal.toString()
            val uuid = UUID.fromString(userId)
            val result = mfaService.verifyAndEnableMfa(uuid, request.code)

            result.fold(
                onSuccess = { mfaToken ->
                    val response = MfaVerifyResponse(
                        data = MfaVerifyData(
                            enabled = mfaToken.enabled,
                            verifiedAt = mfaToken.verifiedAt?.format(DateTimeFormatter.ISO_DATE_TIME)
                        ),
                        meta = MetaResponse(
                            timestamp = mfaService.getCurrentTimestamp(),
                            version = "1.0"
                        )
                    )
                    ResponseEntity.ok(response)
                },
                onFailure = { e ->
                    ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                        .body(errorMap("https://animaunity.id/errors/invalid-mfa-code", "Invalid MFA Code", 401, e.message ?: "Invalid code", "/api/v1/auth/mfa/verify"))
                }
            )
        } catch (e: Exception) {
            ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body(errorMap("https://animaunity.id/errors/mfa-verify-failed", "MFA Verify Failed", 500, e.message ?: "Unknown error", "/api/v1/auth/mfa/verify"))
        }
    }

    @SecurityRequirement(name = "bearerAuth")
    @Operation(summary = "Cek Status Keaktifan MFA akun", description = "Memeriksa apakah akun bersangkutan saat ini sedang berada dalam perlindungan MFA keharusan input OTP.")
    @ApiResponses(
        value = [
            ApiResponse(responseCode = "200", description = "Data status terambil", content = [Content(mediaType = "application/json", schema = Schema(implementation = MfaStatusResponse::class))]),
            ApiResponse(responseCode = "401", description = "Sesi tidak sah", content = [Content(mediaType = "application/json", schema = Schema(implementation = ErrorDetail::class))]),
            ApiResponse(responseCode = "500", description = "Internal Server Error", content = [Content(mediaType = "application/json", schema = Schema(implementation = ErrorDetail::class))])
        ]
    )
    @GetMapping("/status")
    fun getMfaStatus(authentication: Authentication): ResponseEntity<Any> {
        return try {
            val userId = authentication.principal.toString()
            val uuid = UUID.fromString(userId)
            val enabled = mfaService.getMfaStatus(uuid)

            val response = MfaStatusResponse(
                data = MfaStatusData(
                    enabled = enabled,
                    verified = enabled
                ),
                meta = MetaResponse(
                    timestamp = mfaService.getCurrentTimestamp(),
                    version = "1.0"
                )
            )
            ResponseEntity.ok(response)
        } catch (e: Exception) {
            ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body(errorMap("https://animaunity.id/errors/mfa-status-failed", "MFA Status Failed", 500, e.message ?: "Unknown error", "/api/v1/auth/mfa/status"))
        }
    }

    @SecurityRequirement(name = "bearerAuth")
    @Operation(summary = "Deaktivasi fitur perlindungan MFA", description = "Melepas pengamanan ekstra TOTP akun dengan menyertakan kode validasi OTP konfirmasi penutupan.")
    @ApiResponses(
        value = [
            ApiResponse(responseCode = "200", description = "Fitur MFA sukses dimatikan", content = [Content(mediaType = "application/json", schema = Schema(implementation = MfaDisableResponse::class))]),
            ApiResponse(responseCode = "401", description = "Otorisasi kode OTP salah", content = [Content(mediaType = "application/json", schema = Schema(implementation = ErrorDetail::class))]),
            ApiResponse(responseCode = "500", description = "Internal Server Error", content = [Content(mediaType = "application/json", schema = Schema(implementation = ErrorDetail::class))])
        ]
    )
    @PostMapping("/disable")
    fun disableMfa(authentication: Authentication, @RequestBody request: DisableMfaRequest): ResponseEntity<Any> {
        return try {
            val userId = authentication.principal.toString()
            val uuid = UUID.fromString(userId)
            val result = mfaService.disableMfa(uuid, request.code)

            result.fold(
                onSuccess = {
                    val response = MfaDisableResponse(
                        data = MfaDisableData(enabled = false),
                        meta = MetaResponse(
                            timestamp = mfaService.getCurrentTimestamp(),
                            version = "1.0"
                        )
                    )
                    ResponseEntity.ok(response)
                },
                onFailure = { e ->
                    ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                        .body(errorMap("https://animaunity.id/errors/invalid-mfa-code", "Invalid MFA Code", 401, e.message ?: "Invalid code", "/api/v1/auth/mfa/disable"))
                }
            )
        } catch (e: Exception) {
            ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body(errorMap("https://animaunity.id/errors/mfa-disable-failed", "MFA Disable Failed", 500, e.message ?: "Unknown error", "/api/v1/auth/mfa/disable"))
        }
    }

    // ==========================================
    // 🛡️ EMERGENCY PROTOCOL ENDPOINTS (PUBLIC)
    // ==========================================

    @Operation(summary = "1. Minta OTP Darurat via Email", description = "Mengirimkan 6-digit kode OTP ke email pengguna untuk mereset perlindungan MFA.")
    @ApiResponses(
        value = [
            ApiResponse(responseCode = "200", description = "OTP berhasil dikirim ke email", content = [Content(mediaType = "application/json")]),
            ApiResponse(responseCode = "500", description = "Internal Server Error", content = [Content(mediaType = "application/json", schema = Schema(implementation = ErrorDetail::class))])
        ]
    )
    @PostMapping("/reset-request")
    fun requestMfaReset(@RequestBody request: MfaResetRequest): ResponseEntity<Any> {
        return try {
            val result = mfaService.sendMfaResetOtp(request.email)

            result.fold(
                onSuccess = {
                    val response = mapOf(
                        "meta" to MetaResponse(
                            timestamp = mfaService.getCurrentTimestamp(),
                            version = "1.0"
                        ),
                        "message" to "OTP reset MFA berhasil dikirim ke email Anda."
                    )
                    ResponseEntity.ok(response)
                },
                onFailure = { e ->
                    ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                        .body(errorMap("https://animaunity.id/errors/mfa-reset-failed", "MFA Reset Failed", 500, e.message ?: "Unknown error", "/api/v1/auth/mfa/reset-request"))
                }
            )
        } catch (e: Exception) {
            ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body(errorMap("https://animaunity.id/errors/mfa-reset-failed", "MFA Reset Failed", 500, e.message ?: "Unknown error", "/api/v1/auth/mfa/reset-request"))
        }
    }

    @Operation(summary = "2. Verifikasi OTP Darurat & Hancurkan 2FA", description = "Memvalidasi OTP dari email dan melumpuhkan fitur MFA secara paksa jika cocok.")
    @ApiResponses(
        value = [
            ApiResponse(responseCode = "200", description = "MFA berhasil dilumpuhkan", content = [Content(mediaType = "application/json", schema = Schema(implementation = MfaDisableResponse::class))]),
            ApiResponse(responseCode = "401", description = "OTP salah atau hangus", content = [Content(mediaType = "application/json", schema = Schema(implementation = ErrorDetail::class))]),
            ApiResponse(responseCode = "500", description = "Internal Server Error", content = [Content(mediaType = "application/json", schema = Schema(implementation = ErrorDetail::class))])
        ]
    )
    @PostMapping("/reset-verify")
    fun verifyMfaReset(@Valid @RequestBody request: MfaEmailResetRequest): ResponseEntity<Any> {
        return try {
            val result = mfaService.verifyMfaResetOtp(request.email, request.otpCode)

            result.fold(
                onSuccess = {
                    val response = MfaDisableResponse(
                        data = MfaDisableData(enabled = false),
                        meta = MetaResponse(
                            timestamp = mfaService.getCurrentTimestamp(),
                            version = "1.0"
                        )
                    )
                    ResponseEntity.ok(response)
                },
                onFailure = { e ->
                    ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                        .body(errorMap("https://animaunity.id/errors/invalid-reset-otp", "Invalid Reset OTP", 401, e.message ?: "Invalid OTP", "/api/v1/auth/mfa/reset-verify"))
                }
            )
        } catch (e: Exception) {
            ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body(errorMap("https://animaunity.id/errors/mfa-reset-verify-failed", "MFA Reset Verify Failed", 500, e.message ?: "Unknown error", "/api/v1/auth/mfa/reset-verify"))
        }
    }

    private fun errorMap(type: String, title: String, status: Int, detail: String, instance: String): ErrorDetail {
        return ErrorDetail(type, title, status, detail, instance)
    }
}
