package com.animaunity.animaunity.config

import org.springframework.context.annotation.Bean
import org.springframework.context.annotation.Configuration
import org.springframework.data.domain.AuditorAware
import org.springframework.security.core.context.SecurityContextHolder
import java.util.*

@Configuration
class AuditConfig {
    @Bean
    fun auditorProvider(): AuditorAware<String> {
        return AuditorAware {
            val auth = SecurityContextHolder.getContext().authentication
            if (auth == null || !auth.isAuthenticated || auth.name == "anonymousUser") {
                Optional.of("SYSTEM")
            } else {
                Optional.of(auth.name) // ID Admin yang sedang login
            }
        }
    }
}
