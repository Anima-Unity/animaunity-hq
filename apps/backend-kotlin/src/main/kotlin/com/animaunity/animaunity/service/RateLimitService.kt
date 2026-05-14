package com.animaunity.animaunity.service

import org.springframework.beans.factory.annotation.Value
import org.springframework.stereotype.Service
import java.time.LocalDateTime
import java.util.concurrent.ConcurrentHashMap
import java.util.concurrent.atomic.AtomicInteger

@Service
class RateLimitService {

    @Value("\${security.rate-limit.requests-per-minute:60}")
    private val requestsPerMinute: Int = 60

    @Value("\${security.rate-limit.burst-capacity:10}")
    private val burstCapacity: Int = 10

    // In-memory storage for rate limiting (for production, use Redis)
    private val requestCounts = ConcurrentHashMap<String, RateLimitInfo>()

    companion object {
        private const val WINDOW_SIZE_SECONDS = 60
    }

    class RateLimitInfo {
        var count = AtomicInteger(0)
        var windowStart: LocalDateTime = LocalDateTime.now()
    }

    data class RateLimitResult(
        val allowed: Boolean,
        val remaining: Int,
        val resetSeconds: Long,
        val retryAfterSeconds: Long? = null
    )

    /**
     * Check if request is allowed for given key (IP address or user ID)
     * @param key Identifier (IP address or user ID)
     * @return RateLimitInfo with current count
     */
    fun checkRateLimit(key: String): RateLimitInfo {
        val now = LocalDateTime.now()
        val info = requestCounts.getOrPut(key) { RateLimitInfo() }

        // Reset counter if window expired
        val secondsSinceStart = java.time.Duration.between(info.windowStart, now).seconds
        if (secondsSinceStart >= WINDOW_SIZE_SECONDS) {
            info.count.set(0)
            info.windowStart = now
        }

        return info
    }

    /**
     * Try to consume a request slot
     * @param key Identifier (IP address or user ID)
     * @return RateLimitResult with allowed status
     */
    fun tryConsume(key: String): RateLimitResult {
        val info = checkRateLimit(key)
        val currentCount = info.count.incrementAndGet()
        val remaining = requestsPerMinute - currentCount

        val now = LocalDateTime.now()
        val resetSeconds = WINDOW_SIZE_SECONDS - java.time.Duration.between(info.windowStart, now).seconds

        return if (currentCount <= requestsPerMinute) {
            RateLimitResult(
                allowed = true,
                remaining = maxOf(0, remaining),
                resetSeconds = resetSeconds
            )
        } else {
            // Decrement since we counted but don't allow
            info.count.decrementAndGet()
            RateLimitResult(
                allowed = false,
                remaining = 0,
                resetSeconds = resetSeconds,
                retryAfterSeconds = resetSeconds
            )
        }
    }

    /**
     * Get current count for a key (without consuming)
     */
    fun getCurrentCount(key: String): Int {
        val info = checkRateLimit(key)
        return info.count.get()
    }

    /**
     * Get remaining requests for a key
     */
    fun getRemainingRequests(key: String): Int {
        val count = getCurrentCount(key)
        return maxOf(0, requestsPerMinute - count)
    }

    /**
     * Clean up expired entries (call periodically)
     */
    fun cleanup() {
        val now = LocalDateTime.now()
        val expiredKeys = requestCounts.entries.filter { (_, info) ->
            java.time.Duration.between(info.windowStart, now).seconds >= WINDOW_SIZE_SECONDS * 2
        }.map { it.key }

        expiredKeys.forEach { requestCounts.remove(it) }
    }

    /**
     * Reset rate limit for a key (e.g., after successful action)
     */
    fun reset(key: String) {
        requestCounts.remove(key)
    }
}