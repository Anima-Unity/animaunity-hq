package com.animaunity.animaunity.config

import com.animaunity.animaunity.service.JwtAuthenticationFilter
import org.springframework.context.annotation.Bean
import org.springframework.context.annotation.Configuration
import org.springframework.security.config.annotation.web.builders.HttpSecurity
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity
import org.springframework.security.config.http.SessionCreationPolicy
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder
import org.springframework.security.crypto.password.PasswordEncoder
import org.springframework.context.annotation.Primary
import org.springframework.security.web.SecurityFilterChain
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter

@Configuration
@EnableWebSecurity
class SecurityConfig(
    private val jwtAuthenticationFilter: JwtAuthenticationFilter,
    private val rateLimitFilter: RateLimitFilter
) {

    @Bean
    fun securityFilterChain(http: HttpSecurity): SecurityFilterChain {
        http
            .csrf { it.disable() }
            .httpBasic { it.disable() }
            .formLogin { it.disable() }
            .sessionManagement { it.sessionCreationPolicy(SessionCreationPolicy.STATELESS) }
            .authorizeHttpRequests { auth ->
    auth
        .requestMatchers("/api/v1/auth/register").permitAll()
        .requestMatchers("/api/v1/auth/login").permitAll()
        .requestMatchers("/api/v1/auth/refresh").permitAll()
        .requestMatchers("/api/v1/auth/revoke").permitAll()
        .requestMatchers("/api/v1/auth/mfa/**").authenticated()
        .requestMatchers("/api/v1/auth/me").authenticated()
        .requestMatchers("/api/v1/auth/logout").authenticated()
        .requestMatchers("/actuator/**").permitAll()
        .requestMatchers("/").permitAll()
        .requestMatchers("/health").permitAll()
        .requestMatchers("/docs").permitAll()
        .requestMatchers("/docs/**").permitAll()
        .requestMatchers("/v3/api-docs/**").permitAll()
        .anyRequest().authenticated()
}
            .addFilterBefore(rateLimitFilter, UsernamePasswordAuthenticationFilter::class.java)
            .addFilterBefore(jwtAuthenticationFilter, UsernamePasswordAuthenticationFilter::class.java)

        return http.build()
    }
}