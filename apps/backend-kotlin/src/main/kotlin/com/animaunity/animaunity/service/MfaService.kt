package com.animaunity.animaunity.service

import com.animaunity.animaunity.model.MfaResetToken
import com.animaunity.animaunity.model.MfaToken
import com.animaunity.animaunity.repository.MfaResetTokenRepository
import com.animaunity.animaunity.repository.MfaTokenRepository
import com.animaunity.animaunity.repository.UserRepository
import org.springframework.beans.factory.annotation.Value
import org.springframework.mail.SimpleMailMessage
import org.springframework.mail.javamail.JavaMailSender
import org.springframework.stereotype.Service
import org.springframework.transaction.annotation.Transactional
import java.time.LocalDateTime
import java.time.format.DateTimeFormatter
import java.util.UUID
import dev.samstevens.totp.code.CodeVerifier
import dev.samstevens.totp.code.DefaultCodeGenerator
import dev.samstevens.totp.code.DefaultCodeVerifier
import dev.samstevens.totp.time.SystemTimeProvider
import kotlin.random.Random

@Service
class MfaService(
    private val mfaTokenRepository: MfaTokenRepository,
    private val mfaResetTokenRepository: MfaResetTokenRepository,
    private val userRepository: UserRepository,
    private val mailSender: JavaMailSender,
    private val auditService: AuditService
) {

    @Value("\${app.mail.from:noreply@animaunity.com}")
    lateinit var mailFrom: String

    companion object {
        private const val MFA_ISSUER = "AnimaUnity"
        private const val RESET_TOKEN_EXPIRY_MINUTES = 10
    }

    @Transactional
    fun generateMfaSecret(userId: UUID): Result<MfaToken> {
        return try {
            mfaTokenRepository.deleteByUserId(userId)
            val secret = generateSecret()
            val mfaToken = MfaToken(userId = userId, secret = secret, enabled = false, verified = false)
            val saved = mfaTokenRepository.save(mfaToken)
            Result.success(saved)
        } catch (e: Exception) {
            Result.failure(e)
        }
    }

    @Transactional
    fun verifyAndEnableMfa(userId: UUID, code: String): Result<MfaToken> {
        val mfaToken = mfaTokenRepository.findByUserId(userId)
            ?: return Result.failure(Exception("MFA not setup for this user"))

        if (!verifyCode(mfaToken.secret, code)) return Result.failure(Exception("Invalid MFA code"))

        mfaToken.enabled = true
        mfaToken.verified = true
        mfaToken.verifiedAt = LocalDateTime.now()
        auditService.logMfaEnable(userId)

        val saved = mfaTokenRepository.save(mfaToken)
        return Result.success(saved)
    }

    fun verifyMfaCode(userId: UUID, code: String): Boolean {
        val mfaToken = mfaTokenRepository.findByUserId(userId) ?: return true
        if (!mfaToken.isEnabled()) return true
        return verifyCode(mfaToken.secret, code)
    }

    @Transactional
    fun disableMfa(userId: UUID, code: String): Result<Unit> {
        val mfaToken = mfaTokenRepository.findByUserId(userId)
            ?: return Result.failure(Exception("MFA not setup for this user"))

        if (!verifyCode(mfaToken.secret, code)) return Result.failure(Exception("Invalid MFA code"))

        mfaTokenRepository.delete(mfaToken)
        auditService.logMfaDisable(userId)
        return Result.success(Unit)
    }

    fun getMfaStatus(userId: UUID): Boolean {
        val mfaToken = mfaTokenRepository.findByUserId(userId)
        return mfaToken?.isEnabled() ?: false
    }

    // ==========================================
    // 🛡️ EMERGENCY PROTOCOL: MFA RESET VIA EMAIL
    // ==========================================

    @Transactional
    fun sendMfaResetOtp(email: String): Result<Unit> {
        // PERBAIKAN: Langsung tangkap user, karena return valuenya User? (Nullable Kotlin) bukan Optional Java
        val user = userRepository.findByEmail(email)
            ?: return Result.failure(Exception("User not found"))
            
        val userId = user.id!!

        mfaResetTokenRepository.deleteByUserId(userId)

        val otp = generateOtp()
        val resetToken = MfaResetToken(
            userId = userId,
            token = otp,
            expiresAt = LocalDateTime.now().plusMinutes(RESET_TOKEN_EXPIRY_MINUTES.toLong())
        )
        
        mfaResetTokenRepository.save(resetToken)

        println("\n========================================================")
        println(" [DEV LOG] MFA EMERGENCY RESET FOR : ${user.email}")
        println(" [DEV LOG] RESET OTP (6-DIGIT)     : $otp")
        println("========================================================\n")

        return try {
            val message = SimpleMailMessage()
            message.from = mailFrom
            message.setTo(user.email)
            message.subject = "Darurat: Reset 2FA - AnimaUnity"
            message.text = "Seseorang meminta reset perlindungan 2FA untuk akun Anda.\n\n" +
                           "Gunakan kode OTP berikut untuk melumpuhkan gembok MFA:\n\n" +
                           ">>>  $otp  <<<\n\n" +
                           "Kode ini akan hangus dalam $RESET_TOKEN_EXPIRY_MINUTES menit.\n\n" +
                           "--\nTim AnimaUnity"
            
            mailSender.send(message)
            Result.success(Unit)
        } catch (e: Exception) {
            println("\n[SMTP ERROR] Gagal mengirim email ke MailHog!")
            println("[SMTP ERROR] Pesan: ${e.message}")
            Result.success(Unit)
        }
    }

    @Transactional
    fun verifyMfaResetOtp(email: String, otpCode: String): Result<Unit> {
        // PERBAIKAN: Langsung tangkap user tanpa .orElse()
        val user = userRepository.findByEmail(email)
            ?: return Result.failure(Exception("User not found"))
            
        val userId = user.id!!

        val resetToken = mfaResetTokenRepository.findByToken(otpCode)
            ?: return Result.failure(Exception("OTP Code tidak valid atau tidak ditemukan"))

        if (resetToken.userId != userId || !resetToken.isValid()) {
            return Result.failure(Exception("OTP tidak valid atau sudah kadaluarsa"))
        }

        resetToken.used = true
        mfaResetTokenRepository.save(resetToken)

        mfaTokenRepository.deleteByUserId(userId)
        auditService.logMfaDisable(userId)

        return Result.success(Unit)
    }

    // ==========================================
    // HELPER FUNCTIONS
    // ==========================================

    private fun generateSecret(): String {
        val chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567"
        return (1..16).map { chars.random() }.joinToString("")
    }

    private fun generateOtp(): String {
        val chars = "0123456789"
        return (1..6).map { chars[Random.nextInt(chars.length)] }.joinToString("")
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
