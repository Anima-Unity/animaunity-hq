package com.animaunity.animaunity.controller

import com.animaunity.animaunity.dto.*
import com.animaunity.animaunity.service.AuthService
import com.animaunity.animaunity.service.JwtService
import com.animaunity.animaunity.service.RefreshTokenService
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
import org.springframework.web.bind.annotation.*
import java.util.UUID

@Tag(name = "Token Management", description = "Refresh dan revoke JWT access token")
@RestController
@RequestMapping("/api/v1/auth")
class RefreshTokenController(
    private val refreshTokenService: RefreshTokenService,
    private val authService: AuthService,
    private val jwtService: JwtService
) {

    @Operation(
        summary = "Refresh access token",
        description = "Mendapatkan access token baru menggunakan refresh token yang masih valid."
    )
    @ApiResponses(
        ApiResponse(responseCode = "200", description = "Token baru berhasil digenerate",
            content = [Content(mediaType = "application/json", schema = Schema(implementation = RefreshTokenResponse::class))]),
        ApiResponse(responseCode = "401", description = "Refresh token tidak valid atau sudah expired",
            content = [Content(mediaType = "application/json", schema = Schema(implementation = Map::class))])
    )
    @PostMapping("/refresh")
    fun refreshToken(@Valid @RequestBody request: RefreshTokenRequest): ResponseEntity<Any> {
        return try {
            val result = refreshTokenService.refreshAccessToken(request.refreshToken)
            result.fold(
                onSuccess = { (accessToken, refreshToken) ->
                    val userId = extractUserIdFromToken(request.refreshToken)
                    val userResult = authService.getCurrentUser(userId)
                    val response = RefreshTokenResponse(
                        data = TokenData(
                            accessToken = accessToken,
                            refreshToken = refreshToken,
                            tokenType = "Bearer",
                            expiresIn = 3600,
                            user = userResult.getOrNull()?.let { user ->
                                UserDto(
                                    id = user.id,
                                    name = user.name,
                                    email = user.email,
                                    role = user.role,
                                    emailVerifiedAt = user.emailVerifiedAt,
                                    createdAt = user.createdAt
                                )
                            }
                        ),
                        meta = MetaResponse(
                            timestamp = refreshTokenService.getCurrentTimestamp(),
                            version = "1.0"
                        )
                    )
                    ResponseEntity.ok(response)
                },
                onFailure = { error ->
                    val errorResponse = createErrorResponse(
                        type = "https://animaunity.com/errors/invalid-token",
                        title = "Invalid Refresh Token",
                        status = 401,
                        detail = error.message ?: "Refresh token invalid or expired",
                        instance = "/api/v1/auth/refresh"
                    )
                    ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(errorResponse)
                }
            )
        } catch (e: Exception) {
            val errorResponse = createErrorResponse(
                type = "https://animaunity.com/errors/internal-error",
                title = "Internal Server Error",
                status = 500,
                detail = e.message ?: "Internal server error",
                instance = "/api/v1/auth/refresh"
            )
            ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(errorResponse)
        }
    }

    @Operation(
        summary = "Revoke refresh token",
        description = "Mencabut refresh token agar tidak bisa digunakan lagi. Gunakan saat logout permanen.",
        security = [SecurityRequirement(name = "bearerAuth")]
    )
    @ApiResponses(
        ApiResponse(responseCode = "200", description = "Token berhasil direvoke"),
        ApiResponse(responseCode = "400", description = "Token tidak ditemukan atau sudah direvoke",
            content = [Content(mediaType = "application/json", schema = Schema(implementation = Map::class))])
    )
    @PostMapping("/revoke")
    fun revokeToken(@Valid @RequestBody request: RefreshTokenRequest): ResponseEntity<Any> {
        return try {
            val result = refreshTokenService.revokeToken(request.refreshToken)
            result.fold(
                onSuccess = {
                    val response = RefreshTokenResponse(
                        data = TokenData(
                            accessToken = "",
                            refreshToken = null,
                            tokenType = "Bearer",
                            expiresIn = 0,
                            user = null
                        ),
                        meta = MetaResponse(
                            timestamp = refreshTokenService.getCurrentTimestamp(),
                            version = "1.0"
                        )
                    )
                    ResponseEntity.ok(response)
                },
                onFailure = { error ->
                    val errorResponse = createErrorResponse(
                        type = "https://animaunity.com/errors/invalid-token",
                        title = "Invalid Token",
                        status = 400,
                        detail = error.message ?: "Failed to revoke token",
                        instance = "/api/v1/auth/revoke"
                    )
                    ResponseEntity.badRequest().body(errorResponse)
                }
            )
        } catch (e: Exception) {
            val errorResponse = createErrorResponse(
                type = "https://animaunity.com/errors/internal-error",
                title = "Internal Server Error",
                status = 500,
                detail = e.message ?: "Internal server error",
                instance = "/api/v1/auth/revoke"
            )
            ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(errorResponse)
        }
    }

    private fun extractUserIdFromToken(token: String): UUID {
        val refreshTokenRepo = refreshTokenService.javaClass.getDeclaredField("refreshTokenRepository").let {
            it.isAccessible = true
            it.get(refreshTokenService) as com.animaunity.animaunity.repository.RefreshTokenRepository
        }
        val refreshToken = refreshTokenRepo.findByToken(token)
        return refreshToken?.userId ?: UUID.randomUUID()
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