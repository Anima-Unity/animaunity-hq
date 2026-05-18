package com.animaunity.animaunity.config

import io.swagger.v3.oas.models.Components
import io.swagger.v3.oas.models.OpenAPI
import io.swagger.v3.oas.models.info.Contact
import io.swagger.v3.oas.models.info.Info
import io.swagger.v3.oas.models.security.SecurityRequirement
import io.swagger.v3.oas.models.security.SecurityScheme
import io.swagger.v3.oas.models.servers.Server
import org.springdoc.core.models.GroupedOpenApi
import org.springframework.beans.factory.annotation.Value
import org.springframework.context.annotation.Bean
import org.springframework.context.annotation.Configuration

@Configuration
class OpenApiConfig {

    @Value("\${spring.profiles.active:development}")
    private lateinit var activeProfile: String

    @Bean
    fun openApi(): OpenAPI = OpenAPI()
        .info(
            Info()
                .title("Anima Unity Internal API")
                .version("1.0.0")
                .description("Internal API platform — restricted to authorized service accounts only")
                .contact(
                    Contact()
                        .name("Anima Unity Backend Team")
                        .email("backend@animaunity.id")
                )
        )
        .servers(
            listOf(
                Server().url("http://localhost:8080").description("Local"),
                Server().url("https://staging-api.animaunity.id").description("Staging"),
                Server().url("https://api.animaunity.id").description("Production")
            ).filter { server ->
                when (activeProfile) {
                    "production" -> server.description == "Production"
                    "staging"    -> server.description != "Local"
                    else         -> true
                }
            }
        )
        .components(
            Components()
                .addSecuritySchemes(
                    "bearerAuth",
                    SecurityScheme()
                        .type(SecurityScheme.Type.HTTP)
                        .scheme("bearer")
                        .bearerFormat("JWT")
                        .description("JWT token dari endpoint /api/v1/auth/login")
                )
        )
        .addSecurityItem(SecurityRequirement().addList("bearerAuth"))

    @Bean
    fun authApi(): GroupedOpenApi = GroupedOpenApi.builder()
        .group("auth")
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

    @Bean
    fun emailApi(): GroupedOpenApi = GroupedOpenApi.builder()
        .group("email-verification")
        .displayName("Email Verification")
        .pathsToMatch("/api/v1/auth/email/**")
        .build()

    @Bean
    fun passwordApi(): GroupedOpenApi = GroupedOpenApi.builder()
        .group("password-reset")
        .displayName("Password Reset")
        .pathsToMatch("/api/v1/auth/password/**")
        .build()

    @Bean
    fun systemApi(): GroupedOpenApi = GroupedOpenApi.builder()
        .group("system")
        .displayName("System")
        .pathsToMatch("/health")
        .build()

    @Bean
    fun mfaApi(): GroupedOpenApi = GroupedOpenApi.builder()
        .group("mfa")
        .displayName("MFA (2FA)")
        .pathsToMatch("/api/v1/auth/mfa/**")
        .build()
}