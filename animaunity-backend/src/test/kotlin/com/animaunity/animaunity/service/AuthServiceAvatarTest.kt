package com.animaunity.animaunity.service

import com.animaunity.animaunity.dto.LoginRequest
import com.animaunity.animaunity.dto.RegisterRequest
import com.animaunity.animaunity.dto.UserDto
import com.animaunity.animaunity.model.User
import com.animaunity.animaunity.repository.UserRepository
import jakarta.servlet.http.HttpServletRequest
import org.junit.jupiter.api.Assertions.assertEquals
import org.junit.jupiter.api.Test
import org.mockito.Mockito
import org.springframework.security.crypto.password.PasswordEncoder
import java.time.LocalDateTime
import java.util.Optional
import java.util.UUID

class AuthServiceAvatarTest {

    private data class Fixture(
        val service: AuthService,
        val repository: UserRepository,
        val jwtService: JwtService,
        val passwordEncoder: PasswordEncoder,
        val refreshTokenService: RefreshTokenService,
        val mfaService: MfaService,
        val sessionManagementService: SessionManagementService
    )

    private fun createFixture(): Fixture {
        val repository = Mockito.mock(UserRepository::class.java)
        val jwtService = Mockito.mock(JwtService::class.java)
        val passwordEncoder = Mockito.mock(PasswordEncoder::class.java)
        val refreshTokenService = Mockito.mock(RefreshTokenService::class.java)
        val mfaService = Mockito.mock(MfaService::class.java)
        val auditService = Mockito.mock(AuditService::class.java)
        val sessionManagementService =
            Mockito.mock(SessionManagementService::class.java)
        val emailVerificationService =
            Mockito.mock(EmailVerificationService::class.java)

        return Fixture(
            AuthService(
                repository,
                jwtService,
                passwordEncoder,
                refreshTokenService,
                mfaService,
                auditService,
                sessionManagementService,
                emailVerificationService
            ),
            repository,
            jwtService,
            passwordEncoder,
            refreshTokenService,
            mfaService,
            sessionManagementService
        )
    }

    private fun createRequest(): HttpServletRequest {
        val request = Mockito.mock(HttpServletRequest::class.java)
        Mockito.`when`(request.remoteAddr).thenReturn("127.0.0.1")
        return request
    }

    private fun createUser(
        userId: UUID = UUID.randomUUID(),
        canonicalUrl: String? = null,
        legacyUrl: String? = null
    ) = User(
        id = userId,
        name = "Avatar Test",
        email = "avatar-test@example.com",
        password = "encoded-password",
        emailVerifiedAt = LocalDateTime.now(),
        avatarUrl = canonicalUrl,
        profilePhotoPath = legacyUrl
    )

    private fun register(
        fixture: Fixture,
        savedUser: User
    ): UserDto {
        Mockito.`when`(fixture.repository.existsByEmail(savedUser.email))
            .thenReturn(false)
        Mockito.`when`(fixture.passwordEncoder.encode("Password123!"))
            .thenReturn("encoded-password")
        Mockito.`when`(fixture.repository.save(Mockito.any(User::class.java)))
            .thenReturn(savedUser)

        val result = fixture.service.register(
            RegisterRequest(
                name = savedUser.name,
                email = savedUser.email,
                password = "Password123!",
                passwordConfirmation = "Password123!"
            ),
            createRequest()
        ).getOrThrow()

        return result["user"] as UserDto
    }

    private fun login(
        fixture: Fixture,
        user: User
    ): UserDto {
        val userId = requireNotNull(user.id)

        Mockito.`when`(fixture.repository.findByEmail(user.email))
            .thenReturn(user)
        Mockito.`when`(
            fixture.passwordEncoder.matches("Password123!", user.password)
        ).thenReturn(true)
        Mockito.`when`(fixture.mfaService.getMfaStatus(userId))
            .thenReturn(false)
        Mockito.`when`(
            fixture.jwtService.generateToken(userId, user.email, user.role)
        ).thenReturn("access-token")
        Mockito.`when`(
            fixture.refreshTokenService.generateRefreshToken(userId)
        ).thenReturn("refresh-token")
        Mockito.`when`(fixture.sessionManagementService.canCreateSession(userId))
            .thenReturn(true)

        return fixture.service.login(
            LoginRequest(user.email, "Password123!"),
            httpRequest = createRequest()
        ).getOrThrow().user!!
    }

    @Test
    fun `getCurrentUser should prefer canonical avatar URL`() {
        val userId = UUID.randomUUID()
        val canonicalUrl = "https://cdn.example.com/avatar-new.webp"
        val legacyUrl = "https://cdn.example.com/avatar-old.jpg"
        val user = createUser(userId, canonicalUrl, legacyUrl)
        val fixture = createFixture()

        Mockito.`when`(fixture.repository.findById(userId))
            .thenReturn(Optional.of(user))

        val result = fixture.service.getCurrentUser(userId).getOrThrow()

        assertEquals(canonicalUrl, result.avatarUrl)
    }

    @Test
    fun `getCurrentUser should fall back to legacy profile photo`() {
        val userId = UUID.randomUUID()
        val legacyUrl = "https://cdn.example.com/avatar-legacy.jpg"
        val user = createUser(userId, legacyUrl = legacyUrl)
        val fixture = createFixture()

        Mockito.`when`(fixture.repository.findById(userId))
            .thenReturn(Optional.of(user))

        val result = fixture.service.getCurrentUser(userId).getOrThrow()

        assertEquals(legacyUrl, result.avatarUrl)
    }

    @Test
    fun `register should prefer canonical avatar URL`() {
        val canonicalUrl = "https://cdn.example.com/avatar-new.webp"
        val legacyUrl = "https://cdn.example.com/avatar-old.jpg"
        val fixture = createFixture()
        val savedUser = createUser(
            canonicalUrl = canonicalUrl,
            legacyUrl = legacyUrl
        )

        val result = register(fixture, savedUser)

        assertEquals(canonicalUrl, result.avatarUrl)
    }

    @Test
    fun `register should fall back to legacy profile photo`() {
        val legacyUrl = "https://cdn.example.com/avatar-legacy.jpg"
        val fixture = createFixture()
        val savedUser = createUser(legacyUrl = legacyUrl)

        val result = register(fixture, savedUser)

        assertEquals(legacyUrl, result.avatarUrl)
    }

    @Test
    fun `login should prefer canonical avatar URL`() {
        val canonicalUrl = "https://cdn.example.com/avatar-new.webp"
        val legacyUrl = "https://cdn.example.com/avatar-old.jpg"
        val fixture = createFixture()
        val user = createUser(
            canonicalUrl = canonicalUrl,
            legacyUrl = legacyUrl
        )

        val result = login(fixture, user)

        assertEquals(canonicalUrl, result.avatarUrl)
    }

    @Test
    fun `login should fall back to legacy profile photo`() {
        val legacyUrl = "https://cdn.example.com/avatar-legacy.jpg"
        val fixture = createFixture()
        val user = createUser(legacyUrl = legacyUrl)

        val result = login(fixture, user)

        assertEquals(legacyUrl, result.avatarUrl)
    }
}
