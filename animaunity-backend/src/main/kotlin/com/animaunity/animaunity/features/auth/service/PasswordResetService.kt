package com.animaunity.animaunity.service

import com.animaunity.animaunity.model.PasswordResetToken
import com.animaunity.animaunity.model.User
import com.animaunity.animaunity.repository.PasswordResetTokenRepository
import com.animaunity.animaunity.repository.UserRepository
import org.springframework.beans.factory.annotation.Value
import org.springframework.mail.SimpleMailMessage
import org.springframework.mail.javamail.JavaMailSender
import org.springframework.security.crypto.password.PasswordEncoder
import org.springframework.stereotype.Service
import org.springframework.transaction.annotation.Transactional
import java.time.LocalDateTime
import java.time.format.DateTimeFormatter
import java.util.UUID
import kotlin.random.Random

@Service
@Transactional
class PasswordResetService(
    private val tokenRepository: PasswordResetTokenRepository,
    private val userRepository: UserRepository,
    private val mailSender: JavaMailSender,
    private val passwordEncoder: PasswordEncoder
) {

    @Value("\${app.frontend-url:https://animaunity.com}")
    lateinit var frontendUrl: String

    // Disamakan dengan EmailVerificationService agar tidak error auth SMTP
    @Value("\${app.mail.from:noreply@animaunity.com}")
    lateinit var mailFrom: String

    companion object {
        private const val TOKEN_EXPIRY_MINUTES = 15
    }

    fun generateToken(userId: UUID): String {
        // Delete existing tokens for user
        tokenRepository.deleteByUserId(userId)
        
        val token = generateSecureToken()
        val expiresAt = LocalDateTime.now().plusMinutes(TOKEN_EXPIRY_MINUTES.toLong())
        
        val resetToken = PasswordResetToken(
            token = token,
            userId = userId,
            expiresAt = expiresAt
        )
        
        tokenRepository.save(resetToken)
        
        return token
    }

    fun sendResetEmail(user: User): Result<Unit> {
        val token = generateToken(user.id!!)
        
        // 🔍 [DEV LOG] - Langsung cetak token ke konsol Termux lo
        println("\n========================================================")
        println(" [DEV LOG] PASSWORD RESET REQUEST FOR: ${user.email}")
        println(" [DEV LOG] RESET TOKEN (OTP)         : $token")
        println("========================================================\n")
        
        return try {
            val message = SimpleMailMessage()
            message.from = mailFrom
            message.setTo(user.email)
            message.subject = "Reset Password - AnimaUnity"
            message.text = buildEmailText(user.name, token)
            
            mailSender.send(message)
            println("[DEV LOG] Email OTP sukses terkirim ke MailHog!")
            Result.success(Unit)
        } catch (e: Exception) {
            // 🚨 Buka kedok error SMTP-nya di sini biar lo tau masalahnya apa
            println("\n[SMTP ERROR] Gagal mengirim email ke MailHog!")
            println("[SMTP ERROR] Pesan: ${e.message}")
            e.printStackTrace()
            println("\n")
            
            // Safe fallback: token tetap tersimpan di DB, hacker tetap dapat 200 OK
            Result.success(Unit)
        }
    }

    private fun buildEmailText(name: String, token: String): String {
        return "Halo $name,\n\n" +
            "Gunakan kode keamanan (Token) berikut untuk menyetel ulang password Anda di aplikasi:\n\n" +
            ">>>  $token  <<<\n\n" +
            "Kode ini akan expires dalam $TOKEN_EXPIRY_MINUTES menit.\n\n" +
            "Jika Anda tidak meminta reset password, abaikan email ini.\n\n" +
            "--\nTim AnimaUnity"
    }

    fun verifyToken(token: String): Result<PasswordResetToken> {
        val resetToken = tokenRepository.findByToken(token)
            ?: return Result.failure(Exception("Invalid token"))
        
        if (!resetToken.isValid()) {
            return Result.failure(Exception("Token expired or already used"))
        }
        
        return Result.success(resetToken)
    }

    fun resetPassword(token: String, newPassword: String): Result<Unit> {
        val result = verifyToken(token)
        
        return result.fold(
            onSuccess = { resetToken ->
                try {
                    val user = userRepository.findById(resetToken.userId).orElse(null)
                        ?: return Result.failure(Exception("User not found"))
                    
                    // Update password
                    user.password = passwordEncoder.encode(newPassword)
                    user.updatedAt = LocalDateTime.now()
                    userRepository.save(user)
                    
                    // Mark token as used
                    resetToken.used = true
                    tokenRepository.save(resetToken)
                    
                    // Delete all existing tokens for user
                    tokenRepository.deleteByUserId(user.id!!)
                    
                    Result.success(Unit)
                } catch (e: Exception) {
                    Result.failure(e)
                }
            },
            onFailure = { error ->
                Result.failure(error)
            }
        )
    }

    // UBAH: Dari 64 karakter alphanumeric menjadi 6 digit angka aja (OTP)
    private fun generateSecureToken(): String {
        val chars = "0123456789"
        return (1..6).map { chars[Random.nextInt(chars.length)] }.joinToString("")
    }

    fun getCurrentTimestamp(): String {
        return LocalDateTime.now().format(DateTimeFormatter.ISO_DATE_TIME)
    }
}
