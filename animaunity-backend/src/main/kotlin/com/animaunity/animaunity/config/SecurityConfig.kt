package com.animaunity.animaunity.config

import com.animaunity.animaunity.service.JwtAuthenticationFilter
import jakarta.servlet.DispatcherType
import org.springframework.context.annotation.Bean
import org.springframework.context.annotation.Configuration
import org.springframework.core.env.Environment
import org.springframework.http.HttpMethod
import org.springframework.http.HttpStatus
import org.springframework.security.config.annotation.web.builders.HttpSecurity
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity
import org.springframework.security.config.http.SessionCreationPolicy
import org.springframework.security.web.SecurityFilterChain
import org.springframework.security.web.authentication.HttpStatusEntryPoint
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter
import org.springframework.web.cors.CorsConfiguration
import org.springframework.web.cors.UrlBasedCorsConfigurationSource
import org.springframework.web.filter.CorsFilter

@Configuration
@EnableWebSecurity
class SecurityConfig(
    private val jwtAuthenticationFilter: JwtAuthenticationFilter,
    private val rateLimitFilter: RateLimitFilter,
    private val env: Environment
) {

    @Bean
    fun securityFilterChain(http: HttpSecurity): SecurityFilterChain {
        val isProd = env.activeProfiles.contains("production")

        http
            .cors { }
            .csrf { it.disable() }
            .httpBasic { it.disable() }
            .formLogin { it.disable() }
            .sessionManagement { it.sessionCreationPolicy(SessionCreationPolicy.STATELESS) }
            .exceptionHandling { exceptions ->
                exceptions.authenticationEntryPoint(
                    HttpStatusEntryPoint(HttpStatus.UNAUTHORIZED)
                )
            }
            .authorizeHttpRequests { auth ->
                auth.dispatcherTypeMatchers(DispatcherType.ERROR).permitAll()
                auth.requestMatchers("/error").permitAll()

                // ==========================================
                // 🛡️ DYNAMIC DOCS & ACTUATOR SECURITY
                // ==========================================
                if (isProd) {
                    auth.requestMatchers("/docs/**", "/v3/api-docs/**", "/swagger-ui/**", "/actuator/**").denyAll()
                } else {
                    auth.requestMatchers("/", "/health", "/docs/**", "/v3/api-docs/**", "/swagger-ui/**", "/actuator/**").permitAll()
                }

                // ==========================================
                // 🔓 PUBLIC ENDPOINTS
                // ==========================================
                auth.requestMatchers(
                    "/api/v1/auth/register",
                    "/api/v1/auth/login",
                    "/api/v1/auth/refresh",
                    "/api/v1/auth/email/verify",
                    "/api/v1/auth/email/verify-link",
                    "/api/v1/auth/email/status",
                    "/api/v1/auth/email/check",
                    "/api/v1/auth/email/resend",
                    "/api/v1/auth/password/**",
                    "/api/v1/auth/oauth2/**",
                    "/api/v1/auth/mfa/reset-request",
                    "/api/v1/auth/mfa/reset-verify"
                ).permitAll()

                // 🌐 IJINKAN ENDPOINT WEBSOCKET UNTUK TESTING
                auth.requestMatchers("/ws/admin/audit/**").permitAll()
                auth.requestMatchers("/ws/stomp/**").permitAll()

                // ==========================================
                // 🔒 AUTHENTICATED ENDPOINTS
                // ==========================================
                auth.requestMatchers(
                    "/api/v1/auth/revoke",
                    "/api/v1/auth/mfa/**",
                    "/api/v1/auth/me",
                    "/api/v1/auth/logout",
                    "/api/v1/auth/sessions/**"
                ).authenticated()

                auth.requestMatchers("/api/v1/users/me/**").authenticated()
                auth.requestMatchers("/api/v1/users/{id}/profile").permitAll()

                // ==========================================
                // 🛡️ MVP CORE BUSINESS MODULES SECURITY PATCH
                // ==========================================
                auth.requestMatchers("/api/v1/shelters/register").authenticated()

                // 🐾 Modul Pet: Protected Private Sub-resources
                auth.requestMatchers("/api/v1/pets/my-pets").authenticated()
                auth.requestMatchers("/api/v1/pets/*/medical-records", "/api/v1/pets/*/medical-records/**").authenticated()

                // 🐾 Modul Pet: Public Read (Katalog & Detail Profil)
                auth.requestMatchers(HttpMethod.GET, "/api/v1/pets", "/api/v1/pets/*").permitAll()

                // 🐾 Modul Pet & Adoption: Authenticated Mutations
                auth.requestMatchers(HttpMethod.POST, "/api/v1/pets", "/api/v1/pets/**").authenticated()
                auth.requestMatchers(HttpMethod.PUT, "/api/v1/pets/**").authenticated()
                auth.requestMatchers(HttpMethod.DELETE, "/api/v1/pets/**").authenticated()
                auth.requestMatchers("/api/v1/adoption-agreements/**", "/api/v1/adoption-requests/**").authenticated()

                // 🩺 Modul Vet: Protected Doctor Endpoints
                auth.requestMatchers("/api/v1/vets/medical-records").authenticated()

                // 🩺 Modul Vet: Public Directory Read vs Authenticated Mutations
                auth.requestMatchers(HttpMethod.GET, "/api/v1/vets", "/api/v1/vets/*").permitAll()
                auth.requestMatchers("/api/v1/vets/**").authenticated()

                // 💬 Modul Community: Public Read
                auth.requestMatchers(HttpMethod.GET, "/api/v1/community/posts", "/api/v1/community/posts/**").permitAll()

                // 🤝 PawHelp & Callback
                auth.requestMatchers("/api/v1/pawhelp/campaigns", "/api/v1/pawhelp/campaigns/**").authenticated()
                auth.requestMatchers(HttpMethod.POST, "/api/v1/callback/midtrans").permitAll()

                // ==========================================
                // ⚙️ ADMIN CONTROL PLANE ENGINE
                // ==========================================
                val adminRoles = arrayOf("ADMIN", "ROLE_ADMIN", "admin", "SUPERADMIN", "ROLE_SUPERADMIN", "superadmin")
                auth.requestMatchers("/api/v1/admin/audit/**").hasAnyAuthority(*adminRoles)
                auth.requestMatchers("/api/v1/admin/**").hasAnyAuthority(*adminRoles)
                auth.requestMatchers("/api/v1/admin/users", "/api/v1/admin/users/**").hasAnyAuthority(*adminRoles)

                auth.anyRequest().authenticated()
            }
            .addFilterBefore(rateLimitFilter, UsernamePasswordAuthenticationFilter::class.java)
            .addFilterBefore(jwtAuthenticationFilter, UsernamePasswordAuthenticationFilter::class.java)

        return http.build()
    }

    @Bean
    fun corsFilter(): CorsFilter {
        val source = UrlBasedCorsConfigurationSource()
        val config = CorsConfiguration()
        config.allowCredentials = true
        config.allowedOriginPatterns = listOf("*")
        config.allowedHeaders = listOf("*")
        config.allowedMethods = listOf("GET", "POST", "PUT", "DELETE", "OPTIONS", "PATCH")
        source.registerCorsConfiguration("/**", config)
        return CorsFilter(source)
    }
}
