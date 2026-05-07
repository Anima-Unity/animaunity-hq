package com.animaunity.animaunity.controller

import com.animaunity.animaunity.config.JwtUtil
import com.animaunity.animaunity.dto.*
import com.animaunity.animaunity.model.User
import com.animaunity.animaunity.repository.UserRepository
import jakarta.validation.Valid
import org.springframework.http.HttpStatus
import org.springframework.http.ResponseEntity
import org.springframework.security.crypto.password.PasswordEncoder
import org.springframework.web.bind.annotation.*
import java.security.MessageDigest

@RestController
@RequestMapping("/api/v1/auth")
class AuthController(
    private val userRepository: UserRepository,
    private val passwordEncoder: PasswordEncoder,
    private val jwtUtil: JwtUtil
) {
    
    /**
     * Handle an incoming API registration request.
     * Same validation & logic as Laravel RegisterController.
     */
    @PostMapping("/register")
    fun register(@Valid @RequestBody request: RegisterRequest): ResponseEntity<AuthResponse> {
        // Validate password confirmation
        if (request.password != request.password_confirmation) {
            return ResponseEntity.badRequest().body(
                AuthResponse(
                    success = false,
                    message = "Password dan konfirmasi tidak cocok"
                )
            )
        }
        
        // Check if email exists
        if (userRepository.existsByEmail(request.email.lowercase())) {
            return ResponseEntity.badRequest().body(
                AuthResponse(
                    success = false,
                    message = "The email has already been taken.",
                    errors = mapOf("email" to listOf("Email sudah terdaftar"))
                )
            )
        }
        
        // Create user
        val user = User(
            name = request.name,
            email = request.email.lowercase(),
            password = passwordEncoder.encode(request.password),
            role = "user"
        )
        
        val savedUser = userRepository.save(user)
        
        // Generate token
        val token = jwtUtil.generateToken(savedUser.id, savedUser.email)
        
        return ResponseEntity.status(HttpStatus.CREATED).body(
            AuthResponse(
                success = true,
                message = "Registration successful",
                token = token,
                user = UserDto(
                    id = savedUser.id,
                    name = savedUser.name,
                    email = savedUser.email,
                    role = savedUser.role
                ),
                data = AuthData(needsVerification = true)
            )
        )
    }
    
    /**
     * Handle an incoming API authentication request.
     * Same logic as Laravel LoginController.
     */
    @PostMapping("/login")
    fun login(@Valid @RequestBody request: LoginRequest): ResponseEntity<AuthResponse> {
        val user = userRepository.findByEmail(request.email.lowercase())
        
        // Check if user exists and password matches
        if (user == null || !passwordEncoder.matches(request.password, user.password)) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(
                AuthResponse(
                    success = false,
                    message = "These credentials do not match our records.",
                    errors = mapOf("email" to listOf("Email atau password salah"))
                )
            )
        }
        
        // Check if email is verified
        if (!user.hasVerifiedEmail()) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN).body(
                AuthResponse(
                    success = false,
                    message = "Email belum terverifikasi",
                    data = AuthData(
                        needsVerification = true,
                        user = UserDto(
                            id = user.id,
                            name = user.name,
                            email = user.email,
                            role = user.role
                        )
                    )
                )
            )
        }
        
        val token = jwtUtil.generateToken(user.id, user.email)
        
        return ResponseEntity.ok(
            AuthResponse(
                success = true,
                message = "Login successful",
                token = token,
                user = UserDto(
                    id = user.id,
                    name = user.name,
                    email = user.email,
                    role = user.role
                )
            )
        )
    }
    
    /**
     * Logout - JWT is stateless, just return success.
     */
    @PostMapping("/logout")
    fun logout(): ResponseEntity<AuthResponse> {
        return ResponseEntity.ok(
            AuthResponse(
                success = true,
                message = "Logout successful"
            )
        )
    }
    
    /**
     * Verify email via POST (without signed URL).
     * Same logic as Laravel VerifyEmailController::verify()
     */
    @PostMapping("/verify-email")
    fun verifyEmail(@Valid @RequestBody request: VerifyEmailRequest): ResponseEntity<AuthResponse> {
        val user = userRepository.findById(request.id).orElse(null)
        
        if (user == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(
                AuthResponse(
                    success = false,
                    message = "User tidak ditemukan",
                    errors = mapOf("user" to listOf("User dengan ID tersebut tidak ditemukan"))
                )
            )
        }
        
        // Verify hash matches
        val expectedHash = sha1(user.email)
        if (request.hash != expectedHash) {
            return ResponseEntity.status(HttpStatus.UNPROCESSABLE_ENTITY).body(
                AuthResponse(
                    success = false,
                    message = "Invalid verification token",
                    errors = mapOf("verification" to listOf("Token verifikasi tidak valid"))
                )
            )
        }
        
        // Check if already verified
        if (user.hasVerifiedEmail()) {
            return ResponseEntity.ok(
                AuthResponse(
                    success = true,
                    message = "Email sudah terverifikasi sebelumnya",
                    user = UserDto(
                        id = user.id,
                        name = user.name,
                        email = user.email,
                        role = user.role,
                        email_verified_at = user.emailVerifiedAt?.toString()
                    )
                )
            )
        }
        
        // Mark as verified
        user.emailVerifiedAt = java.time.Instant.now()
        userRepository.save(user)
        
        return ResponseEntity.ok(
            AuthResponse(
                success = true,
                message = "Email berhasil diverifikasi",
                user = UserDto(
                    id = user.id,
                    name = user.name,
                    email = user.email,
                    role = user.role,
                    email_verified_at = user.emailVerifiedAt?.toString()
                )
            )
        )
    }
    
    /**
     * Check verification status (public endpoint).
     * Same logic as Laravel VerifyEmailController::status()
     */
    @PostMapping("/verification-status")
    fun verificationStatus(@RequestBody request: VerificationStatusRequest): ResponseEntity<VerificationStatusResponse> {
        // Validate at least one parameter
        if (request.user_id.isNullOrEmpty() && request.email.isNullOrEmpty()) {
            return ResponseEntity.status(HttpStatus.UNPROCESSABLE_ENTITY).body(
                VerificationStatusResponse(
                    success = false,
                    message = "Parameter tidak lengkap",
                    data = null
                )
            )
        }
        
        // Find user
        val user = if (!request.user_id.isNullOrEmpty()) {
            userRepository.findById(request.user_id).orElse(null)
        } else {
            userRepository.findByEmail(request.email!!)
        }
        
        if (user == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(
                VerificationStatusResponse(
                    success = false,
                    message = "User tidak ditemukan",
                    data = null
                )
            )
        }
        
        return ResponseEntity.ok(
            VerificationStatusResponse(
                success = true,
                message = "Status verifikasi email",
                data = VerificationStatusData(
                    id = user.id,
                    email = user.email,
                    is_verified = user.hasVerifiedEmail(),
                    verified_at = user.emailVerifiedAt?.toString()
                )
            )
        )
    }
    
    /**
     * Helper function to generate SHA1 hash (same as Laravel)
     */
    private fun sha1(input: String): String {
        val digest = MessageDigest.getInstance("SHA-1")
        val hash = digest.digest(input.toByteArray())
        return hash.joinToString("") { "%02x".format(it) }
    }
}