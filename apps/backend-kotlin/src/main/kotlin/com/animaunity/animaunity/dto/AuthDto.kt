package com.animaunity.animaunity.dto

import com.fasterxml.jackson.annotation.JsonProperty
import jakarta.validation.constraints.NotBlank
import jakarta.validation.constraints.Pattern
import jakarta.validation.constraints.Size


// Register Request - support both camelCase and snake_case
data class RegisterRequest(
    @field:NotBlank(message = "Name is required")
    val name: String,

    @field:NotBlank(message = "Email is required")
    @field:Pattern(
        regexp = "^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}\$",
        message = "Invalid email format (e.g., user@example.com)"
    )
    val email: String,

    @field:NotBlank(message = "Password is required")
    @field:Size(min = 8, max = 30, message = "Password must be between 8 and 30 characters")
    @field:Pattern(
        regexp = "^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?=.*[@$!%*?&])[A-Za-z\\d@$!%*?&]{8,}$",
        message = "Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character (@$!%*?&)"
    )
    val password: String,

    @field:NotBlank(message = "Password confirmation is required")
    @field:JsonProperty("password_confirmation") // Tambahkan @field: di sini agar Jackson snake_case mapping-nya pas di level bytecode
    val passwordConfirmation: String
)


// Login Request
data class LoginRequest(
    @field:NotBlank(message = "Email is required")
    @field:Pattern(
        regexp = "^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}\$",
        message = "Invalid email format (e.g., user@example.com)"
    )
    val email: String,

    @field:NotBlank(message = "Password is required")
    val password: String,

    @JsonProperty("mfa_code")
    val mfaCode: String? = null
)

// Auth Response
data class AuthResponse(
    val message: String,
    val token: String?,
    @JsonProperty("refresh_token")
    val refreshToken: String?,
    val user: UserDto?
)

// User DTO
data class UserDto(
    val id: String,
    val name: String,
    val email: String,
    val role: String,
    @JsonProperty("email_verified_at")
    val emailVerifiedAt: String?,
    @JsonProperty("created_at")
    val createdAt: String
)

// Error Response
data class ErrorResponse(
    val message: String,
    val errors: Map<String, List<String>>? = null
)