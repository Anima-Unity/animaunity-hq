package com.animaunity.animaunity.dto

import com.fasterxml.jackson.annotation.JsonProperty

// OAuth2 Login Request
data class OAuth2LoginRequest(
    @JsonProperty("provider")
    val provider: String, // "google" or "apple"
    
    @JsonProperty("id_token")
    val idToken: String? = null, // For Google
    
    @JsonProperty("access_token")
    val accessToken: String? = null // For Apple
)

// OAuth2 Response
data class OAuth2Response(
    @JsonProperty("data")
    val data: OAuth2Data?,
    @JsonProperty("meta")
    val meta: MetaResponse?
)

data class OAuth2Data(
    @JsonProperty("token")
    val token: String,
    
    @JsonProperty("refresh_token")
    val refreshToken: String,
    
    @JsonProperty("token_type")
    val tokenType: String = "Bearer",
    
    @JsonProperty("expires_in")
    val expiresIn: Int,
    
    @JsonProperty("user")
    val user: UserDto
)

data class OAuth2UserInfo(
    @JsonProperty("sub")
    val sub: String,
    
    @JsonProperty("email")
    val email: String?,
    
    @JsonProperty("name")
    val name: String?,
    
    @JsonProperty("picture")
    val picture: String?
)