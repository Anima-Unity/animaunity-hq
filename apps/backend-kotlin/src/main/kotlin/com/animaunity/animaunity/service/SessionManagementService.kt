package com.animaunity.animaunity.service

import com.animaunity.animaunity.model.RefreshToken
import com.animaunity.animaunity.repository.RefreshTokenRepository
import com.animaunity.animaunity.repository.UserRepository
import org.springframework.beans.factory.annotation.Value
import org.springframework.stereotype.Service
import org.springframework.transaction.annotation.Transactional
import java.time.LocalDateTime
import java.util.UUID

@Service
class SessionManagementService(
    private val refreshTokenRepository: RefreshTokenRepository,
    private val userRepository: UserRepository
) {

    @Value("\${security.session.max-sessions:3}")
    private val maxSessionsPerUser: Int = 3

    companion object {
        private const val ACTION_SESSION_CREATED = "SESSION_CREATED"
        private const val ACTION_SESSION_REVOKED = "SESSION_REVOKED"
        private const val ACTION_SESSION_LIMIT_EXCEEDED = "SESSION_LIMIT_EXCEEDED"
    }

    /**
     * Get active session count for user
     */
    fun getActiveSessionCount(userId: UUID): Int {
        return refreshTokenRepository.findByUserId(userId)
            .filter { it.isValid() }
            .size
    }

    /**
     * Check if user can create new session
     * If at limit, revoke oldest session to make room
     */
    @Transactional
    fun canCreateSession(userId: UUID): Boolean {
        val activeSessions = refreshTokenRepository.findByUserId(userId)
            .filter { it.isValid() }
        
        return if (activeSessions.size >= maxSessionsPerUser) {
            // Revoke oldest session to make room
            val oldestSession = activeSessions.minByOrNull { it.createdAt }
            oldestSession?.let {
                it.revoked = true
                it.revokedAt = LocalDateTime.now()
                it.revokedReason = "Session limit exceeded - auto-revoked oldest session"
                refreshTokenRepository.save(it)
            }
            true
        } else {
            true
        }
    }

    /**
     * Get all active sessions for user
     */
    fun getActiveSessions(userId: UUID): List<SessionInfo> {
        return refreshTokenRepository.findByUserId(userId)
            .filter { it.isValid() }
            .map { token ->
                SessionInfo(
                    id = token.id.toString(),
                    userId = token.userId.toString(),
                    createdAt = token.createdAt.toString(),
                    expiresAt = token.expiresAt?.toString() ?: "N/A",
                    deviceInfo = token.deviceInfo ?: "Unknown"
                )
            }
    }

    /**
     * Revoke specific session
     */
    @Transactional
    fun revokeSession(sessionId: UUID, userId: UUID): Boolean {
        val session = refreshTokenRepository.findById(sessionId).orElse(null)
            ?: return false
        
        if (session.userId != userId) {
            return false // Cannot revoke another user's session
        }
        
        session.revoked = true
        session.revokedAt = LocalDateTime.now()
        session.revokedReason = "User initiated logout"
        refreshTokenRepository.save(session)
        
        return true
    }

    /**
     * Revoke all sessions for user (logout everywhere)
     */
    @Transactional
    fun revokeAllSessions(userId: UUID) {
        refreshTokenRepository.findByUserId(userId)
            .filter { it.isValid() }
            .forEach { token ->
                token.revoked = true
                token.revokedAt = LocalDateTime.now()
                token.revokedReason = "Logout from all devices"
                refreshTokenRepository.save(token)
            }
    }

    /**
     * Revoke all sessions except current session
     */
    @Transactional
    fun revokeOtherSessions(userId: UUID, currentSessionId: UUID) {
        refreshTokenRepository.findByUserId(userId)
            .filter { it.isValid() && it.id != currentSessionId }
            .forEach { token ->
                token.revoked = true
                token.revokedAt = LocalDateTime.now()
                token.revokedReason = "Logout from other devices"
                refreshTokenRepository.save(token)
            }
    }

    data class SessionInfo(
        val id: String,
        val userId: String,
        val createdAt: String,
        val expiresAt: String,
        val deviceInfo: String
    )
}