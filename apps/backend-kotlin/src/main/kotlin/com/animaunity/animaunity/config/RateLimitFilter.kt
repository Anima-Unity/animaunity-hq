package com.animaunity.animaunity.config

import com.animaunity.animaunity.service.RateLimitService
import jakarta.servlet.FilterChain
import jakarta.servlet.http.HttpServletRequest
import jakarta.servlet.http.HttpServletResponse
import org.springframework.beans.factory.annotation.Value
import org.springframework.stereotype.Component
import org.springframework.web.filter.OncePerRequestFilter

@Component
class RateLimitFilter(
    private val rateLimitService: RateLimitService
) : OncePerRequestFilter() {

    @Value("\${security.rate-limit.enabled:true}")
    private val rateLimitEnabled: Boolean = true

    companion object {
        // Daftarkan semua endpoint sensitif yang butuh limit ekstra ketat
        private val AUTH_PATHS = listOf(
            "/api/v1/auth/login", 
            "/api/v1/auth/register", 
            "/api/v1/auth/email/resend"
        )
    }

    override fun doFilterInternal(
        request: HttpServletRequest,
        response: HttpServletResponse,
        filterChain: FilterChain
    ) {
        if (!rateLimitEnabled) {
            filterChain.doFilter(request, response)
            return
        }

        val isAuth = isAuthEndpoint(request)
        val clientIp = getClientIp(request)

        // STRATEGI PERTAHANAN KETAT:
        // Login/Register maksimal 5x per menit. API biasa maksimal 60x per menit.
        val limit = if (isAuth) 5 else 60 
        
        // Pisahkan penyimpanan memori IP supaya limit Auth tidak mengganggu limit API lain
        val cacheKey = if (isAuth) "AUTH_$clientIp" else "API_$clientIp"

        val result = rateLimitService.tryConsume(cacheKey, limit)

        // Set Headers yang bersih dan aman (Tanpa Reflection)
        response.setHeader("X-RateLimit-Limit", limit.toString())
        response.setHeader("X-RateLimit-Remaining", result.remaining.toString())
        response.setHeader("X-RateLimit-Reset", result.resetSeconds.toString())

        if (!result.allowed) {
            response.status = 429
            response.contentType = "application/json"
            response.setHeader("Retry-After", result.retryAfterSeconds?.toString() ?: "60")
            response.writer.write("""
                {
                    "type": "https://animaunity.com/errors/rate-limit-exceeded",
                    "title": "Too Many Requests",
                    "status": 429,
                    "detail": "Rate limit exceeded. Please try again later.",
                    "instance": "${request.requestURI}"
                }
            """.trimIndent())
            return
        }

        filterChain.doFilter(request, response)
    }

    private fun isAuthEndpoint(request: HttpServletRequest): Boolean {
        return AUTH_PATHS.any { request.requestURI.startsWith(it) }
    }

    private fun getClientIp(request: HttpServletRequest): String {
        val xForwardedFor = request.getHeader("X-Forwarded-For")
        if (!xForwardedFor.isNullOrEmpty()) {
            return xForwardedFor.split(",")[0].trim()
        }
        return request.remoteAddr ?: "unknown"
    }
}
