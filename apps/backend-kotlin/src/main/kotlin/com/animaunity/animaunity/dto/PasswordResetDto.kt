package com.animaunity.animaunity.dto

import com.fasterxml.jackson.annotation.JsonProperty
import jakarta.validation.constraints.Email
import jakarta.validation.constraints.NotBlank
import jakarta.validation.constraints.Pattern
import jakarta.validation.constraints.Size

// Request DTOs
data class ForgotPasswordRequest(
    @NotBlank(message = "Email is required")
    @Email(message = "Invalid email format")
    val email: String
)

data class ResetPasswordRequest(
    @NotBlank(message = "Token is required")
    val token: String,

    @NotBlank(message = "New password is required")
    @Size(min = 8, max = 72, message = "Password must be between 8 and 72 characters")
    @Pattern(
        regexp = "^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?=.*[@$!%*?&#^()_+=-]).*$",
        message = "Password must contain at least one uppercase, one lowercase, one number, and one special character"
    )
    @JsonProperty("new_password")
    val newPassword: String,

    @NotBlank(message = "Password confirmation is required")
    @JsonProperty("new_password_confirmation")
    val newPasswordConfirmation: String
)

// Response DTOs
data class ForgotPasswordResponse(
    @JsonProperty("data")
    val data: Any? = null,
    @JsonProperty("meta")
    val meta: MetaResponse?
)

data class ResetPasswordResponse(
    @JsonProperty("data")
    val data: Any? = null,
    @JsonProperty("meta")
    val meta: MetaResponse?
)