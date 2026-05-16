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

@Tag(name = "Password Reset", description = "Lupa password dan reset password via email")
@RestController
@RequestMapping("/api/v1/auth/password")
class PasswordResetController(
    private val passwordResetService: PasswordResetService,
    private val authService: AuthService
) {

    @Operation(
        summary = "Request link reset password",
        description = "Mengirim link reset password ke email. Selalu return 200 untuk mencegah email enumeration attack."
    )
    @ApiResponse(responseCode = "200", description = "Jika email terdaftar, link reset telah dikirim",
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
        summary = "Reset password dengan token",
        description = "Mereset password user menggunakan token yang dikirim ke email. Token hanya bisa dipakai sekali."
    )
    @ApiResponses(
        ApiResponse(responseCode = "200", description = "Password berhasil direset",
            content = [Content(mediaType = "application/json", schema = Schema(implementation = ResetPasswordResponse::class))]),
        ApiResponse(responseCode = "422", description = "Token tidak valid, expired, atau password tidak cocok",
            content = [Content(mediaType = "application/json", schema = Schema(implementation = Map::class))])
    )
    @PostMapping("/reset")
    fun resetPassword(@Valid @RequestBody request: ResetPasswordRequest): ResponseEntity<Any> {
        if (request.newPassword != request.newPasswordConfirmation) {
            val errorResponse = createErrorResponse(
                type = "https://animaunity.com/errors/password-mismatch",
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
                    val errorResponse = createErrorResponse(
                        type = "https://animaunity.com/errors/invalid-token",
                        title = "Invalid Token",
                        status = 422,
                        detail = error.message ?: "Token tidak valid atau expired",
                        instance = "/api/v1/auth/password/reset"
                    )
                    ResponseEntity.status(HttpStatus.UNPROCESSABLE_ENTITY).body(errorResponse)
                }
            )
        } catch (e: Exception) {
            val errorResponse = createErrorResponse(
                type = "https://animaunity.com/errors/internal-error",
                title = "Internal Server Error",
                status = 500,
                detail = e.message ?: "Internal server error",
                instance = "/api/v1/auth/password/reset"
            )
            ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(errorResponse)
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