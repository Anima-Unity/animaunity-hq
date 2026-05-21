package com.animaunity.animaunity.dto

import com.fasterxml.jackson.annotation.JsonProperty
import io.swagger.v3.oas.annotations.media.Schema

@Schema(description = "Payload permintaan pembaruan access token yang kedaluwarsa")
data class RefreshTokenRequest(
    @JsonProperty("refresh_token")
    @field:Schema(name = "refresh_token", description = "UUID string refresh token valid yang didapatkan saat login", example = "d9b0a73b-2831-4a4e-a101-72998a46b38c", requiredMode = Schema.RequiredMode.REQUIRED)
    val refreshToken: String
)

@Schema(description = "Respons sukses pembaruan sesi token")
data class RefreshTokenResponse(
    @JsonProperty("data")
    @field:Schema(description = "Payload berisi token baru")
    val data: TokenData?,
    
    @JsonProperty("meta")
    @field:Schema(description = "Metadata informasi API")
    val meta: MetaResponse?
)

@Schema(description = "Detail payload token otorisasi baru")
data class TokenData(
    @JsonProperty("access_token")
    @field:Schema(name = "access_token", description = "JWT Access Token baru untuk resource terproteksi", example = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...")
    val accessToken: String,
    
    @JsonProperty("refresh_token")
    @field:Schema(name = "refresh_token", description = "Refresh token baru (jika sistem melakukan rotasi token)", example = "c8a0a62b-1821-4b3e-b101-72998a46b12d", nullable = true)
    val refreshToken: String?,
    
    @JsonProperty("token_type")
    @field:Schema(name = "token_type", description = "Skema tipe token keamanan", example = "Bearer")
    val tokenType: String = "Bearer",
    
    @JsonProperty("expires_in")
    @field:Schema(name = "expires_in", description = "Masa berlaku access token dalam hitungan detik", example = "3600")
    val expiresIn: Int,
    
    @JsonProperty("user")
    @field:Schema(description = "Informasi profil ringkas pemilik token")
    val user: UserDto?
)

@Schema(description = "Struktur standarisasi respons kesalahan token (RFC 7807 Pattern)")
data class TokenErrorResponse(
    @field:Schema(description = "Tautan URI identifikasi tipe error", example = "https://api.animaunity.id/errors/unauthorized")
    val type: String,
    
    @field:Schema(description = "Ringkasan judul kesalahan", example = "Invalid Refresh Token")
    val title: String,
    
    @field:Schema(description = "Kode status HTTP", example = "401")
    val status: Int,
    
    @field:Schema(description = "Detail penjelasan penyebab kegagalan operasi", example = "The provided refresh token has expired or has been revoked.")
    val detail: String,
    
    @field:Schema(description = "Jalur endpoint tempat error terjadi", example = "/api/v1/auth/refresh")
    val instance: String
)
