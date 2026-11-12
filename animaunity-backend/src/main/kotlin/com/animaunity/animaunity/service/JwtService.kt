package com.animaunity.animaunity.service

import io.jsonwebtoken.*
import io.jsonwebtoken.security.Keys
import org.springframework.beans.factory.annotation.Value
import org.springframework.stereotype.Service
import java.nio.charset.StandardCharsets
import java.util.Date
import java.util.UUID

@Service
class JwtService {

    @Value("\${jwt.secret}")
    private lateinit var jwtSecret: String

    @Value("\${jwt.expiration:3600000}")
    private lateinit var jwtExpiration: String

    companion object {
        private const val DEFAULT_EXPIRATION_MILLIS = 3_600_000L
    }

    // Validate the configured HMAC secret before creating or verifying JWTs.
    private fun getSigningKey(): javax.crypto.SecretKey {
        val secret = jwtSecret.trim()

        require(secret.isNotEmpty()) {
            "JWT secret is empty. Activate the development profile or configure JWT_SECRET."
        }

        val keyBytes = secret.toByteArray(StandardCharsets.UTF_8)

        require(keyBytes.size >= 32) {
            "JWT secret must contain at least 32 UTF-8 bytes for HS256."
        }

        return Keys.hmacShaKeyFor(keyBytes)
    }

    /**
     * Resolve JWT expiration safely.
     * Empty configuration falls back to one hour.
     */
    private fun resolveExpirationMillis(): Long {
        val configured = jwtExpiration.trim()

        if (configured.isEmpty()) {
            return DEFAULT_EXPIRATION_MILLIS
        }

        val expiration = configured.toLongOrNull()
            ?: throw IllegalStateException(
                "jwt.expiration must be a positive integer in milliseconds"
            )

        require(expiration > 0) {
            "jwt.expiration must be greater than zero"
        }

        return expiration
    }

    fun generateToken(userId: UUID, email: String, role: String): String {
        val now = Date()
        val expiration = Date(now.time + resolveExpirationMillis())

        return Jwts.builder()
            .subject(userId.toString())
            .claim("email", email)
            .claim("role", role)
            .issuedAt(now)
            .expiration(expiration)
            .signWith(getSigningKey())
            .compact()
    }

    fun validateToken(token: String): Boolean {
        return try {
            extractAllClaims(token) // Cukup panggil ini, kalau gagal akan otomatis masuk catch
            true
        } catch (e: JwtException) {
            false
        } catch (e: IllegalArgumentException) {
            false
        }
    }

    // DRY (Don't Repeat Yourself) - Parse claim cukup sekali saja
    private fun extractAllClaims(token: String): Claims {
        return Jwts.parser()
            .verifyWith(getSigningKey())
            .build()
            .parseSignedClaims(token)
            .payload
    }

    fun getUserIdFromToken(token: String): UUID {
        return UUID.fromString(extractAllClaims(token).subject)
    }

    fun getEmailFromToken(token: String): String {
        return extractAllClaims(token).get("email", String::class.java)
    }

    fun getRoleFromToken(token: String): String {
        return extractAllClaims(token).get("role", String::class.java)
    }
}
