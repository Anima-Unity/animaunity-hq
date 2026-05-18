package com.animaunity.animaunity.dto

import com.fasterxml.jackson.annotation.JsonProperty
import jakarta.validation.constraints.Email
import jakarta.validation.constraints.NotBlank
import jakarta.validation.constraints.Size

// Register Request - support both camelCase and snake_case
data class RegisterRequest(
    @NotBlank(message = "Name is required")
    val name: String,

    @NotBlank(message = "Email is required")
    @Email(message = "Invalid email format")
    val email: String,

    @NotBlank(message = "Password is required")
    @Size(min = 6, message = "Password must be at least 6 characters")
    val password: String,

    @NotBlank(message = "Password confirmation is required")
    @JsonProperty("password_confirmation")
    val passwordConfirmation: String
)

// Login Request
data class LoginRequest(
    @NotBlank(message = "Email is required")
    @Email(message = "Invalid email format")
    val email: String,

    @NotBlank(message = "Password is required")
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