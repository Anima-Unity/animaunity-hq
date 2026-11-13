package com.animaunity.animaunity.controller

import com.animaunity.animaunity.dto.*
import com.animaunity.animaunity.service.AuthService
import com.animaunity.animaunity.service.PasswordResetService
import io.swagger.v3.oas.annotations.Operation
import io.swagger.v3.oas.annotations.responses.ApiResponse
import io.swagger.v3.oas.annotations.responses.ApiResponses
import io.swagger.v3.oas.annotations.tags.Tag
import io.swagger.v3.oas.annotations.media.Content
import io.swagger.v3.oas.annotations.media.Schema
import jakarta.validation.Valid
import org.springframework.http.HttpStatus
import org.springframework.http.ResponseEntity
import org.springframework.web.bind.annotation.*

@Tag(name = "🔐 Core Auth")
@RestController
@RequestMapping("/api/v1/auth/password")
class PasswordResetController(
    private val passwordResetService: PasswordResetService,
    private val authService: AuthService
) {

    @Operation(
        summary = "Minta tautan setel ulang sandi (Forgot Password)",
        description = "Mengirimkan token pemulihan sandi via email. Selalu mengembalikan HTTP 200 guna memitigasi serangan Email Enumeration."
    )
    @ApiResponse(responseCode = "200", description = "Proses permintaan berhasil diproses oleh sistem",
        content = [Content(mediaType = "application/json", schema = Schema(implementation = ForgotPasswordResponse::class))])
    @PostMapping("/forgot")
    fun forgotPassword(@Valid @RequestBody request: ForgotPasswordRequest): ResponseEntity<ForgotPasswordResponse> {
        return try {
            val userResult = authService.getUserByEmail(request.email)
            userResult.fold(
                onSuccess = {
                    val response = ForgotPasswordResponse(
                        data = mapOf("message" to "Jika email terdaftar, link reset password telah dikirim"),
                        meta = MetaResponse(
                            timestamp = passwordResetService.getCurrentTimestamp(),
                            version = "1.0"
                        )
                    )
                    ResponseEntity.ok(response)
                },
                onFailure = {
                    val response = ForgotPasswordResponse(
                        data = mapOf("message" to "Jika email terdaftar, link reset password telah dikirim"),
                        meta = MetaResponse(
                            timestamp = passwordResetService.getCurrentTimestamp(),
                            version = "1.0"
                        )
                    )
                    ResponseEntity.ok(response)
                }
            ).also {
                authService.getUserByEmail(request.email).onSuccess { user ->
                    passwordResetService.sendResetEmail(user)
                }
            }
        } catch (e: Exception) {
            val response = ForgotPasswordResponse(
                data = mapOf("message" to "Jika email terdaftar, link reset password telah dikirim"),
                meta = MetaResponse(
                    timestamp = passwordResetService.getCurrentTimestamp(),
                    version = "1.0"
                )
            )
            ResponseEntity.ok(response)
        }
    }

    @Operation(
        summary = "Eksekusi penyetelan ulang sandi baru",
        description = "Mengubah password lama pengguna menggunakan kombinasi token pemulihan email terverifikasi."
    )
    @ApiResponses(
        ApiResponse(responseCode = "200", description = "Kata sandi akun berhasil diperbarui",
            content = [Content(mediaType = "application/json", schema = Schema(implementation = ResetPasswordResponse::class))]),
        ApiResponse(responseCode = "422", description = "Validasi payload gagal atau token pemulihan kedaluwarsa",
            content = [Content(mediaType = "application/json", schema = Schema(implementation = ErrorDetail::class))])
    )
    @PostMapping("/reset")
    fun resetPassword(@Valid @RequestBody request: ResetPasswordRequest): ResponseEntity<Any> {
        if (request.newPassword != request.newPasswordConfirmation) {
            val errorResponse = ErrorDetail(
                type = "https://animaunity.id/errors/password-mismatch",
                title = "Password Mismatch",
                status = 422,
                detail = "Password dan konfirmasi password tidak cocok",
                instance = "/api/v1/auth/password/reset"
            )
            return ResponseEntity.status(HttpStatus.UNPROCESSABLE_ENTITY).body(errorResponse)
        }
        return try {
            val result = passwordResetService.resetPassword(request.token, request.newPassword)
            result.fold(
                onSuccess = {
                    val response = ResetPasswordResponse(
                        data = mapOf("message" to "Password berhasil direset"),
                        meta = MetaResponse(
                            timestamp = passwordResetService.getCurrentTimestamp(),
                            version = "1.0"
                        )
                    )
                    ResponseEntity.ok(response)
                },
                onFailure = { error ->
                    val errorResponse = ErrorDetail(
                        type = "https://animaunity.id/errors/invalid-token",
                        title = "Invalid Token",
                        status = 422,
                        detail = error.message ?: "Token tidak valid atau expired",
                        instance = "/api/v1/auth/password/reset"
                    )
                    ResponseEntity.status(HttpStatus.UNPROCESSABLE_ENTITY).body(errorResponse)
                }
            )
        } catch (e: Exception) {
            val errorResponse = ErrorDetail(
                type = "https://animaunity.id/errors/internal-error",
                title = "Internal Server Error",
                status = 500,
                detail = e.message ?: "Internal server error",
                instance = "/api/v1/auth/password/reset"
            )
            ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(errorResponse)
        }
    }

    @Operation(
        summary = "Verifikasi kode OTP pemulihan sandi",
        description = "Memvalidasi keabsahan kode OTP pemulihan sandi sebelum pengguna memasukkan kata sandi baru."
    )
    @ApiResponses(
        ApiResponse(responseCode = "200", description = "Kode verifikasi valid",
            content = [Content(mediaType = "application/json", schema = Schema(implementation = ResetPasswordResponse::class))]),
        ApiResponse(responseCode = "422", description = "Kode verifikasi salah atau sudah kedaluwarsa",
            content = [Content(mediaType = "application/json", schema = Schema(implementation = ErrorDetail::class))])
    )
    @PostMapping("/verify")
    fun verifyResetToken(@Valid @RequestBody request: VerifyPasswordResetTokenRequest): ResponseEntity<Any> {
        return try {
            val result = passwordResetService.verifyToken(request.token.trim())
            result.fold(
                onSuccess = {
                    val response = ResetPasswordResponse(
                        data = mapOf("valid" to true, "message" to "Kode verifikasi valid"),
                        meta = MetaResponse(
                            timestamp = passwordResetService.getCurrentTimestamp(),
                            version = "1.0"
                        )
                    )
                    ResponseEntity.ok(response)
                },
                onFailure = { error ->
                    val errorResponse = ErrorDetail(
                        type = "https://animaunity.id/errors/invalid-token",
                        title = "Invalid Token",
                        status = 422,
                        detail = error.message ?: "Kode verifikasi tidak valid atau sudah kedaluwarsa",
                        instance = "/api/v1/auth/password/verify"
                    )
                    ResponseEntity.status(HttpStatus.UNPROCESSABLE_ENTITY).body(errorResponse)
                }
            )
        } catch (e: Exception) {
            val errorResponse = ErrorDetail(
                type = "https://animaunity.id/errors/internal-error",
                title = "Internal Server Error",
                status = 500,
                detail = e.message ?: "Internal server error",
                instance = "/api/v1/auth/password/verify"
            )
            ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(errorResponse)
        }
    }
}
