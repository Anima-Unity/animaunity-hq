package com.animaunity.controller

import com.animaunity.config.JwtUtil
import com.animaunity.dto.*
import com.animaunity.model.User
import com.animaunity.repository.UserRepository
import org.springframework.http.HttpStatus
import org.springframework.http.ResponseEntity
import org.springframework.security.crypto.password.PasswordEncoder
import org.springframework.web.bind.annotation.*
import java.time.Instant

@RestController
@RequestMapping("/api/v1/auth")
class AuthController(
    private val userRepository: UserRepository,
    private val passwordEncoder: PasswordEncoder,
    private val jwtUtil: JwtUtil
) {
    
    @PostMapping("/register")
    fun register(@RequestBody request: RegisterRequest): ResponseEntity<AuthResponse> {
        // Validate
        if (request.name.isBlank() || request.email.isBlank() || request.password.isBlank()) {
            return ResponseEntity.badRequest().body(
                AuthResponse(
                    success = false,
                    message = "Semua field wajib diisi"
                )
            )
        }
        
        if (request.password != request.passwordConfirmation) {
            return ResponseEntity.badRequest().body(
                AuthResponse(
                    success = false,
                    message = "Password dan konfirmasi tidak cocok"
                )
            )
        }
        
        if (userRepository.existsByEmail(request.email)) {
            return ResponseEntity.badRequest().body(
                AuthResponse(
                    success = false,
                    message = "Email sudah terdaftar"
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
    
    @PostMapping("/login")
    fun login(@RequestBody request: LoginRequest): ResponseEntity<AuthResponse> {
        val user = userRepository.findByEmail(request.email.lowercase())
        
        if (user == null || !passwordEncoder.matches(request.password, user.password)) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(
                AuthResponse(
                    success = false,
                    message = "Email atau password salah"
                )
            )
        }
        
        // Check if email verified
        if (!user.hasVerifiedEmail()) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN).body(
                AuthResponse(
                    success = false,
                    message = "Email belum terverifikasi",
                    data = AuthData(needsVerification = true)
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
    
    @PostMapping("/logout")
    fun logout(): ResponseEntity<AuthResponse> {
        // JWT is stateless - just tell client to delete token
        return ResponseEntity.ok(
            AuthResponse(
                success = true,
                message = "Logout successful"
            )
        )
    }
}