package com.animaunity.animaunity.config

import com.animaunity.animaunity.service.RateLimitService
import jakarta.servlet.FilterChain
import jakarta.servlet.ServletException
import jakarta.servlet.http.HttpServletRequest
import jakarta.servlet.http.HttpServletResponse
import org.springframework.beans.factory.annotation.Value
import org.springframework.stereotype.Component
import org.springframework.web.filter.OncePerRequestFilter
import java.io.IOException

@Component
class RateLimitFilter(
    private val rateLimitService: RateLimitService
) : OncePerRequestFilter() {

    @Value("\${security.rate-limit.enabled:true}")
    private val rateLimitEnabled: Boolean = true

    @Value("\${security.rate-limit.public-endpoints-only:true}")
    private val publicEndpointsOnly: Boolean = true

    companion object {
        private val AUTH_PATHS = listOf("/api/v1/auth/login", "/api/v1/auth/register")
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

        // Skip rate limiting for authenticated endpoints if configured
        if (publicEndpointsOnly && isAuthEndpoint(request)) {
            filterChain.doFilter(request, response)
            return
        }

        val clientIp = getClientIp(request)
        val result = rateLimitService.tryConsume(clientIp)

        // Set rate limit headers
        response.setHeader("X-RateLimit-Limit", rateLimitService.javaClass.getDeclaredField("requestsPerMinute").let {
            it.isAccessible = true
            it.get(rateLimitService).toString()
        })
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