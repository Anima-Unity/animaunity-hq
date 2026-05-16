package com.animaunity.animaunity.controller

import com.animaunity.animaunity.dto.*
import com.animaunity.animaunity.service.AuthService
import com.animaunity.animaunity.service.EmailVerificationService
import io.swagger.v3.oas.annotations.Operation
import io.swagger.v3.oas.annotations.responses.ApiResponse
import io.swagger.v3.oas.annotations.responses.ApiResponses
import io.swagger.v3.oas.annotations.tags.Tag
import io.swagger.v3.oas.annotations.security.SecurityRequirement
import io.swagger.v3.oas.annotations.media.Content
import io.swagger.v3.oas.annotations.media.Schema
import jakarta.validation.Valid
import org.springframework.http.HttpStatus
import org.springframework.http.ResponseEntity
import org.springframework.security.core.Authentication
import org.springframework.web.bind.annotation.*
import java.time.LocalDateTime
import java.time.format.DateTimeFormatter
import java.util.UUID

@Tag(name = "Email Verification", description = "Verifikasi dan kirim ulang email konfirmasi")
@RestController
@RequestMapping("/api/v1/auth/email")
class EmailVerificationController(
    private val emailVerificationService: EmailVerificationService,
    private val authService: AuthService
) {

    @Operation(
        summary = "Verifikasi email dengan token",
        description = "Memverifikasi email user menggunakan token yang dikirim ke email. Token berlaku 24 jam."
    )
    @ApiResponses(
        ApiResponse(responseCode = "200", description = "Email berhasil diverifikasi",
            content = [Content(mediaType = "application/json", schema = Schema(implementation = EmailVerificationResponse::class))]),
        ApiResponse(responseCode = "422", description = "Token tidak valid atau sudah expired",
            content = [Content(mediaType = "application/json", schema = Schema(implementation = Map::class))])
    )
    @PostMapping("/verify")
    fun verifyEmail(@Valid @RequestBody request: VerifyEmailRequest): ResponseEntity<Any> {
        return try {
            val result = emailVerificationService.verifyToken(request.token)
            result.fold(
                onSuccess = { token ->
                    emailVerificationService.markEmailAsVerified(token.userId)
                    val response = EmailVerificationResponse(
                        data = mapOf("verified" to true),
                        meta = MetaResponse(
                            timestamp = emailVerificationService.getCurrentTimestamp(),
                            version = "1.0"
                        )
                    )
                    ResponseEntity.ok(response)
                },
                onFailure = { error ->
                    val errorResponse = createErrorResponse(
                        type = "https://animaunity.com/errors/invalid-token",
                        title = "Invalid Token",
                        status = 422,
                        detail = error.message ?: "Verification failed",
                        instance = "/api/v1/auth/email/verify"
                    )
                    ResponseEntity.status(HttpStatus.UNPROCESSABLE_ENTITY).body(errorResponse)
                }
            )
        } catch (e: Exception) {
            val errorResponse = createErrorResponse(
                type = "https://animaunity.com/errors/verification-failed",
                title = "Verification Failed",
                status = 500,
                detail = e.message ?: "Internal server error",
                instance = "/api/v1/auth/email/verify"
            )
            ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(errorResponse)
        }
    }

    @Operation(
        summary = "Kirim ulang email verifikasi",
        description = "Mengirim ulang email verifikasi ke alamat email yang terdaftar. Hanya bisa dilakukan jika email belum terverifikasi."
    )
    @ApiResponses(
        ApiResponse(responseCode = "200", description = "Email verifikasi berhasil dikirim",
            content = [Content(mediaType = "application/json", schema = Schema(implementation = ResendVerificationResponse::class))]),
        ApiResponse(responseCode = "404", description = "User dengan email tersebut tidak ditemukan",
            content = [Content(mediaType = "application/json", schema = Schema(implementation = Map::class))]),
        ApiResponse(responseCode = "422", description = "Email sudah terverifikasi sebelumnya",
            content = [Content(mediaType = "application/json", schema = Schema(implementation = Map::class))])
    )
    @PostMapping("/resend")
    fun resendVerification(@Valid @RequestBody request: ResendVerificationRequest): ResponseEntity<Any> {
        return try {
            val userResult = authService.getUserByEmail(request.email)
            userResult.fold(
                onSuccess = { user ->
                    if (user.emailVerifiedAt != null) {
                        val errorResponse = createErrorResponse(
                            type = "https://animaunity.com/errors/email-already-verified",
                            title = "Email Already Verified",
                            status = 422,
                            detail = "Email sudah terverifikasi",
                            instance = "/api/v1/auth/email/resend"
                        )
                        return ResponseEntity.status(HttpStatus.UNPROCESSABLE_ENTITY).body(errorResponse)
                    }
                    val sendResult = emailVerificationService.sendVerificationEmail(user)
                    sendResult.fold(
                        onSuccess = {
                            val response = ResendVerificationResponse(
                                data = ResendData(expiresIn = 3600),
                                meta = MetaResponse(
                                    timestamp = emailVerificationService.getCurrentTimestamp(),
                                    version = "1.0"
                                )
                            )
                            ResponseEntity.ok(response)
                        },
                        onFailure = { error ->
                            val errorResponse = createErrorResponse(
                                type = "https://animaunity.com/errors/send-failed",
                                title = "Failed to Send Email",
                                status = 500,
                                detail = error.message ?: "Gagal mengirim email verifikasi",
                                instance = "/api/v1/auth/email/resend"
                            )
                            ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(errorResponse)
                        }
                    )
                },
                onFailure = { error ->
                    val errorResponse = createErrorResponse(
                        type = "https://animaunity.com/errors/user-not-found",
                        title = "User Not Found",
                        status = 404,
                        detail = error.message ?: "User tidak ditemukan",
                        instance = "/api/v1/auth/email/resend"
                    )
                    ResponseEntity.status(HttpStatus.NOT_FOUND).body(errorResponse)
                }
            )
        } catch (e: Exception) {
            val errorResponse = createErrorResponse(
                type = "https://animaunity.com/errors/internal-error",
                title = "Internal Server Error",
                status = 500,
                detail = e.message ?: "Internal server error",
                instance = "/api/v1/auth/email/resend"
            )
            ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(errorResponse)
        }
    }

    @Operation(
        summary = "Cek status verifikasi email",
        description = "Mengecek apakah email user yang sedang login sudah terverifikasi atau belum.",
        security = [SecurityRequirement(name = "bearerAuth")]
    )
    @ApiResponses(
        ApiResponse(responseCode = "200", description = "Status verifikasi berhasil diambil",
            content = [Content(mediaType = "application/json", schema = Schema(implementation = EmailVerificationResponse::class))]),
        ApiResponse(responseCode = "401", description = "Token tidak valid atau tidak dikirim",
            content = [Content(mediaType = "application/json", schema = Schema(implementation = Map::class))])
    )
    @GetMapping("/status")
    fun getVerificationStatus(authentication: Authentication): ResponseEntity<Any> {
        return try {
            val userId = UUID.fromString(authentication.principal.toString())
            val result = authService.getCurrentUser(userId)
            result.fold(
                onSuccess = { user ->
                    val isVerified = user.emailVerifiedAt != null
                    val response = EmailVerificationResponse(
                        data = mapOf(
                            "verified" to isVerified,
                            "email_verified_at" to user.emailVerifiedAt
                        ),
                        meta = MetaResponse(
                            timestamp = LocalDateTime.now().format(DateTimeFormatter.ISO_DATE_TIME),
                            version = "1.0"
                        )
                    )
                    ResponseEntity.ok(response)
                },
                onFailure = { error ->
                    val errorResponse = createErrorResponse(
                        type = "https://animaunity.com/errors/user-not-found",
                        title = "User Not Found",
                        status = 404,
                        detail = error.message ?: "User tidak ditemukan",
                        instance = "/api/v1/auth/email/status"
                    )
                    ResponseEntity.status(HttpStatus.NOT_FOUND).body(errorResponse)
                }
            )
        } catch (e: Exception) {
            val errorResponse = createErrorResponse(
                type = "https://animaunity.com/errors/unauthorized",
                title = "Unauthorized",
                status = 401,
                detail = "Authentication required",
                instance = "/api/v1/auth/email/status"
            )
            ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(errorResponse)
        }
    }

    private fun createErrorResponse(
        type: String,
        title: String,
        status: Int,
        detail: String,
        instance: String
    ): Map<String, Any> {
        return mapOf(
            "type" to type,
            "title" to title,
            "status" to status,
            "detail" to detail,
            "instance" to instance
        )
    }
}