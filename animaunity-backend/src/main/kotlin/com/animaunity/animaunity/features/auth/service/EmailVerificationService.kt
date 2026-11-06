package com.animaunity.animaunity.service

import com.animaunity.animaunity.model.EmailVerificationToken
import com.animaunity.animaunity.model.User
import com.animaunity.animaunity.repository.EmailVerificationTokenRepository
import com.animaunity.animaunity.repository.UserRepository
import org.springframework.beans.factory.annotation.Value
import org.springframework.mail.SimpleMailMessage
import org.springframework.mail.javamail.JavaMailSender
import org.springframework.stereotype.Service
import org.springframework.transaction.annotation.Transactional
import java.time.LocalDateTime
import java.time.format.DateTimeFormatter
import java.util.UUID
import kotlin.random.Random

@Service
class EmailVerificationService(
    private val tokenRepository: EmailVerificationTokenRepository,
    private val userRepository: UserRepository,
    private val mailSender: JavaMailSender
) {

    // URL Backend lo (default ke localhost:8080 kalau di application.yml belum diset)
    @Value("\${app.backend-url:http://localhost:8080}")
    lateinit var backendUrl: String

    @Value("\${app.mail.from:noreply@animaunity.com}")
    lateinit var mailFrom: String


    companion object {
        private const val TOKEN_EXPIRY_MINUTES = 60
    }

    @Transactional
    fun generateToken(userId: UUID): String {
        // Harus transaksional karena ada operasi delete
        tokenRepository.deleteByUserId(userId)
        
        val token = generateSecureToken()
        val expiresAt = LocalDateTime.now().plusMinutes(TOKEN_EXPIRY_MINUTES.toLong())
        
        val verificationToken = EmailVerificationToken(
            token = token,
            userId = userId,
            expiresAt = expiresAt
        )
        
        tokenRepository.save(verificationToken)
        
        return token
    }

    @Transactional
    fun sendVerificationEmail(user: User): Result<Unit> {
        return try {
            val token = generateToken(user.id!!)
            
            // UBAH DI SINI: URL sekarang mengarah ke endpoint GET di Spring Boot lo
            val verificationUrl = "$backendUrl/api/v1/auth/email/verify-link?token=$token"
            
            // 🔍 [DEV LOG] - Untuk testing di Termux (Bypass SMTP / Intip Token)
            println("\n========================================================")
            println(" [DEV LOG] NEW USER REGISTERED: ${user.email}")
            println(" [DEV LOG] VERIFICATION TOKEN : $token")
            println(" [DEV LOG] URL TARGET         : $verificationUrl")
            println("========================================================\n")
            
            val message = SimpleMailMessage()
            message.from = mailFrom
            message.setTo(user.email)
            message.subject = "Verifikasi Email - AnimaUnity"
            message.text = buildEmailText(user.name, verificationUrl)
            
            mailSender.send(message)
            Result.success(Unit)
        } catch (e: Exception) {
            // Safe Fallback: Kalau SMTP mati, registrasi user tetap sukses di DB.
            println("\n[SMTP WARNING] Gagal mengirim email ke ${user.email}. Error: ${e.message}")
            println("[SMTP WARNING] Token tetap digenerate. Gunakan DEV LOG di atas untuk verifikasi manual.\n")
            Result.success(Unit) 
        }
    }

    private fun buildEmailText(name: String, url: String): String {
        return "Halo $name,\n\n" +
            "Klik tautan berikut untuk verifikasi email Anda:\n" +
            "$url\n\n" +
            "Tautan ini akan expires dalam $TOKEN_EXPIRY_MINUTES menit.\n\n" +
            "--\nTim AnimaUnity"
    }

    fun verifyToken(token: String): Result<EmailVerificationToken> {
        val verificationToken = tokenRepository.findByToken(token)
            ?: return Result.failure(Exception("Invalid token"))
        
        if (!verificationToken.isValid()) {
            return Result.failure(Exception("Token expired or already used"))
        }
        
        return Result.success(verificationToken)
    }

    @Transactional
    fun markEmailAsVerified(userId: UUID) {
        val user = userRepository.findById(userId).orElse(null)
        user?.let {
            it.emailVerifiedAt = LocalDateTime.now()
            userRepository.save(it)
        }
        
        val token = tokenRepository.findByUserId(userId)
        token?.let {
            it.used = true
            tokenRepository.save(it)
        }
    }

    private fun generateSecureToken(): String {
        val chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789"
        return (1..64).map { chars[Random.nextInt(chars.length)] }.joinToString("")
    }

    fun getCurrentTimestamp(): String {
        return LocalDateTime.now().format(DateTimeFormatter.ISO_DATE_TIME)
    }
}
