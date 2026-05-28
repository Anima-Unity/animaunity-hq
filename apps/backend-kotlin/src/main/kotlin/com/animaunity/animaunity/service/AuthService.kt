package com.animaunity.animaunity.service

import com.animaunity.animaunity.dto.*
import com.animaunity.animaunity.model.User
import com.animaunity.animaunity.repository.UserRepository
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

    // 1. PATCH: Register sekarang tidak mengembalikan Token, hanya Map pesan sukses
    fun register(request: RegisterRequest): Result<Map<String, Any>> {
        // Validate password match
        if (request.password != request.passwordConfirmation) {
            return Result.failure(Exception("Passwords do not match"))
        }

        // Check if email exists
        if (userRepository.existsByEmail(request.email)) {
            return Result.failure(Exception("Email already taken"))
        }

        // Create new user (status: belum diverifikasi)
        val user = User(
            name = request.name,
            email = request.email,
            password = passwordEncoder.encode(request.password),
            role = "user"
        )

        val savedUser = userRepository.save(user)

        // Eksekusi send email verifikasi (tanpa ngasih token login)
        emailVerificationService.sendVerificationEmail(savedUser)

        // Audit log
        auditService.logRegister(savedUser.id!!, savedUser.email)

        // HANYA KEMBALIKAN PESAN SUKSES DAN DATA USER
        return Result.success(
            mapOf(
                "message" to "Registration successful. Please check your email to verify your account.",
                "user" to UserDto(
                    id = savedUser.id.toString(),
                    name = savedUser.name,
                    email = savedUser.email,
                    role = savedUser.role,
                    emailVerifiedAt = savedUser.emailVerifiedAt?.toString(),
                    createdAt = savedUser.createdAt.toString(),
                    avatarUrl = savedUser.profilePhotoPath // 🔥 MAPPING FOTO PROFIL
                )
            )
        )
    }

    fun login(request: LoginRequest, mfaCode: String? = null): Result<AuthResponse> {
        val user = userRepository.findByEmail(request.email)
            ?: return Result.failure(Exception("Invalid credentials"))

        // 2. PATCH: TENDANG USER JIKA EMAIL BELUM DIVERIFIKASI
        if (user.emailVerifiedAt == null) {
            auditService.logFailedLogin(request.email, "Unverified email login attempt")
            return Result.failure(Exception("Email not verified. Please check your inbox or request a new verification link."))
        }

        // CEK APAKAH AKUN TERKUNCI (ACCOUNT LOCKOUT)
        if (user.lockedUntil != null && user.lockedUntil!!.isAfter(LocalDateTime.now())) {
            // Sengaja dikasih pesan spesifik biar hacker/user tau kalau dia lagi dikunci
            return Result.failure(Exception("Account is locked due to too many failed attempts. Try again later."))
        }

        if (!passwordEncoder.matches(request.password, user.password)) {
            // INCREMENT COUNTER GAGAL
            user.failedAttempts += 1
            
            // KUNCI JIKA SUDAH MENCAPAI BATAS (Misal: 5x)
            if (user.failedAttempts >= 5) {
                user.lockedUntil = LocalDateTime.now().plusMinutes(15) // Kunci selama 15 menit
                auditService.logFailedLogin(request.email, "Account locked out")
            } else {
                auditService.logFailedLogin(request.email, "Invalid password")
            }
            
            userRepository.save(user) // Save ke DB biar riwayat kegagalan tercatat
            return Result.failure(Exception("Invalid credentials"))
        }

        // BERSIHKAN NAMA BAIK (RESET COUNTER) JIKA LOGIN BERHASIL
        if (user.failedAttempts > 0 || user.lockedUntil != null) {
            user.failedAttempts = 0
            user.lockedUntil = null
            userRepository.save(user)
        }

        // Check if MFA is enabled for this user
        val mfaEnabled = mfaService.getMfaStatus(user.id!!)
        if (mfaEnabled) {
            // If MFA is enabled, code must be provided and valid
            if (mfaCode.isNullOrBlank()) {
                return Result.failure(Exception("MFA code required"))
            }
            if (!mfaService.verifyMfaCode(user.id!!, mfaCode)) {
                return Result.failure(Exception("Invalid MFA code"))
            }
        }

        val token = jwtService.generateToken(user.id!!, user.email, user.role)
        val refreshToken = refreshTokenService.generateRefreshToken(user.id!!)

        // Check session limit - auto-revoke oldest if at limit
        sessionManagementService.canCreateSession(user.id!!)

        // Audit log
        auditService.logLogin(user.id!!)

        return Result.success(
            AuthResponse(
                message = if (mfaEnabled) "Login successful with MFA" else "Login successful",
                token = token,
                refreshToken = refreshToken,
                user = UserDto(
                    id = user.id.toString(),
                    name = user.name,
                    email = user.email,
                    role = user.role,
                    emailVerifiedAt = user.emailVerifiedAt?.toString(),
                    createdAt = user.createdAt.toString(),
                    avatarUrl = user.profilePhotoPath // 🔥 MAPPING FOTO PROFIL
                )
            )
        )
    }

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
                avatarUrl = user.profilePhotoPath // 🔥 MAPPING FOTO PROFIL
            )
        )
    }

    fun getUserByEmail(email: String): Result<User> {
        val user = userRepository.findByEmail(email)
            ?: return Result.failure(Exception("User not found"))

        return Result.success(user)
    }
}
