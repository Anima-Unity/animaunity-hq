package com.animaunity.animaunity.service

import com.animaunity.animaunity.dto.OAuth2UserInfo
import com.animaunity.animaunity.dto.UserDto
import com.animaunity.animaunity.model.User
import com.animaunity.animaunity.repository.UserRepository
import org.springframework.beans.factory.annotation.Value
import org.springframework.stereotype.Service
import org.springframework.transaction.annotation.Transactional
import java.time.LocalDateTime
import java.util.UUID

@Service
class OAuth2Service(
    private val userRepository: UserRepository,
    private val jwtService: JwtService,
    private val refreshTokenService: RefreshTokenService,
    private val auditService: AuditService
) {

    @Value("\${spring.security.oauth2.client.registration.google.client-id:}")
    private lateinit var googleClientId: String

    /**
     * Process OAuth2 login/registration
     */
    @Transactional
    fun processOAuth2Login(
        provider: String,
        email: String?,
        name: String?,
        oauthId: String
    ): Result<OAuth2LoginResult> {
        return try {
            // Find existing user or create new one
            val user = if (email != null) {
                userRepository.findByEmail(email) ?: createOAuth2User(provider, email, name, oauthId)
            } else {
                return Result.failure(Exception("Email is required for OAuth2 login"))
            }

            // Generate tokens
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
            Result.failure(e)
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
            password = "OAUTH2_${provider}_${UUID.randomUUID()}", // Placeholder - not used
            role = "user",
            emailVerifiedAt = LocalDateTime.now() // OAuth2 providers verify email
        )
        return userRepository.save(user)
    }

    /**
     * Verify Google ID token (basic validation)
     * Note: In production, use proper token verification with Google OAuth2 API
     */
    fun verifyGoogleToken(idToken: String): Result<OAuth2UserInfo> {
        return try {
            // Basic JWT parsing - in production use proper verification
            // For now, return mock data structure
            // Actual implementation would verify with Google OAuth2 API
            
            // This is a placeholder - proper implementation requires:
            // 1. Verify JWT signature with Google's public keys
            // 2. Check audience matches our client ID
            // 3. Check expiration
            Result.failure(Exception("Google token verification requires proper setup. Use OAuth2 redirect flow instead."))
        } catch (e: Exception) {
            Result.failure(e)
        }
    }

    /**
     * Get OAuth2 login URL for redirect-based flow
     */
    fun getAuthorizationUrl(provider: String): String {
        return when (provider.lowercase()) {
            "google" -> "/oauth2/authorization/google"
            "apple" -> "/oauth2/authorization/apple"
            else -> throw IllegalArgumentException("Unsupported provider: $provider")
        }
    }

    data class OAuth2LoginResult(
        val token: String,
        val refreshToken: String,
        val user: UserDto
    )
}