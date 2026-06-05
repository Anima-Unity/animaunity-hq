package com.animaunity.animaunity.config

import io.swagger.v3.oas.models.Components
import io.swagger.v3.oas.models.ExternalDocumentation
import io.swagger.v3.oas.models.OpenAPI
import io.swagger.v3.oas.models.info.Contact
import io.swagger.v3.oas.models.info.Info
import io.swagger.v3.oas.models.info.License
import io.swagger.v3.oas.models.security.SecurityScheme
import io.swagger.v3.oas.models.servers.Server
import org.springdoc.core.models.GroupedOpenApi
import org.springframework.beans.factory.annotation.Value
import org.springframework.context.annotation.Bean
import org.springframework.context.annotation.Configuration

/**
 * OpenAPI Configuration for Anima Unity Backend API.
 * Ref: docs/adr/ADR-007-api-documentation-strategy.md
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
        private const val BEARER_AUTH = "bearerAuth"
        private const val API_BASE = "/api/v1"
        
        private val API_DESCRIPTION = """
            ## 📝 Anima Unity API Ecosystem
            Selamat datang di dokumentasi API resmi platform **Anima Unity** — Ekosistem digital berbasis komunitas untuk penyelamatan, adopsi, dan manajemen kesejahteraan hewan di Indonesia.
            
            ### 🔐 Keamanan & Autentikasi
            Endpoint terproteksi memerlukan token akses berbentuk **JWT (JSON Web Token) Bearer**. 
            Langkah autentikasi:
            1. Kirim kredensial via `POST /api/v1/auth/login`.
            2. Ambil `token` dari response payload.
            3. Sertakan token pada header HTTP untuk setiap request yang membutuhkan otorisasi:
               `Authorization: Bearer <token>`
            
            ### 🚫 Pembatasan Akses (Rate Limiting)
            Aplikasi ini menerapkan pembatasan lalu lintas request per IP Address demi menjaga stabilitas sistem. Jika batas terlampaui, server akan merespons dengan status code `429 Too Many Requests`.
            
            ### 🛠️ Standar Skema Error
            Seluruh kegagalan request (validasi, hak akses, server error) dialirkan melalui satu pintu standar global (`GlobalExceptionHandler`) dan dibungkus menggunakan objek `ErrorResponse`.
        """.trimIndent()
    }

    @Bean
    fun openApi(): OpenAPI = OpenAPI()
        .info(apiInfo())
        .servers(environmentServers())
        .components(securityComponents())
        .externalDocs(
            ExternalDocumentation()
                .description("Anima Unity Architecture Decision Records (ADRs)")
                .url("https://github.com/Anima-Unity/animaunity-hq/tree/main/docs")
        )

    private fun apiInfo(): Info = Info()
        .title(API_TITLE)
        .version(API_VERSION)
        .description(API_DESCRIPTION)
        .contact(
            Contact()
                .name("Anima Unity Backend Engineering Team")
                .email("backend@animaunity.id")
                .url("https://github.com/Anima-Unity")
        )
        .license(
            License()
                .name("Proprietary — All Rights Reserved")
                .url("https://animaunity.id")
        )

    private fun environmentServers(): List<Server> {
        val local = Server().url(localBaseUrl).description("Local Development Environment")
        val staging = Server().url(stagingBaseUrl).description("Staging / Pre-Release Validation")
        val production = Server().url(productionBaseUrl).description("Production Server (Live Traffic)")

        return when (activeProfile.lowercase()) {
            "production" -> listOf(production)
            "staging"    -> listOf(staging, production)
            else         -> listOf(local, staging, production)
        }
    }

    private fun securityComponents(): Components = Components()
        .addSecuritySchemes(
            BEARER_AUTH,
            SecurityScheme()
                .type(SecurityScheme.Type.HTTP)
                .scheme("bearer")
                .bearerFormat("JWT")
                .description(
                    "Masukkan JWT Token Anda. Format: `Bearer <token>`. " +
                    "Token diperoleh melalui endpoint login."
                )
        )

    @Bean
    fun authApi(): GroupedOpenApi = GroupedOpenApi.builder()
        .group("1-authentication")
        .displayName("🔐 Core Auth")
        .pathsToMatch(
            "$API_BASE/auth/register",
            "$API_BASE/auth/login",
            "$API_BASE/auth/logout",
            "$API_BASE/auth/me",
            "$API_BASE/auth/refresh",
            "$API_BASE/auth/revoke",
            "$API_BASE/auth/email/**",
            "$API_BASE/auth/password/**"
        )
        .build()

    @Bean
    fun mfaApi(): GroupedOpenApi = GroupedOpenApi.builder()
        .group("2-mfa")
        .displayName("🛡️ Multi-Factor Auth")
        .pathsToMatch("$API_BASE/auth/mfa/**")
        .build()

    @Bean
    fun sessionApi(): GroupedOpenApi = GroupedOpenApi.builder()
        .group("3-sessions")
        .displayName("💻 Session Management")
        .pathsToMatch("$API_BASE/auth/sessions/**")
        .build()

    @Bean
    fun oauth2Api(): GroupedOpenApi = GroupedOpenApi.builder()
        .group("4-oauth2")
        .displayName("🔗 Social Logins (OAuth2)")
        .pathsToMatch("$API_BASE/auth/oauth2/**")
        .build()

    // MODUL MITRA SHELTER & PAWHELP (TUGAS 2, 3, & 4)
    @Bean
    fun shelterApi(): GroupedOpenApi = GroupedOpenApi.builder()
        .group("5-shelter-management")
        .displayName("🏠 Shelter Engine")
        .pathsToMatch(
            "$API_BASE/shelters/**",
            "$API_BASE/shelter/pets/**"
        )
        .build()

    @Bean
    fun supplyChainApi(): GroupedOpenApi = GroupedOpenApi.builder()
        .group("6-pet-adoption")
        .displayName("🐾 Supply Chain (Pet & Adoption)")
        .pathsToMatch(
            "$API_BASE/pets/**",
            "$API_BASE/adoption-requests/**"
        )
        .build()

    @Bean
    fun donationApi(): GroupedOpenApi = GroupedOpenApi.builder()
        .group("7-fintech-donation")
        .displayName("💰 PawHelp (Donation & Webhook)")
        .pathsToMatch(
            "$API_BASE/pawhelp/**",
            "$API_BASE/callback/midtrans"
        )
        .build()

    @Bean
    fun auditApi(): GroupedOpenApi = GroupedOpenApi.builder()
        .group("8-audit")
        .displayName("📋 Enterprise Audit Logs")
        .pathsToMatch(
            "$API_BASE/admin/audit/**",
            "$API_BASE/admin/**"
        )
        .build()

    @Bean
    fun systemApi(): GroupedOpenApi = GroupedOpenApi.builder()
        .group("9-system")
        .displayName("🖥️ Infrastructure & Health")
        .pathsToMatch("/health", "/actuator/**")
        .build()
}
