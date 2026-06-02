package com.animaunity.animaunity.config

import com.animaunity.animaunity.service.JwtAuthenticationFilter
import jakarta.servlet.DispatcherType
import org.springframework.context.annotation.Bean
import org.springframework.context.annotation.Configuration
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
                auth
                    // Dispatcher & Error Whitelisting
                    .dispatcherTypeMatchers(DispatcherType.ERROR).permitAll()
                    .requestMatchers("/error").permitAll()
                    
                    // Public Authentication Endpoints
                    .requestMatchers(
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
                        // 🛡️ DUA ENDPOINT INI SEKARANG JADI JALUR PUBLIK
                        "/api/v1/auth/mfa/reset-request",
                        "/api/v1/auth/mfa/reset-verify"
                    ).permitAll()
                    
                    .requestMatchers(
                        "/",
                        "/health", 
                        "/actuator/**", 
                        "/docs/**", 
                        "/v3/api-docs/**", 
                        "/swagger-ui/**"
                    ).permitAll()
                    
                    .requestMatchers(
                        "/api/v1/auth/mfa/**", 
                        "/api/v1/auth/me", 
                        "/api/v1/auth/logout",
                        "/api/v1/auth/sessions/**"
                    ).authenticated()
                    
                    // User profile endpoints
                    .requestMatchers("/api/v1/users/me/**").authenticated()
                    .requestMatchers("/api/v1/users/{id}/profile").permitAll()
                    
                    // Admin endpoints
                    // 🛡️ DUA PATH FORMAT DIDAFTARKAN & FLEKSIBILITAS AUTHORITY
                    .requestMatchers("/api/v1/admin/users", "/api/v1/admin/users/**").hasAnyAuthority("ADMIN", "ROLE_ADMIN", "admin")
                    .requestMatchers("/api/v1/admin/audit/**").authenticated()
                    
                    .anyRequest().authenticated()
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
