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
 * - Grouped API endpoints per domain module
 *
 * Reference: docs/adr/ADR-007-api-documentation-strategy.md
 */
@Configuration
class OpenApiConfig {

    @Value("\${spring.profiles.active:development}")
    private lateinit var activeProfile: String

    @Value("\${app.api.base-url.local:http://localhost:8080}")
    private lateinit var localBaseUrl: String

    @Value("\${app.api.base-url.staging:https://staging-api.animaunity.id}")
    private lateinit var stagingBaseUrl: String

    @Value("\${app.api.base-url.production:https://api.animaunity.id}")
    private lateinit var productionBaseUrl: String

    companion object {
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
        private const val BEARER_AUTH = "bearerAuth"
        private const val SERVER_LOCAL = "Local Development"
        private const val SERVER_STAGING = "Staging"
        private const val SERVER_PRODUCTION = "Production"
        private const val API_BASE = "/api/v1"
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
        val local = Server().url(localBaseUrl).description(SERVER_LOCAL)
        val staging = Server().url(stagingBaseUrl).description(SERVER_STAGING)
        val production = Server().url(productionBaseUrl).description(SERVER_PRODUCTION)

        return when (activeProfile) {
            "production" -> listOf(production)
            "staging"    -> listOf(staging, production)
            else         -> listOf(local, staging, production)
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
    // Grouped APIs — per Domain Module
    // ─────────────────────────────────────────────────────────────

    /**
     * Module: Authentication
     * Covers all auth sub-flows:
     * - Core: register, login, logout, me, refresh, revoke
     * - Email Verification: verify, resend, status
     * - MFA (2FA): setup, verify, status, disable
     * - Password Reset: request reset link, reset with token
     */
    @Bean
    fun authApi(): GroupedOpenApi = GroupedOpenApi.builder()
        .group("authentication")
        .displayName("🔐 Authentication")
        .pathsToMatch("$API_BASE/auth/**")
        .build()

    /**
     * Module: System
     * health check, actuator metrics, readiness/liveness probes.
     */
    @Bean
    fun systemApi(): GroupedOpenApi = GroupedOpenApi.builder()
        .group("system")
        .displayName("🖥️ System")
        .pathsToMatch(
            "/health",
            "/actuator/**"
        )
        .build()

    @Bean
    fun auditApi(): GroupedOpenApi = GroupedOpenApi.builder()
        .group("audit")
        .displayName("📋 Audit Logs")
        .pathsToMatch("/api/v1/admin/audit/**")
        .build()

    @Bean
    fun sessionApi(): GroupedOpenApi = GroupedOpenApi.builder()
        .group("sessions")
        .displayName("🔐 Session Management")
        .pathsToMatch("/api/v1/auth/sessions/**")
        .build()

    @Bean
    fun oauth2Api(): GroupedOpenApi = GroupedOpenApi.builder()
        .group("oauth2")
        .displayName("🔗 OAuth2 / Social Login")
        .pathsToMatch("/api/v1/auth/oauth2/**")
        .build()
}