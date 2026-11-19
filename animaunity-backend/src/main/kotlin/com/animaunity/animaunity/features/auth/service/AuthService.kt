package com.animaunity.animaunity.service

import com.animaunity.animaunity.dto.*
import com.animaunity.animaunity.model.User
import com.animaunity.animaunity.repository.UserRepository
import jakarta.servlet.http.HttpServletRequest
import org.springframework.security.crypto.password.PasswordEncoder
import org.springframework.stereotype.Service
import java.time.LocalDateTime
import java.util.UUID

@Service
class AuthService(
    private val userRepository: UserRepository,
    private val jwtService: JwtService,
    private val passwordEncoder: PasswordEncoder,
    private val refreshTokenService: RefreshTokenService,
    private val mfaService: MfaService,
    private val auditService: AuditService,
    private val sessionManagementService: SessionManagementService,
    private val emailVerificationService: EmailVerificationService
) {

    // ─────────────────────────────────────────────
    // HELPER: Resolve IP yang benar di balik proxy
    // ─────────────────────────────────────────────
    private fun getClientIp(httpRequest: HttpServletRequest): String {
        val forwarded = httpRequest.getHeader("X-Forwarded-For")
        return if (!forwarded.isNullOrBlank()) {
            forwarded.split(",").first().trim()
        } else {
            httpRequest.remoteAddr
        }
    }

    // ─────────────────────────────────────────────
    // REGISTER
    // ─────────────────────────────────────────────
    fun register(request: RegisterRequest, httpRequest: HttpServletRequest): Result<Map<String, Any>> {
        if (request.password != request.passwordConfirmation) {
            return Result.failure(Exception("Passwords do not match"))
        }

        if (userRepository.existsByEmail(request.email)) {
            return Result.failure(Exception("Email already taken"))
        }

        val user = User(
            name = request.name,
            email = request.email,
            password = passwordEncoder.encode(request.password),
            role = "user"
        )

        val savedUser = userRepository.save(user)

        emailVerificationService.sendVerificationEmail(savedUser)

        val savedUserId = savedUser.id ?: throw IllegalStateException("User ID gagal di-generate setelah registrasi")

        auditService.logRegister(
            userId = savedUserId,
            email = savedUser.email,
            ipAddress = getClientIp(httpRequest)
        )

        return Result.success(
            mapOf(
                "message" to "Registration successful. Please check your email to verify your account.",
                "user" to UserDto(
                    id = savedUserId.toString(),
                    name = savedUser.name,
                    email = savedUser.email,
                    role = savedUser.role,
                    emailVerifiedAt = savedUser.emailVerifiedAt?.toString(),
                    createdAt = savedUser.createdAt.toString(),
                    avatarUrl = savedUser.avatarUrl ?: savedUser.profilePhotoPath
                )
            )
        )
    }

    // ─────────────────────────────────────────────
    // LOGIN
    // ─────────────────────────────────────────────
    fun login(request: LoginRequest, mfaCode: String? = null, httpRequest: HttpServletRequest): Result<AuthResponse> {
        val ip = getClientIp(httpRequest)
        val ua = httpRequest.getHeader("User-Agent")

        val user = userRepository.findByEmail(request.email)
            ?: run {
                auditService.logFailedLogin(email = request.email, ipAddress = ip, reason = "Email not found")
                return Result.failure(Exception("Invalid credentials"))
            }

        val userId: UUID = user.id ?: throw IllegalStateException("User ID wajib tersedia dari database")

        if (user.deletedAt != null) {
            auditService.logFailedLogin(email = request.email, ipAddress = ip, reason = "Login attempt on deactivated account")
            return Result.failure(Exception("Your account has been deactivated. Please contact support to restore access."))
        }

        if (user.emailVerifiedAt == null) {
            auditService.logFailedLogin(email = request.email, ipAddress = ip, reason = "Unverified email login attempt")
            return Result.failure(Exception("Email not verified. Please check your inbox or request a new verification link."))
        }

        if (user.lockedUntil?.isAfter(LocalDateTime.now()) == true) {
            auditService.logFailedLogin(email = request.email, ipAddress = ip, reason = "Login attempt on locked account")
            return Result.failure(Exception("Account is locked due to too many failed attempts. Try again later."))
        }

        if (!passwordEncoder.matches(request.password, user.password)) {
            user.failedAttempts += 1
            if (user.failedAttempts >= 5) {
                user.lockedUntil = LocalDateTime.now().plusMinutes(15)
                auditService.logFailedLogin(email = request.email, ipAddress = ip, reason = "Account locked out after ${user.failedAttempts} failed attempts")
            } else {
                auditService.logFailedLogin(email = request.email, ipAddress = ip, reason = "Invalid password (attempt ${user.failedAttempts}/5)")
            }
            userRepository.save(user)
            return Result.failure(Exception("Invalid credentials"))
        }

        if (user.failedAttempts > 0 || user.lockedUntil != null) {
            user.failedAttempts = 0
            user.lockedUntil = null
            userRepository.save(user)
        }

        val mfaEnabled = mfaService.getMfaStatus(userId)
        if (mfaEnabled) {
            if (mfaCode.isNullOrBlank()) {
                auditService.logFailedLogin(email = request.email, ipAddress = ip, reason = "MFA code not provided")
                return Result.failure(Exception("MFA code required"))
            }
            if (!mfaService.verifyMfaCode(userId, mfaCode)) {
                auditService.logFailedLogin(email = request.email, ipAddress = ip, reason = "Invalid MFA code")
                return Result.failure(Exception("Invalid MFA code"))
            }
        }

        val token = jwtService.generateToken(userId, user.email, user.role)
        val refreshToken = refreshTokenService.generateRefreshToken(userId)

        sessionManagementService.canCreateSession(userId)

        auditService.logLogin(userId = userId, ipAddress = ip, userAgent = ua)

        return Result.success(
            AuthResponse(
                message = if (mfaEnabled) "Login successful with MFA" else "Login successful",
                token = token,
                refreshToken = refreshToken,
                user = UserDto(
                    id = userId.toString(),
                    name = user.name,
                    email = user.email,
                    role = user.role,
                    emailVerifiedAt = user.emailVerifiedAt?.toString(),
                    createdAt = user.createdAt.toString(),
                    avatarUrl = user.avatarUrl ?: user.profilePhotoPath
                )
            )
        )
    }

    // ─────────────────────────────────────────────
    // GET CURRENT USER
    // ─────────────────────────────────────────────
    fun getCurrentUser(userId: UUID): Result<UserDto> {
        val user = userRepository.findById(userId)
            .orElse(null)
            ?: return Result.failure(Exception("User not found"))

        return Result.success(
            UserDto(
                id = user.id.toString(),
                name = user.name,
                email = user.email,
                role = user.role,
                emailVerifiedAt = user.emailVerifiedAt?.toString(),
                createdAt = user.createdAt.toString(),
                avatarUrl = user.avatarUrl ?: user.profilePhotoPath
            )
        )
    }

    // ─────────────────────────────────────────────
    // GET USER BY EMAIL
    // ─────────────────────────────────────────────
    fun getUserByEmail(email: String): Result<User> {
        val user = userRepository.findByEmail(email)
            ?: return Result.failure(Exception("User not found"))

        return Result.success(user)
    }
}