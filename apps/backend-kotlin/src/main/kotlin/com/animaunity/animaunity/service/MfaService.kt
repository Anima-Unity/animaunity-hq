package com.animaunity.animaunity.service

import com.animaunity.animaunity.model.MfaToken
import com.animaunity.animaunity.repository.MfaTokenRepository
import com.animaunity.animaunity.repository.UserRepository
import org.springframework.stereotype.Service
import org.springframework.transaction.annotation.Transactional
import java.time.LocalDateTime
import java.time.format.DateTimeFormatter
import java.util.UUID
import dev.samstevens.totp.code.CodeVerifier
import dev.samstevens.totp.code.DefaultCodeGenerator
import dev.samstevens.totp.code.DefaultCodeVerifier
import dev.samstevens.totp.time.SystemTimeProvider

@Service
class MfaService(
    private val mfaTokenRepository: MfaTokenRepository,
    private val userRepository: UserRepository,
    private val auditService: AuditService
) {

    companion object {
        private const val MFA_ISSUER = "AnimaUnity"
    }

    /**
     * Generate MFA secret for user (setup)
     * 🛡️ Ditambahkan @Transactional agar aman saat mengeksekusi operasi remove/delete di DB
     */
    @Transactional
    fun generateMfaSecret(userId: UUID): Result<MfaToken> {
        return try {
            // Delete existing MFA token if any
            mfaTokenRepository.deleteByUserId(userId)

            // Generate new secret
            val secret = generateSecret()

            // Save to database
            val mfaToken = MfaToken(
                userId = userId,
                secret = secret,
                enabled = false,
                verified = false
            )

            val saved = mfaTokenRepository.save(mfaToken)
            Result.success(saved)
        } catch (e: Exception) {
            Result.failure(e)
        }
    }

    /**
     * Verify MFA code and enable MFA
     */
    @Transactional
    fun verifyAndEnableMfa(userId: UUID, code: String): Result<MfaToken> {
        val mfaToken = mfaTokenRepository.findByUserId(userId)
            ?: return Result.failure(Exception("MFA not setup for this user"))

        if (!verifyCode(mfaToken.secret, code)) {
            return Result.failure(Exception("Invalid MFA code"))
        }

        mfaToken.enabled = true
        mfaToken.verified = true
        mfaToken.verifiedAt = LocalDateTime.now()

        // Audit log
        auditService.logMfaEnable(userId)

        val saved = mfaTokenRepository.save(mfaToken)
        return Result.success(saved)
    }

    /**
     * Verify MFA code during login
     */
    fun verifyMfaCode(userId: UUID, code: String): Boolean {
        val mfaToken = mfaTokenRepository.findByUserId(userId) ?: return true // MFA not enabled = bypass
        if (!mfaToken.isEnabled()) return true

        return verifyCode(mfaToken.secret, code)
    }

    /**
     * Disable MFA for user
     */
    @Transactional
    fun disableMfa(userId: UUID, code: String): Result<Unit> {
        val mfaToken = mfaTokenRepository.findByUserId(userId)
            ?: return Result.failure(Exception("MFA not setup for this user"))

        if (!verifyCode(mfaToken.secret, code)) {
            return Result.failure(Exception("Invalid MFA code"))
        }

        mfaTokenRepository.delete(mfaToken)

        // Audit log
        auditService.logMfaDisable(userId)

        return Result.success(Unit)
    }

    /**
     * Get MFA status for user
     */
    fun getMfaStatus(userId: UUID): Boolean {
        val mfaToken = mfaTokenRepository.findByUserId(userId)
        return mfaToken?.isEnabled() ?: false
    }

    private fun generateSecret(): String {
        // Generate random base32 secret
        val chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567"
        return (1..16).map { chars.random() }.joinToString("")
    }

    private fun verifyCode(secret: String, code: String): Boolean {
        return try {
            val codeVerifier: CodeVerifier = DefaultCodeVerifier(
                DefaultCodeGenerator(),
                SystemTimeProvider()
            )
            codeVerifier.isValidCode(secret, code)
        } catch (e: Exception) {
            false
        }
    }

    fun getCurrentTimestamp(): String {
        return LocalDateTime.now().format(DateTimeFormatter.ISO_DATE_TIME)
    }
}
