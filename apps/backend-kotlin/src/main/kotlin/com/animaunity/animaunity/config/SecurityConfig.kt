package com.animaunity.animaunity.config

import com.animaunity.animaunity.service.JwtAuthenticationFilter
import jakarta.servlet.DispatcherType
import org.springframework.context.annotation.Bean
import org.springframework.context.annotation.Configuration
import org.springframework.http.HttpMethod
import org.springframework.security.config.annotation.web.builders.HttpSecurity
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity
import org.springframework.security.config.http.SessionCreationPolicy
import org.springframework.security.web.SecurityFilterChain
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter
import org.springframework.web.cors.CorsConfiguration
import org.springframework.web.cors.UrlBasedCorsConfigurationSource
import org.springframework.web.filter.CorsFilter

@Configuration
@EnableWebSecurity
class SecurityConfig(
    private val jwtAuthenticationFilter: JwtAuthenticationFilter,
    private val rateLimitFilter: RateLimitFilter
) {

    @Bean
    fun securityFilterChain(http: HttpSecurity): SecurityFilterChain {
        http
            .cors { }
            .csrf { it.disable() }
            .httpBasic { it.disable() }
            .formLogin { it.disable() }
            .sessionManagement { it.sessionCreationPolicy(SessionCreationPolicy.STATELESS) }
            .authorizeHttpRequests { auth ->
                // Dispatcher & Error Whitelisting
                auth.dispatcherTypeMatchers(DispatcherType.ERROR).permitAll()
                auth.requestMatchers("/error").permitAll()

                // Public Authentication Endpoints
                auth.requestMatchers(
                    "/api/v1/auth/register",
                    "/api/v1/auth/login",
                    "/api/v1/auth/refresh",
                    "/api/v1/auth/revoke",
                    "/api/v1/auth/email/verify",
                    "/api/v1/auth/email/verify-link",
                    "/api/v1/auth/email/check",
                    "/api/v1/auth/email/resend",
                    "/api/v1/auth/password/**",
                    "/api/v1/auth/oauth2/**",
                    "/api/v1/auth/mfa/reset-request",
                    "/api/v1/auth/mfa/reset-verify"
                ).permitAll()

                auth.requestMatchers(
                    "/",
                    "/health",
                    "/actuator/**",
                    "/docs/**",
                    "/v3/api-docs/**",
                    "/swagger-ui/**"
                ).permitAll()

                auth.requestMatchers(
                    "/api/v1/auth/mfa/**",
                    "/api/v1/auth/me",
                    "/api/v1/auth/logout",
                    "/api/v1/auth/sessions/**"
                ).authenticated()

                // User profile endpoints
                auth.requestMatchers("/api/v1/users/me/**").authenticated()
                auth.requestMatchers("/api/v1/users/{id}/profile").permitAll()

                // ==========================================
                // 🛡️ MVP CORE BUSINESS MODULES SECURITY PATCH
                // ==========================================

                // TUGAS 2: Modul Shelter (Akses dasar ROLE_USER untuk mendaftar)
                auth.requestMatchers("/api/v1/shelters/register").authenticated()

                // TUGAS 3: Modul Pet & Adoption (Supply Chain)
                auth.requestMatchers(HttpMethod.GET, "/api/v1/pets").permitAll() // Katalog Terbuka Anonim
                auth.requestMatchers("/api/v1/shelter/pets").authenticated() // Diproteksi (Otoritas divalidasi di Service)
                auth.requestMatchers("/api/v1/pets/{id}/adopt").authenticated() // Mengajukan lamaran wajib login

                // TUGAS 4: Modul Finansial & Donasi (PawHelp)
                auth.requestMatchers("/api/v1/pawhelp/campaigns", "/api/v1/pawhelp/campaigns/**").authenticated()
                auth.requestMatchers(HttpMethod.POST, "/api/v1/callback/midtrans").permitAll() // Webhook Bypass JWT (Diproteksi SHA512 internal)

                // TUGAS 5: Admin Control Plane Engine (Lockdown ketat ROLE_ADMIN)
                auth.requestMatchers("/api/v1/admin/**").hasAnyAuthority("ADMIN", "ROLE_ADMIN", "admin")
                auth.requestMatchers("/api/v1/admin/users", "/api/v1/admin/users/**").hasAnyAuthority("ADMIN", "ROLE_ADMIN", "admin")
                auth.requestMatchers("/api/v1/admin/audit/**").authenticated()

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
