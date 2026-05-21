package com.animaunity.animaunity.service

import com.animaunity.animaunity.dto.UserDto
import com.animaunity.animaunity.model.User
import com.animaunity.animaunity.repository.UserRepository
import com.google.api.client.googleapis.auth.oauth2.GoogleIdTokenVerifier
import com.google.api.client.http.javanet.NetHttpTransport
import com.google.api.client.json.gson.GsonFactory
import org.springframework.beans.factory.annotation.Value
import org.springframework.stereotype.Service
import org.springframework.transaction.annotation.Transactional
import java.time.LocalDateTime
import java.util.Collections
import java.util.UUID

@Service
class OAuth2Service(
    private val userRepository: UserRepository,
    private val jwtService: JwtService,
    private val refreshTokenService: RefreshTokenService,
    private val auditService: AuditService
) {

@Value("\${google.client.id}")
private lateinit var googleClientId: String


    /**
     * Process OAuth2 login strictly via ID Token verification (API / Mobile friendly)
     */
    @Transactional
    fun processOAuth2Login(provider: String, idTokenString: String): Result<OAuth2LoginResult> {
        return try {
            if (provider.lowercase() != "google") {
                return Result.failure(Exception("Currently only Google OAuth2 is supported via API"))
            }

            if (googleClientId.isBlank()) {
                return Result.failure(Exception("Google Client ID is not configured on the server"))
            }

            // 1. Verifikasi ID Token ke server Google
            val verifier = GoogleIdTokenVerifier.Builder(NetHttpTransport(), GsonFactory.getDefaultInstance())
                .setAudience(Collections.singletonList(googleClientId))
                .build()

            val idToken = verifier.verify(idTokenString) 
                ?: return Result.failure(Exception("Invalid or expired Google ID token"))

            val payload = idToken.payload
            val email = payload.email ?: return Result.failure(Exception("Email not provided by Google"))
            val name = payload["name"] as String?
            val oauthId = payload.subject // Unique Google User ID

            // 2. Cari di DB atau buat User Baru otomatis
            val user = userRepository.findByEmail(email) ?: createOAuth2User(provider, email, name, oauthId)

            // 3. Terbitkan JWT Internal Anima Unity
            val token = jwtService.generateToken(user.id!!, user.email, user.role)
            val refreshToken = refreshTokenService.generateRefreshToken(user.id!!)

            // Audit log
            auditService.logLogin(user.id!!)

            Result.success(
                OAuth2LoginResult(
                    token = token,
                    refreshToken = refreshToken,
                    user = UserDto(
                        id = user.id.toString(),
                        name = user.name,
                        email = user.email,
                        role = user.role,
                        emailVerifiedAt = user.emailVerifiedAt?.toString(),
                        createdAt = user.createdAt.toString()
                    )
                )
            )
        } catch (e: Exception) {
            Result.failure(Exception("OAuth2 token verification failed: ${e.message}"))
        }
    }

    /**
     * Create new user from OAuth2 provider
     */
    @Transactional
    private fun createOAuth2User(
        provider: String,
        email: String,
        name: String?,
        oauthId: String
    ): User {
        val user = User(
            name = name ?: email.substringBefore("@"),
            email = email,
            password = "OAUTH2_${provider}_${UUID.randomUUID()}", // Random unguessable password
            role = "user",
            emailVerifiedAt = LocalDateTime.now() // OAuth2 providers inherently verify email
        )
        return userRepository.save(user)
    }

    data class OAuth2LoginResult(
        val token: String,
        val refreshToken: String,
        val user: UserDto
    )
}
