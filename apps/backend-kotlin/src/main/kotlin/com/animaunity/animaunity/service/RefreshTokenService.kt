package com.animaunity.animaunity.service

import com.animaunity.animaunity.dto.UserDto
import com.animaunity.animaunity.model.RefreshToken
import com.animaunity.animaunity.model.User
import com.animaunity.animaunity.repository.RefreshTokenRepository
import com.animaunity.animaunity.repository.UserRepository
import org.springframework.beans.factory.annotation.Value
import org.springframework.stereotype.Service
import org.springframework.transaction.annotation.Transactional
import java.time.LocalDateTime
import java.time.format.DateTimeFormatter
import java.util.UUID
import kotlin.random.Random

@Service
class RefreshTokenService(
    private val refreshTokenRepository: RefreshTokenRepository,
    private val userRepository: UserRepository,
    private val jwtService: JwtService
) {

    @Value("\${security.jwt.refresh-expiration:604800000}")
    private val refreshTokenExpiration: Long = 7 * 24 * 60 * 60 * 1000 // 7 days in ms

    @Value("\${security.jwt.max-refresh-tokens:5}")
    private val maxRefreshTokensPerUser: Int = 5

    companion object {
        private const val REFRESH_TOKEN_LENGTH = 64
    }

    /**
     * Generate a new refresh token for user
     */
    fun generateRefreshToken(userId: UUID): String {
        // Clean up old tokens if exceeds max
        cleanupOldTokens(userId)
        
        val token = generateSecureToken()
        val expiresAt = LocalDateTime.now().plusNanos(refreshTokenExpiration * 1_000_000)
        
        val refreshToken = RefreshToken(
            token = token,
            userId = userId,
            expiresAt = expiresAt
        )
        
        refreshTokenRepository.save(refreshToken)
        
        return token
    }

    fun findByToken(token: String): RefreshToken? {
        return refreshTokenRepository.findByToken(token)
    }

    /**
     * Refresh access token using refresh token
     * Implements token rotation: old token is revoked, new token is issued
     */
    @Transactional
    fun refreshAccessToken(refreshTokenString: String): Result<Pair<String, String>> {
        val refreshToken = refreshTokenRepository.findByToken(refreshTokenString)
            ?: return Result.failure(Exception("Invalid refresh token"))
        
        if (!refreshToken.isValid()) {
            return Result.failure(Exception("Refresh token expired or revoked"))
        }
        
        val user = userRepository.findById(refreshToken.userId).orElse(null)
            ?: return Result.failure(Exception("User not found"))
        
        // Revoke old token (rotation)
        refreshToken.revoked = true
        refreshTokenRepository.save(refreshToken)
        
        // Generate new access token
        val newAccessToken = jwtService.generateToken(user.id!!, user.email, user.role)
        
        // Generate new refresh token
        val newRefreshToken = generateRefreshToken(user.id!!)
        
        return Result.success(Pair(newAccessToken, newRefreshToken))
    }

    /**
     * Get active refresh tokens for user
     */
    fun getActiveRefreshTokens(userId: UUID): List<RefreshToken> {
        return refreshTokenRepository.findByUserId(userId)
            .filter { it.isValid() }
    }

    /**
     * Revoke all refresh tokens for user (logout from all devices)
     */
    @Transactional
    fun revokeAllUserTokens(userId: UUID) {
        refreshTokenRepository.findByUserId(userId).forEach { token ->
            token.revoked = true
            refreshTokenRepository.save(token)
        }
    }

    /**
     * Revoke specific refresh token
     */
    @Transactional
    fun revokeToken(refreshTokenString: String): Result<Unit> {
        val refreshToken = refreshTokenRepository.findByToken(refreshTokenString)
            ?: return Result.failure(Exception("Invalid refresh token"))
        
        refreshToken.revoked = true
        refreshTokenRepository.save(refreshToken)
        
        return Result.success(Unit)
    }

    /**
     * Cleanup old/expired tokens (call periodically)
     */
    fun cleanupExpiredTokens() {
        val now = LocalDateTime.now()
        refreshTokenRepository.deleteByExpiresAtBefore(now)
    }

    /**
     * Clean up old tokens if exceeds max allowed
     */
    private fun cleanupOldTokens(userId: UUID) {
        val activeTokens = refreshTokenRepository.findByUserId(userId)
            .filter { it.isValid() }
            .sortedByDescending { it.createdAt }
        
        if (activeTokens.size >= maxRefreshTokensPerUser) {
            // Revoke oldest tokens to make room for new one
            val tokensToRevoke = activeTokens.drop(maxRefreshTokensPerUser - 1)
            tokensToRevoke.forEach { token ->
                token.revoked = true
                refreshTokenRepository.save(token)
            }
        }
    }

    private fun generateSecureToken(): String {
        val chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789"
        return (1..REFRESH_TOKEN_LENGTH).map { chars[Random.nextInt(chars.length)] }.joinToString("")
    }

    fun getCurrentTimestamp(): String {
        return LocalDateTime.now().format(DateTimeFormatter.ISO_DATE_TIME)
    }
}