package com.animaunity.animaunity.features.auth.service

import com.animaunity.animaunity.dto.UserDto
import com.animaunity.animaunity.model.User
import com.animaunity.animaunity.model.UserOAuthProvider
import com.animaunity.animaunity.repository.UserOAuthProviderRepository
import com.animaunity.animaunity.repository.UserRepository
import com.animaunity.animaunity.service.AuditService
import com.animaunity.animaunity.service.JwtService
import com.animaunity.animaunity.service.MfaService
import com.animaunity.animaunity.service.RefreshTokenService
import com.google.api.client.googleapis.auth.oauth2.GoogleIdTokenVerifier
import com.google.api.client.http.javanet.NetHttpTransport
import com.google.api.client.json.gson.GsonFactory
import org.springframework.beans.factory.annotation.Value
import org.springframework.stereotype.Service
import org.springframework.transaction.annotation.Transactional
import java.time.LocalDateTime
import java.util.Collections
import java.util.Locale
import java.util.UUID

@Service
class OAuth2Service(
    private val userRepository: UserRepository,
    private val userOAuthProviderRepository: UserOAuthProviderRepository,
    private val jwtService: JwtService,
    private val refreshTokenService: RefreshTokenService,
    private val auditService: AuditService,
    private val mfaService: MfaService
) {

    @Value("\${google.client.id}")
    private lateinit var googleClientId: String

    /**
     * Authenticate Google identities by their immutable provider subject.
     * Email matching never links an existing account automatically.
     */
    @Transactional
    fun processOAuth2Login(
        provider: String,
        idTokenString: String,
        mfaCode: String? = null
    ): Result<OAuth2LoginResult> {
        return try {
            val normalizedProvider = provider.trim().lowercase(Locale.ROOT)
            if (normalizedProvider != "google") {
                return Result.failure(
                    Exception("Currently only Google OAuth2 is supported via API")
                )
            }

            if (googleClientId.isBlank()) {
                return Result.failure(
                    Exception("Google Client ID is not configured on the server")
                )
            }

            val verifier = GoogleIdTokenVerifier.Builder(
                NetHttpTransport(),
                GsonFactory.getDefaultInstance()
            )
                .setAudience(Collections.singletonList(googleClientId))
                .build()

            val idToken = verifier.verify(idTokenString)
                ?: return Result.failure(Exception("Invalid or expired Google ID token"))

            val payload = idToken.payload
            val providerUserId = payload.subject
                ?.takeIf { it.isNotBlank() }
                ?: return Result.failure(Exception("Google account subject is missing"))

            val email = payload.email
                ?.takeIf { it.isNotBlank() }
                ?: return Result.failure(Exception("Email not provided by Google"))

            if (payload.emailVerified != true) {
                return Result.failure(Exception("Google email is not verified"))
            }

            val name = payload["name"] as? String

            val providerIdentity = userOAuthProviderRepository
                .findByProviderAndProviderUserId(normalizedProvider, providerUserId)

            val user = if (providerIdentity != null) {
                providerIdentity.user
            } else {
                if (userRepository.findByEmail(email) != null) {
                    return Result.failure(
                        Exception(
                            "This email already belongs to an account without a linked Google identity. " +
                                "Automatic account linking is disabled."
                        )
                    )
                }

                createOAuth2User(
                    provider = normalizedProvider,
                    providerUserId = providerUserId,
                    email = email,
                    name = name
                )
            }

            val userId = user.id
                ?: throw IllegalStateException("User ID wajib tersedia setelah save")

            if (user.deletedAt != null) {
                return Result.failure(
                    Exception(
                        "Your account has been deactivated. Please contact support to restore access."
                    )
                )
            }

            if (user.lockedUntil?.isAfter(LocalDateTime.now()) == true) {
                return Result.failure(
                    Exception(
                        "Account is locked due to too many failed attempts. Try again later."
                    )
                )
            }

            val mfaEnabled = mfaService.getMfaStatus(userId)
            if (mfaEnabled) {
                if (mfaCode.isNullOrBlank()) {
                    auditService.logFailedLogin(
                        email = user.email,
                        ipAddress = null,
                        reason = "Google OAuth2 login requires MFA"
                    )
                    return Result.success(
                        OAuth2LoginResult(
                            token = null,
                            refreshToken = null,
                            user = user.toUserDto(userId),
                            mfaRequired = true
                        )
                    )
                }

                if (!mfaService.verifyMfaCode(userId, mfaCode)) {
                    auditService.logFailedLogin(
                        email = user.email,
                        ipAddress = null,
                        reason = "Invalid MFA code during Google OAuth2 login"
                    )
                    return Result.failure(Exception("Invalid MFA code"))
                }
            }

            val token = jwtService.generateToken(userId, user.email, user.role)
            val refreshToken = refreshTokenService.generateRefreshToken(userId)

            auditService.logLogin(userId)

            Result.success(
                OAuth2LoginResult(
                    token = token,
                    refreshToken = refreshToken,
                    user = user.toUserDto(userId),
                    mfaRequired = false
                )
            )
        } catch (e: Exception) {
            Result.failure(Exception("OAuth2 token verification failed: ${e.message}"))
        }
    }

    /**
     * Create a new OAuth account and persist its provider identity.
     */
    private fun createOAuth2User(
        provider: String,
        providerUserId: String,
        email: String,
        name: String?
    ): User {
        val user = userRepository.save(
            User(
                name = name ?: email.substringBefore("@"),
                email = email,
                password = null,
                role = "user",
                emailVerifiedAt = LocalDateTime.now()
            )
        )

        userOAuthProviderRepository.save(
            UserOAuthProvider(
                user = user,
                provider = provider,
                providerUserId = providerUserId
            )
        )

        return user
    }

    private fun User.toUserDto(userId: UUID) = UserDto(
        id = userId.toString(),
        name = name,
        email = email,
        role = role,
        emailVerifiedAt = emailVerifiedAt?.toString(),
        createdAt = createdAt.toString(),
        avatarUrl = avatarUrl ?: profilePhotoPath
    )

    data class OAuth2LoginResult(
        val token: String?,
        val refreshToken: String?,
        val user: UserDto,
        val mfaRequired: Boolean
    )
}
