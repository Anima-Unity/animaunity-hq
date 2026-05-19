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
import java.time.LocalDateTime
import java.time.format.DateTimeFormatter

@Tag(name = "OAuth2 / Social Login", description = "OAuth2 social login endpoints for Google and Apple")
@RestController
@RequestMapping("/api/v1/auth/oauth2")
class OAuth2Controller(
    private val oauth2Service: OAuth2Service
) {

    @Operation(
        summary = "Login with OAuth2 provider",
        description = "Login or register using OAuth2 provider (Google/Apple). Use redirect-based flow for best security."
    )
    @ApiResponses(
        value = [
            ApiResponse(responseCode = "200", description = "OAuth2 login successful", content = [Content(schema = Schema(hidden = true))]),
            ApiResponse(responseCode = "400", description = "Invalid request or provider", content = [Content(schema = Schema(hidden = true))]),
            ApiResponse(responseCode = "401", description = "OAuth2 authentication failed", content = [Content(schema = Schema(hidden = true))])
        ]
    )
    @PostMapping("/login")
    fun oauth2Login(@RequestBody request: OAuth2LoginRequest): ResponseEntity<Any> {
        return try {
            val provider = request.provider.lowercase()
            if (provider != "google" && provider != "apple") {
                return ResponseEntity.badRequest()
                    .body(ErrorResponse("Unsupported OAuth2 provider. Use 'google' or 'apple'."))
            }

            // For now, return instructions for redirect-based OAuth2
            // The actual implementation uses Spring Security's OAuth2 Client
            val authUrl = oauth2Service.getAuthorizationUrl(provider)
            
            val response = mapOf(
                "data" to mapOf(
                    "message" to "Use OAuth2 redirect flow for secure login",
                    "redirect_url" to authUrl,
                    "provider" to provider
                ),
                "meta" to mapOf(
                    "timestamp" to LocalDateTime.now().format(DateTimeFormatter.ISO_DATE_TIME),
                    "version" to "1.0"
                )
            )
            ResponseEntity.ok(response)
        } catch (e: Exception) {
            ResponseEntity.status(401)
                .body(ErrorResponse(e.message ?: "OAuth2 login failed"))
        }
    }

    @Operation(
        summary = "Get OAuth2 authorization URL",
        description = "Get the OAuth2 authorization URL to redirect users to the provider"
    )
    @ApiResponses(
        value = [
            ApiResponse(responseCode = "200", description = "Authorization URL retrieved", content = [Content(schema = Schema(hidden = true))]),
            ApiResponse(responseCode = "400", description = "Invalid provider", content = [Content(schema = Schema(hidden = true))])
        ]
    )
    @GetMapping("/url/{provider}")
    fun getOAuth2Url(@PathVariable provider: String): ResponseEntity<Any> {
        return try {
            val authUrl = oauth2Service.getAuthorizationUrl(provider)
            
            val response = mapOf(
                "data" to mapOf(
                    "authorization_url" to authUrl,
                    "provider" to provider
                ),
                "meta" to mapOf(
                    "timestamp" to LocalDateTime.now().format(DateTimeFormatter.ISO_DATE_TIME),
                    "version" to "1.0"
                )
            )
            ResponseEntity.ok(response)
        } catch (e: Exception) {
            ResponseEntity.badRequest()
                .body(ErrorResponse(e.message ?: "Invalid provider"))
        }
    }
}