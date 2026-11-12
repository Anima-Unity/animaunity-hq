package com.animaunity.animaunity.service

import org.springframework.beans.factory.annotation.Value
import org.springframework.stereotype.Service
import java.time.LocalDateTime
import java.util.concurrent.ConcurrentHashMap
import java.util.concurrent.atomic.AtomicInteger

@Service
class RateLimitService(
    @Value("\${security.rate-limit.requests-per-minute:60}")
    requestsPerMinute: String
) {

    private val defaultRequestsPerMinute: Int = requestsPerMinute
        .trim()
        .let { value ->
            if (value.isEmpty()) {
                60
            } else {
                value.toIntOrNull()
                    ?.takeIf { it > 0 }
                    ?: throw IllegalArgumentException(
                        "security.rate-limit.requests-per-minute must be a positive integer"
                    )
            }
        }

    // In-memory storage for rate limiting (nanti saat ke production, bagusnya diganti Redis)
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

    fun checkRateLimit(key: String): RateLimitInfo {
        val now = LocalDateTime.now()
        val info = requestCounts.getOrPut(key) { RateLimitInfo() }

        // Reset counter jika jeda waktu 60 detiknya sudah lewat
        val secondsSinceStart = java.time.Duration.between(info.windowStart, now).seconds
        if (secondsSinceStart >= WINDOW_SIZE_SECONDS) {
            info.count.set(0)
            info.windowStart = now
        }

        return info
    }

    // Tambahkan parameter limit opsional di sini
    fun tryConsume(key: String, limit: Int = defaultRequestsPerMinute): RateLimitResult {
        val info = checkRateLimit(key)
        val currentCount = info.count.incrementAndGet()
        val remaining = limit - currentCount

        val now = LocalDateTime.now()
        val resetSeconds = WINDOW_SIZE_SECONDS - java.time.Duration.between(info.windowStart, now).seconds

        return if (currentCount <= limit) {
            RateLimitResult(
                allowed = true,
                remaining = maxOf(0, remaining),
                resetSeconds = resetSeconds
            )
        } else {
            // Jika melebihi limit, kurangi kembali hitungannya karena akses ditolak
            info.count.decrementAndGet()
            RateLimitResult(
                allowed = false,
                remaining = 0,
                resetSeconds = resetSeconds,
                retryAfterSeconds = resetSeconds
            )
        }
    }
}
