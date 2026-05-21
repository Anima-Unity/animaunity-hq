package com.animaunity.animaunity.controller

import com.animaunity.animaunity.dto.*
import com.animaunity.animaunity.service.OAuth2Service
import io.swagger.v3.oas.annotations.Operation
import io.swagger.v3.oas.annotations.tags.Tag
import io.swagger.v3.oas.annotations.responses.ApiResponse
import io.swagger.v3.oas.annotations.responses.ApiResponses
import io.swagger.v3.oas.annotations.media.Content
import io.swagger.v3.oas.annotations.media.Schema
import org.springframework.http.ResponseEntity
import org.springframework.web.bind.annotation.*

@Tag(name = "OAuth2 / Social Login", description = "OAuth2 social login endpoint for Mobile API")
@RestController
@RequestMapping("/api/v1/auth/oauth2")
class OAuth2Controller(
    private val oauth2Service: OAuth2Service
) {

    @Operation(
        summary = "Login with OAuth2 ID Token",
        description = "Authenticate user via Google ID Token retrieved natively from the frontend SDK"
    )
    @ApiResponses(
        value = [
            ApiResponse(responseCode = "200", description = "OAuth2 login successful", content = [Content(schema = Schema(hidden = true))]),
            ApiResponse(responseCode = "400", description = "Invalid request or missing id_token", content = [Content(schema = Schema(hidden = true))]),
            ApiResponse(responseCode = "401", description = "OAuth2 authentication failed (Invalid Token)", content = [Content(schema = Schema(hidden = true))])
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

            val result = oauth2Service.processOAuth2Login(provider, idToken)

            result.fold(
                onSuccess = { 
                    val response = mapOf(
                        "message" to "OAuth2 login successful",
                        "token" to it.token,
                        "refresh_token" to it.refreshToken,
                        "user" to it.user
                    )
                    ResponseEntity.ok(response) 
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
