package com.animaunity.animaunity.service

import com.animaunity.animaunity.model.User
import com.animaunity.animaunity.repository.UserRepository
import org.junit.jupiter.api.Assertions.assertEquals
import org.junit.jupiter.api.Test
import org.mockito.Mockito
import org.springframework.security.crypto.password.PasswordEncoder
import java.util.Optional
import java.util.UUID

class AuthServiceAvatarTest {

    private fun createService(repository: UserRepository): AuthService =
        AuthService(
            repository,
            Mockito.mock(JwtService::class.java),
            Mockito.mock(PasswordEncoder::class.java),
            Mockito.mock(RefreshTokenService::class.java),
            Mockito.mock(MfaService::class.java),
            Mockito.mock(AuditService::class.java),
            Mockito.mock(SessionManagementService::class.java),
            Mockito.mock(EmailVerificationService::class.java)
        )

    @Test
    fun `getCurrentUser should prefer canonical avatar URL`() {
        val userId = UUID.randomUUID()
        val canonicalUrl = "https://cdn.example.com/avatar-new.webp"
        val legacyUrl = "https://cdn.example.com/avatar-old.jpg"
        val user = User(
            id = userId,
            email = "avatar-test@example.com",
            avatarUrl = canonicalUrl,
            profilePhotoPath = legacyUrl
        )
        val repository = Mockito.mock(UserRepository::class.java)

        Mockito.`when`(repository.findById(userId))
            .thenReturn(Optional.of(user))

        val result = createService(repository).getCurrentUser(userId).getOrThrow()

        assertEquals(canonicalUrl, result.avatarUrl)
    }

    @Test
    fun `getCurrentUser should fall back to legacy profile photo`() {
        val userId = UUID.randomUUID()
        val legacyUrl = "https://cdn.example.com/avatar-legacy.jpg"
        val user = User(
            id = userId,
            email = "avatar-test@example.com",
            avatarUrl = null,
            profilePhotoPath = legacyUrl
        )
        val repository = Mockito.mock(UserRepository::class.java)

        Mockito.`when`(repository.findById(userId))
            .thenReturn(Optional.of(user))

        val result = createService(repository).getCurrentUser(userId).getOrThrow()

        assertEquals(legacyUrl, result.avatarUrl)
    }
}
