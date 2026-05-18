package com.animaunity.animaunity.config

import io.swagger.v3.oas.models.Components
import io.swagger.v3.oas.models.ExternalDocumentation
import io.swagger.v3.oas.models.OpenAPI
import io.swagger.v3.oas.models.info.Contact
import io.swagger.v3.oas.models.info.Info
import io.swagger.v3.oas.models.info.License
import io.swagger.v3.oas.models.security.SecurityRequirement
import io.swagger.v3.oas.models.security.SecurityScheme
import io.swagger.v3.oas.models.servers.Server
import io.swagger.v3.oas.models.tags.Tag
import org.springdoc.core.models.GroupedOpenApi
import org.springframework.beans.factory.annotation.Value
import org.springframework.context.annotation.Bean
import org.springframework.context.annotation.Configuration

/**
 * OpenAPI Configuration for Anima Unity Backend API.
 *
 * Configures SpringDoc OpenAPI with:
 * - API metadata (title, version, contact, license)
 * - Environment-aware server URLs
 * - JWT Bearer authentication scheme
 * - Grouped API endpoints per domain
 *
 * Reference: docs/adr/ADR-007-api-documentation-strategy.md
 */
@Configuration
class OpenApiConfig {

    @Value("\${spring.profiles.active:development}")
    private lateinit var activeProfile: String

    companion object {
        // API Version
        private const val API_VERSION = "1.0.0"
        private const val API_TITLE = "Anima Unity API"
        private const val API_DESCRIPTION = """
            **Anima Unity** — Community-based animal adoption and welfare platform.
            
            ## Authentication
            All protected endpoints require a valid JWT Bearer token.
            Obtain a token via `POST /api/v1/auth/login`.
            
            ## Rate Limiting
            API requests are rate-limited per IP address.
            Exceeding limits returns `429 Too Many Requests`.
            
            ## Versioning
            Current API version: `v1`. Breaking changes will increment the version.
            
            ## Support
            Contact the backend team at `backend@animaunity.id`.
        """

        // Security Scheme
        private const val BEARER_AUTH = "bearerAuth"

        // Server descriptions
        private const val SERVER_LOCAL = "Local Development"
        private const val SERVER_STAGING = "Staging"
        private const val SERVER_PRODUCTION = "Production"
    }

    // ─────────────────────────────────────────────────────────────
    // Core OpenAPI Bean
    // ─────────────────────────────────────────────────────────────

    @Bean
    fun openApi(): OpenAPI = OpenAPI()
        .info(apiInfo())
        .servers(environmentServers())
        .components(securityComponents())
        .addSecurityItem(SecurityRequirement().addList(BEARER_AUTH))
        .externalDocs(
            ExternalDocumentation()
                .description("Anima Unity API Documentation & ADRs")
                .url("https://github.com/Anima-Unity/animaunity-hq/tree/main/docs")
        )
        .tags(globalTags())

    // ─────────────────────────────────────────────────────────────
    // API Info
    // ─────────────────────────────────────────────────────────────

    private fun apiInfo(): Info = Info()
        .title(API_TITLE)
        .version(API_VERSION)
        .description(API_DESCRIPTION.trimIndent())
        .contact(
            Contact()
                .name("Anima Unity Backend Team")
                .email("backend@animaunity.id")
                .url("https://github.com/Anima-Unity")
        )
        .license(
            License()
                .name("Private — All Rights Reserved")
                .url("https://animaunity.id")
        )

    // ─────────────────────────────────────────────────────────────
    // Environment-aware Servers
    // ─────────────────────────────────────────────────────────────

    private fun environmentServers(): List<Server> {
        val allServers = listOf(
            Server()
                .url("http://localhost:8080")
                .description(SERVER_LOCAL),
            Server()
                .url("https://staging-api.animaunity.id")
                .description(SERVER_STAGING),
            Server()
                .url("https://api.animaunity.id")
                .description(SERVER_PRODUCTION)
        )

        return when (activeProfile) {
            "production" -> allServers.filter { it.description == SERVER_PRODUCTION }
            "staging"    -> allServers.filter { it.description != SERVER_LOCAL }
            else         -> allServers
        }
    }

    // ─────────────────────────────────────────────────────────────
    // Security
    // ─────────────────────────────────────────────────────────────

    private fun securityComponents(): Components = Components()
        .addSecuritySchemes(
            BEARER_AUTH,
            SecurityScheme()
                .type(SecurityScheme.Type.HTTP)
                .scheme("bearer")
                .bearerFormat("JWT")
                .description(
                    "JWT Bearer token. Obtain via `POST /api/v1/auth/login`. " +
                    "Include in header: `Authorization: Bearer <token>`"
                )
        )

    // ─────────────────────────────────────────────────────────────
    // Global Tags (for ordering in Scalar UI)
    // ─────────────────────────────────────────────────────────────

    private fun globalTags(): List<Tag> = listOf(
        Tag().name("Authentication & Token")
            .description("User registration, login, logout, and token management"),
        Tag().name("Email Verification")
            .description("Email verification flow — send, verify, and check status"),
        Tag().name("MFA (2FA)")
            .description("Two-factor authentication via TOTP (Google Authenticator compatible)"),
        Tag().name("Password Reset")
            .description("Password reset flow — request link and reset with token"),
        Tag().name("System")
            .description("System health and status endpoints")
    )

    // ─────────────────────────────────────────────────────────────
    // Grouped APIs (Domain-based grouping for Scalar UI)
    // ─────────────────────────────────────────────────────────────

    /**
     * Authentication & Token endpoints group.
     * Covers: register, login, logout, me, refresh, revoke.
     */
    @Bean
    fun authApi(): GroupedOpenApi = GroupedOpenApi.builder()
        .group("01-authentication")
        .displayName("Authentication & Token")
        .pathsToMatch(
            "/api/v1/auth/register",
            "/api/v1/auth/login",
            "/api/v1/auth/logout",
            "/api/v1/auth/me",
            "/api/v1/auth/refresh",
            "/api/v1/auth/revoke"
        )
        .build()

    /**
     * Email Verification endpoints group.
     * Covers: verify, resend, status.
     */
    @Bean
    fun emailVerificationApi(): GroupedOpenApi = GroupedOpenApi.builder()
        .group("02-email-verification")
        .displayName("Email Verification")
        .pathsToMatch("/api/v1/auth/email/**")
        .build()

    /**
     * MFA (2FA) endpoints group.
     * Covers: setup, verify, status, disable.
     */
    @Bean
    fun mfaApi(): GroupedOpenApi = GroupedOpenApi.builder()
        .group("03-mfa")
        .displayName("MFA (2FA)")
        .pathsToMatch("/api/v1/auth/mfa/**")
        .build()

    /**
     * Password Reset endpoints group.
     * Covers: request reset link, reset with token.
     */
    @Bean
    fun passwordResetApi(): GroupedOpenApi = GroupedOpenApi.builder()
        .group("04-password-reset")
        .displayName("Password Reset")
        .pathsToMatch("/api/v1/auth/password/**")
        .build()

    /**
     * System endpoints group.
     * Covers: health check, status.
     */
    @Bean
    fun systemApi(): GroupedOpenApi = GroupedOpenApi.builder()
        .group("05-system")
        .displayName("System")
        .pathsToMatch(
            "/health",
            "/actuator/**"
        )
        .build()
}