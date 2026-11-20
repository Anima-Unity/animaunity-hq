package com.animaunity.animaunity.features.auth.controller

import com.animaunity.animaunity.dto.*
import com.animaunity.animaunity.features.auth.service.OAuth2Service
import io.swagger.v3.oas.annotations.Operation
import io.swagger.v3.oas.annotations.tags.Tag
import io.swagger.v3.oas.annotations.responses.ApiResponse
import io.swagger.v3.oas.annotations.responses.ApiResponses
import io.swagger.v3.oas.annotations.media.Content
import io.swagger.v3.oas.annotations.media.Schema
import org.springframework.http.ResponseEntity
import org.springframework.web.bind.annotation.*

@Tag(name = "🔗 Social Logins (OAuth2)", description = "Pintu gerbang autentikasi instan terintegrasi dengan pihak ketiga (Mobile API)")
@RestController
@RequestMapping("/api/v1/auth/oauth2")
class OAuth2Controller(
    private val oauth2Service: OAuth2Service
) {

    @Operation(
        summary = "Otentikasi via OAuth2 ID Token",
        description = "Menerima kiriman Google ID Token mentah dari hasil pemrosesan native SDK aplikasi Mobile Client."
    )
    @ApiResponses(
        value = [
            ApiResponse(responseCode = "200", description = "Proses login sosial berhasil dijalankan", content = [Content(mediaType = "application/json", schema = Schema(implementation = OAuth2Response::class))]),
            ApiResponse(responseCode = "400", description = "Request malformed atau id_token absen", content = [Content(mediaType = "application/json", schema = Schema(implementation = ErrorDetail::class))]),
            ApiResponse(responseCode = "401", description = "Kredensial token sosial cacat atau kedaluwarsa", content = [Content(mediaType = "application/json", schema = Schema(implementation = ErrorDetail::class))])
        ]
    )
    @PostMapping("/login")
    fun oauth2Login(@RequestBody request: OAuth2LoginRequest): ResponseEntity<Any> {
        return try {
            val provider = request.provider.lowercase()
            val idToken = request.idToken

            if (idToken.isNullOrBlank()) {
                return ResponseEntity.badRequest()
                    .body(ErrorResponse("id_token is strictly required for API login"))
            }

            val result = oauth2Service.processOAuth2Login(
                provider = provider,
                idTokenString = idToken,
                mfaCode = request.mfaCode
            )

            result.fold(
                onSuccess = {
                    if (it.mfaRequired) {
                        ResponseEntity.ok(
                            mapOf(
                                "message" to "MFA verification required",
                                "mfa_required" to true,
                                "user" to it.user
                            )
                        )
                    } else {
                        ResponseEntity.ok(
                            mapOf(
                                "message" to "OAuth2 login successful",
                                "mfa_required" to false,
                                "token" to requireNotNull(it.token),
                                "refresh_token" to requireNotNull(it.refreshToken),
                                "user" to it.user
                            )
                        )
                    }
                },
                onFailure = {
                    ResponseEntity.status(401)
                        .body(ErrorResponse(it.message ?: "Authentication failed"))
                }
            )
        } catch (e: Exception) {
            ResponseEntity.status(401)
                .body(ErrorResponse(e.message ?: "OAuth2 login failed"))
        }
    }
}
