package com.animaunity.animaunity.dto

import com.fasterxml.jackson.annotation.JsonProperty

// Request DTOs
data class RefreshTokenRequest(
    @JsonProperty("refresh_token")
    val refreshToken: String
)

// Response DTOs
data class RefreshTokenResponse(
    @JsonProperty("data")
    val data: TokenData?,
    @JsonProperty("meta")
    val meta: MetaResponse?
)

data class TokenData(
    @JsonProperty("access_token")
    val accessToken: String,
    
    @JsonProperty("refresh_token")
    val refreshToken: String?,
    
    @JsonProperty("token_type")
    val tokenType: String = "Bearer",
    
    @JsonProperty("expires_in")
    val expiresIn: Int,
    
    @JsonProperty("user")
    val user: UserDto?
)

// Error DTO
data class TokenErrorResponse(
    val type: String,
    val title: String,
    val status: Int,
    val detail: String,
    val instance: String
)