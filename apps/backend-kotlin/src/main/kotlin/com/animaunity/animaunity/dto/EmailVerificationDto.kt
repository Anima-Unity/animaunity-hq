package com.animaunity.animaunity.dto

import com.fasterxml.jackson.annotation.JsonProperty
import jakarta.validation.constraints.Email
import jakarta.validation.constraints.NotBlank

// Request DTOs
data class VerifyEmailRequest(
    @NotBlank(message = "Token is required")
    val token: String
)

data class ResendVerificationRequest(
    @NotBlank(message = "Email is required")
    @Email(message = "Invalid email format")
    val email: String
)

// Response DTOs
data class EmailVerificationResponse(
    val data: Any? = null,
    val meta: MetaResponse? = null
)

data class ResendVerificationResponse(
    @JsonProperty("data")
    val data: ResendData?,
    @JsonProperty("meta")
    val meta: MetaResponse?
)

data class ResendData(
    @JsonProperty("expires_in")
    val expiresIn: Int = 3600
)

// Error Response (RFC 7807)
data class ErrorDetail(
    val type: String,
    val title: String,
    val status: Int,
    val detail: String,
    val instance: String
)

// Meta
data class MetaResponse(
    val timestamp: String,
    val version: String = "1.0"
)