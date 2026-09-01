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
 * ### OpenAPI & API Governance Configuration
 *
 * Mengonfigurasi standarisasi dokumentasi ekosistem API Anima Unity.
 * Berkas ini bertindak sebagai *Single Source of Truth* untuk spesifikasi yang dikonsumsi
 * oleh Redocly pipeline pada arsitektur Docs-as-Code.
 *
 * **Kebijakan Arsitektur:**
 * * Kepatuhan penuh terhadap standar OpenAPI 3.x.
 * * Isolasi otomatis skema server berdasarkan profil lingkungan aktif (*Active Profile*).
 * * Pengelompokan granular (*Granular Grouping*) untuk efisiensi beban muat memori pada UI.
 *
 * @see Reference: docs/adr/ADR-007-api-documentation-strategy.md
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

    @Bean
    fun openApi(): OpenAPI = OpenAPI()
        .info(apiInfo())
        .servers(environmentServers())
        .components(securityComponents())
        .externalDocs(externalDocumentation())

    //region 1. API Metadata & Security Builders
    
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

    /**
     * Manajemen Isolasi Server Environment.
     * Mencegah kebocoran endpoint lokal atau staging ke lingkungan produksi demi alasan keamanan.
     */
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
                    "Masukkan JWT Token Anda dengan format: `Bearer <token>`. " +
                    "Token otentikasi valid bisa didapatkan via endpoint login."
                )
        )

    private fun externalDocumentation(): ExternalDocumentation = ExternalDocumentation()
        .description("Anima Unity Architecture Decision Records (ADRs)")
        .url("https://github.com/Anima-Unity/animaunity-hq/tree/main/docs")

    //endregion

    //region 2. Grouped API Definitions (Modul Core & Auth)

    @Bean
    fun authApi(): GroupedOpenApi = createGroupedOpenApi(
        groupName = "1-authentication",
        displayName = "🔐 Core Auth",
        paths = arrayOf(
            "$API_BASE/auth/register",
            "$API_BASE/auth/login",
            "$API_BASE/auth/logout",
            "$API_BASE/auth/me",
            "$API_BASE/auth/refresh",
            "$API_BASE/auth/revoke",
            "$API_BASE/auth/email/**",
            "$API_BASE/auth/password/**"
        )
    )

    @Bean
    fun mfaApi(): GroupedOpenApi = createGroupedOpenApi(
        groupName = "2-mfa",
        displayName = "🛡️ Multi-Factor Auth",
        paths = arrayOf("$API_BASE/auth/mfa/**")
    )

    @Bean
    fun sessionApi(): GroupedOpenApi = createGroupedOpenApi(
        groupName = "3-sessions",
        displayName = "💻 Session Management",
        paths = arrayOf("$API_BASE/auth/sessions/**")
    )

    @Bean
    fun oauth2Api(): GroupedOpenApi = createGroupedOpenApi(
        groupName = "4-oauth2",
        displayName = "🔗 Social Logins (OAuth2)",
        paths = arrayOf("$API_BASE/auth/oauth2/**")
    )

    //endregion

    //region 3. Grouped API Definitions (Modul Bisnis Mitra & PawHelp)

    @Bean
    fun shelterApi(): GroupedOpenApi = createGroupedOpenApi(
        groupName = "5-shelter-management",
        displayName = "🏠 Shelter Engine",
        paths = arrayOf(
            "$API_BASE/shelters/**",
            "$API_BASE/shelter/pets/**"
        )
    )

    @Bean
    fun supplyChainApi(): GroupedOpenApi = createGroupedOpenApi(
        groupName = "6-pet-adoption",
        displayName = "🐾 Supply Chain (Pet & Adoption)",
        paths = arrayOf(
            "$API_BASE/pets/**",
            "$API_BASE/adoption-requests/**"
        )
    )

    @Bean
    fun donationApi(): GroupedOpenApi = createGroupedOpenApi(
        groupName = "7-fintech-donation",
        displayName = "💰 PawHelp (Donation & Webhook)",
        paths = arrayOf(
            "$API_BASE/pawhelp/**",
            "$API_BASE/callback/midtrans"
        )
    )

    //endregion

    //region 4. Grouped API Definitions (Modul Internal Governance)

    @Bean
    fun auditApi(): GroupedOpenApi = createGroupedOpenApi(
        groupName = "8-audit",
        displayName = "📋 Enterprise Audit Logs",
        paths = arrayOf(
            "$API_BASE/admin/audit/**",
            "$API_BASE/admin/**"
        )
    )

    @Bean
    fun systemApi(): GroupedOpenApi = createGroupedOpenApi(
        groupName = "9-system",
        displayName = "🖥️ Infrastructure & Health",
        paths = arrayOf("/health", "/actuator/**")
    )

    @Bean
    fun vetApi(): GroupedOpenApi = createGroupedOpenApi(
        groupName = "10-vet-services",
        displayName = "🩺 Vet & Medical Services",
        paths = arrayOf("$API_BASE/vets/**")
    )

    //endregion

    //region 5. Global Constants & Templates
    
    companion object {
        private const val API_VERSION = "1.0.0"
        private const val API_TITLE = "Anima Unity API"
        private const val BEARER_AUTH = "bearerAuth"
        private const val API_BASE = "/api/v1"

        /**
         * Menggunakan fungsi ekstensi internal untuk menyederhanakan inisialisasi bean GroupedOpenApi.
         * Menjaga konsistensi pembuatan builder pattern di seluruh modul proyek.
         */
        private fun createGroupedOpenApi(
            groupName: String, 
            displayName: String, 
            vararg paths: String
        ): GroupedOpenApi = GroupedOpenApi.builder()
            .group(groupName)
            .displayName(displayName)
            .pathsToMatch(*paths)
            .build()
        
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
    //endregion
}
