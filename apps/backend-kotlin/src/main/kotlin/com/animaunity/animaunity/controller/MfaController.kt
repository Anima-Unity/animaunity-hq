package com.animaunity.animaunity.controller

import com.animaunity.animaunity.dto.*
import com.animaunity.animaunity.service.MfaService
import io.swagger.v3.oas.annotations.Operation
import io.swagger.v3.oas.annotations.tags.Tag
import io.swagger.v3.oas.annotations.responses.ApiResponse
import io.swagger.v3.oas.annotations.responses.ApiResponses
import io.swagger.v3.oas.annotations.media.Content
import io.swagger.v3.oas.annotations.media.Schema
import org.springframework.http.HttpStatus
import org.springframework.http.ResponseEntity
import org.springframework.security.core.Authentication
import org.springframework.web.bind.annotation.*
import java.time.format.DateTimeFormatter
import java.util.UUID

@Tag(name = "MFA (2FA)", description = "Two-factor authentication management endpoints")
@RestController
@RequestMapping("/api/v1/auth/mfa")
class MfaController(
    private val mfaService: MfaService
) {

    companion object {
        private const val MFA_ISSUER = "AnimaUnity"
    }

    @Operation(
        summary = "Setup MFA",
        description = "Generate MFA secret and QR code for authenticator app setup. Returns secret and QR code URL that can be scanned by Google Authenticator or similar apps."
    )
    @ApiResponses(
        value = [
            ApiResponse(responseCode = "200", description = "MFA secret generated successfully", content = [Content(schema = Schema(hidden = true))]),
            ApiResponse(responseCode = "401", description = "Unauthorized - valid JWT token required", content = [Content(schema = Schema(hidden = true))]),
            ApiResponse(responseCode = "500", description = "Internal server error", content = [Content(schema = Schema(hidden = true))])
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
                    ResponseEntity.ok(mapOf(
                        "data" to mapOf(
                            "secret" to mfaToken.secret,
                            "qr_code_url" to qrCodeUrl,
                            "enabled" to false
                        ),
                        "meta" to mapOf(
                            "timestamp" to mfaService.getCurrentTimestamp(),
                            "version" to "1.0"
                        )
                    ))
                },
                onFailure = { e ->
                    ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                        .body(errorMap("https://animaunity.com/errors/mfa-setup-failed", "MFA Setup Failed", 500, e.message ?: "Unknown error", "/api/v1/auth/mfa/setup"))
                }
            )
        } catch (e: Exception) {
            ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body(errorMap("https://animaunity.com/errors/mfa-setup-failed", "MFA Setup Failed", 500, e.message ?: "Unknown error", "/api/v1/auth/mfa/setup"))
        }
    }

    @Operation(
        summary = "Verify and enable MFA",
        description = "Verify MFA code from authenticator app and enable 2FA for the user account."
    )
    @ApiResponses(
        value = [
            ApiResponse(responseCode = "200", description = "MFA verified and enabled successfully", content = [Content(schema = Schema(hidden = true))]),
            ApiResponse(responseCode = "401", description = "Invalid MFA code", content = [Content(schema = Schema(hidden = true))]),
            ApiResponse(responseCode = "500", description = "Internal server error", content = [Content(schema = Schema(hidden = true))])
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
                    ResponseEntity.ok(mapOf(
                        "data" to mapOf(
                            "enabled" to mfaToken.enabled,
                            "verified_at" to mfaToken.verifiedAt?.format(DateTimeFormatter.ISO_DATE_TIME)
                        ),
                        "meta" to mapOf(
                            "timestamp" to mfaService.getCurrentTimestamp(),
                            "version" to "1.0"
                        )
                    ))
                },
                onFailure = { e ->
                    ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                        .body(errorMap("https://animaunity.com/errors/invalid-mfa-code", "Invalid MFA Code", 401, e.message ?: "Invalid code", "/api/v1/auth/mfa/verify"))
                }
            )
        } catch (e: Exception) {
            ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body(errorMap("https://animaunity.com/errors/mfa-verify-failed", "MFA Verify Failed", 500, e.message ?: "Unknown error", "/api/v1/auth/mfa/verify"))
        }
    }

    @Operation(
        summary = "Get MFA status",
        description = "Check whether MFA is enabled and verified for the current user."
    )
    @ApiResponses(
        value = [
            ApiResponse(responseCode = "200", description = "MFA status retrieved successfully", content = [Content(schema = Schema(hidden = true))]),
            ApiResponse(responseCode = "401", description = "Unauthorized - valid JWT token required", content = [Content(schema = Schema(hidden = true))]),
            ApiResponse(responseCode = "500", description = "Internal server error", content = [Content(schema = Schema(hidden = true))])
        ]
    )
    @GetMapping("/status")
    fun getMfaStatus(authentication: Authentication): ResponseEntity<Any> {
        return try {
            val userId = authentication.principal.toString()
            val uuid = UUID.fromString(userId)
            val enabled = mfaService.getMfaStatus(uuid)
            
            ResponseEntity.ok(mapOf(
                "data" to mapOf(
                    "enabled" to enabled,
                    "verified" to enabled
                ),
                "meta" to mapOf(
                    "timestamp" to mfaService.getCurrentTimestamp(),
                    "version" to "1.0"
                )
            ))
        } catch (e: Exception) {
            ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body(errorMap("https://animaunity.com/errors/mfa-status-failed", "MFA Status Failed", 500, e.message ?: "Unknown error", "/api/v1/auth/mfa/status"))
        }
    }

    @Operation(
        summary = "Disable MFA",
        description = "Disable 2FA for the user account. Requires valid MFA code for verification."
    )
    @ApiResponses(
        value = [
            ApiResponse(responseCode = "200", description = "MFA disabled successfully", content = [Content(schema = Schema(hidden = true))]),
            ApiResponse(responseCode = "401", description = "Invalid MFA code", content = [Content(schema = Schema(hidden = true))]),
            ApiResponse(responseCode = "500", description = "Internal server error", content = [Content(schema = Schema(hidden = true))])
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
                    ResponseEntity.ok(mapOf(
                        "data" to mapOf("enabled" to false),
                        "meta" to mapOf(
                            "timestamp" to mfaService.getCurrentTimestamp(),
                            "version" to "1.0"
                        )
                    ))
                },
                onFailure = { e ->
                    ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                        .body(errorMap("https://animaunity.com/errors/invalid-mfa-code", "Invalid MFA Code", 401, e.message ?: "Invalid code", "/api/v1/auth/mfa/disable"))
                }
            )
        } catch (e: Exception) {
            ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body(errorMap("https://animaunity.com/errors/mfa-disable-failed", "MFA Disable Failed", 500, e.message ?: "Unknown error", "/api/v1/auth/mfa/disable"))
        }
    }

    private fun errorMap(type: String, title: String, status: Int, detail: String, instance: String): Map<String, Any> {
        return mapOf(
            "type" to type,
            "title" to title,
            "status" to status,
            "detail" to detail,
            "instance" to instance
        )
    }
}