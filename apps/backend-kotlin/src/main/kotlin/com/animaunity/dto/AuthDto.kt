package com.animaunity.dto

data class LoginRequest(
    val email: String,
    val password: String
)

data class RegisterRequest(
    val name: String,
    val email: String,
    val password: String,
    val passwordConfirmation: String
)

data class AuthResponse(
    val success: Boolean,
    val message: String,
    val token: String? = null,
    val user: UserDto? = null,
    val data: AuthData? = null
)

data class AuthData(
    val needsVerification: Boolean = false
)

data class UserDto(
    val id: String,
    val name: String,
    val email: String,
    val role: String
)

data class ErrorResponse(
    val success: Boolean = false,
    val message: String,
    val errors: Map<String, List<String>>? = null
)