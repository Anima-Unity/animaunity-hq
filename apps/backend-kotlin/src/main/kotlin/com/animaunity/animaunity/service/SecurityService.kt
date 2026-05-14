package com.animaunity.animaunity.service

import com.animaunity.animaunity.model.LoginAttempt
import com.animaunity.animaunity.model.User
import com.animaunity.animaunity.repository.LoginAttemptRepository
import com.animaunity.animaunity.repository.UserRepository
import org.springframework.beans.factory.annotation.Value
import org.springframework.stereotype.Service
import java.time.LocalDateTime
import java.util.UUID

@Service
class SecurityService(
    private val loginAttemptRepository: LoginAttemptRepository,
    private val userRepository: UserRepository
) {

    @Value("\${security.login.max-attempts:5}")
    private val maxAttempts: Int = 5

    @Value("\${security.login.lockout-duration:15}")
    private val lockoutDurationMinutes: Int = 15

    @Value("\${security.login.attempt-window:15}")
    private val attemptWindowMinutes: Int = 15

    /**
     * Record a login attempt and check if account should be locked
     * @return Result.success(true) if login is allowed
     * @return Result.failure with error message if locked or too many attempts
     */
    fun recordLoginAttempt(userId: UUID, ipAddress: String, success: Boolean): Result<Boolean> {
        // Record the attempt
        val attempt = LoginAttempt(
            userId = userId,
            ipAddress = ipAddress,
            success = success
        )
        loginAttemptRepository.save(attempt)

        // If successful, allow login
        if (success) {
            return Result.success(true)
        }

        // Check failed attempts in window
        val windowStart = LocalDateTime.now().minusMinutes(attemptWindowMinutes.toLong())
        val failedCount = loginAttemptRepository.countFailedAttemptsSince(userId, windowStart)

        // Check if locked out
        val user = userRepository.findById(userId).orElse(null)
        user?.let {
            val lockedUntil = it.lockedUntil
            if (lockedUntil != null && lockedUntil.isAfter(LocalDateTime.now())) {
                val remainingMinutes = java.time.Duration.between(LocalDateTime.now(), lockedUntil).toMinutes()
                return Result.failure(Exception("Account locked. Try again in $remainingMinutes minutes"))
            }
        }

        // Check if should lock
        if (failedCount >= maxAttempts) {
            val lockUntil = LocalDateTime.now().plusMinutes(lockoutDurationMinutes.toLong())
            user?.let {
                it.lockedUntil = lockUntil
                userRepository.save(it)
            }
            return Result.failure(Exception("Too many failed attempts. Account locked for $lockoutDurationMinutes minutes"))
        }

        val remainingAttempts = maxAttempts - failedCount
        return Result.failure(Exception("Invalid credentials. $remainingAttempts attempts remaining"))
    }

    /**
     * Check if a user can attempt login (not locked out)
     */
    fun canAttemptLogin(userId: UUID): Boolean {
        val user = userRepository.findById(userId).orElse(null)
        return user?.let {
            val lockedUntil = it.lockedUntil
            lockedUntil == null || lockedUntil.isBefore(LocalDateTime.now())
        } ?: true
    }

    /**
     * Get remaining attempts before lockout
     */
    fun getRemainingAttempts(userId: UUID): Int {
        val windowStart = LocalDateTime.now().minusMinutes(attemptWindowMinutes.toLong())
        val failedCount = loginAttemptRepository.countFailedAttemptsSince(userId, windowStart)
        return maxAttempts - failedCount
    }

    /**
     * Cleanup old login attempts (call periodically)
     */
    fun cleanupOldAttempts() {
        val cutoff = LocalDateTime.now().minusDays(7)
        loginAttemptRepository.deleteByAttemptedAtBefore(cutoff)
    }

    /**
     * Unlock a user's account
     */
    fun unlockAccount(userId: UUID) {
        val user = userRepository.findById(userId).orElse(null)
        user?.let {
            it.lockedUntil = null
            userRepository.save(it)
        }
    }
}