package com.animaunity.animaunity.dto

import jakarta.validation.constraints.Email
import jakarta.validation.constraints.NotBlank
import jakarta.validation.constraints.Size

// Register Request
data class RegisterRequest(
    @NotBlank(message = "Nama wajib diisi")
    @Size(min = 1, max = 255, message = "Nama harus antara 1-255 karakter")
    val name: String,
    
    @NotBlank(message = "Email wajib diisi")
    @Email(message = "Format email tidak valid")
    val email: String,
    
    @NotBlank(message = "Password wajib diisi")
    val password: String,
    
    @NotBlank(message = "Konfirmasi password wajib diisi")
    val password_confirmation: String
)

// Login Request
data class LoginRequest(
    @NotBlank(message = "Email wajib diisi")
    @Email(message = "Format email tidak valid")
    val email: String,
    
    @NotBlank(message = "Password wajib diisi")
    val password: String
)

// Verify Email Request
data class VerifyEmailRequest(
    @NotBlank(message = "ID wajib diisi")
    val id: String,
    
    @NotBlank(message = "Hash wajib diisi")
    val hash: String
)

// Verification Status Request
data class VerificationStatusRequest(
    val user_id: String? = null,
    val email: String? = null
)

// Auth Response
data class AuthResponse(
    val success: Boolean = true,
    val message: String,
    val token: String? = null,
    val user: UserDto? = null,
    val data: AuthData? = null
)

data class AuthData(
    val needsVerification: Boolean = false,
    val user: UserDto? = null,
    val needs_verification: Boolean? = null
)

// User DTO
data class UserDto(
    val id: String,
    val name: String,
    val email: String,
    val role: String,
    val email_verified_at: String? = null,
    val created_at: String? = null
)

// Verification Status Response
data class VerificationStatusResponse(
    val success: Boolean,
    val message: String,
    val data: VerificationStatusData? = null
)

data class VerificationStatusData(
    val id: String,
    val email: String,
    val is_verified: Boolean,
    val verified_at: String?
)

// Error Response
data class ErrorResponse(
    val success: Boolean = false,
    val message: String,
    val errors: Map<String, List<String>>? = null
)

// Health Response
data class HealthResponse(
    val status: String,
    val message: String,
    val timestamp: Long
)