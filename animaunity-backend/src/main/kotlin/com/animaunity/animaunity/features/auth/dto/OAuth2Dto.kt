package com.animaunity.animaunity.dto

import com.fasterxml.jackson.annotation.JsonProperty
import io.swagger.v3.oas.annotations.media.Schema

@Schema(description = "Payload login instan memanfaatkan penyedia pihak ketiga (OAuth2)")
data class OAuth2LoginRequest(
    @JsonProperty("provider")
    @field:Schema(description = "Nama penyedia layanan identitas sosial", example = "google", allowableValues = ["google", "apple"], requiredMode = Schema.RequiredMode.REQUIRED)
    val provider: String,
    
    @JsonProperty("id_token")
    @field:Schema(name = "id_token", description = "ID Token otentikasi yang didapatkan dari SDK Google Client Side", example = "eyJhbGciOiJSUzI1NiIsImtpZCI6...", requiredMode = Schema.RequiredMode.NOT_REQUIRED)
    val idToken: String? = null,
    
    @JsonProperty("access_token")
    @field:Schema(name = "access_token", description = "Access Token otentikasi yang didapatkan dari SDK Apple Client Side", example = "v8b9a...", requiredMode = Schema.RequiredMode.NOT_REQUIRED)
    val accessToken: String? = null,

    @JsonProperty("mfa_code")
    @field:Schema(name = "mfa_code", description = "Kode TOTP dari aplikasi authenticator jika MFA akun aktif", example = "123456", requiredMode = Schema.RequiredMode.NOT_REQUIRED)
    val mfaCode: String? = null
)

@Schema(description = "Respons sukses otorisasi akun pihak ketiga")
data class OAuth2Response(
    @JsonProperty("data")
    @field:Schema(description = "Payload berisi token sesi internal Anima Unity")
    val data: OAuth2Data?,
    
    @JsonProperty("meta")
    @field:Schema(description = "Metadata informasi API")
    val meta: MetaResponse?
)

@Schema(description = "Detail payload otorisasi login sosial")
data class OAuth2Data(
    @JsonProperty("token")
    @field:Schema(description = "JWT Access Token internal sistem", example = "eyJhbGciOiJIUzI1Ni...")
    val token: String,
    
    @JsonProperty("refresh_token")
    @field:Schema(name = "refresh_token", description = "Refresh token internal sistem", example = "e5b0a74c-2831-4a4e-a101-72998a46b45f")
    val refreshToken: String,
    
    @JsonProperty("token_type")
    @field:Schema(name = "token_type", description = "Tipe token otorisasi", example = "Bearer")
    val tokenType: String = "Bearer",
    
    @JsonProperty("expires_in")
    @field:Schema(name = "expires_in", description = "Masa berlaku access token (detik)", example = "3600")
    val expiresIn: Int,
    
    @JsonProperty("user")
    @field:Schema(description = "Detail data informasi pengguna hasil sinkronisasi akun sosial")
    val user: UserDto
)

@Schema(description = "Struktur representasi data profil mentah dari Google/Apple API")
data class OAuth2UserInfo(
    @JsonProperty("sub")
    @field:Schema(description = "Unique Identifier internal dari provider", example = "10483920193820193")
    val sub: String,
    
    @JsonProperty("email")
    @field:Schema(description = "Alamat email dari akun eksternal", example = "akhmad.fauzi@gmail.com", nullable = true)
    val email: String?,
    
    @JsonProperty("name")
    @field:Schema(description = "Nama profil akun eksternal", example = "Akhmad Fauzi (Zi)", nullable = true)
    val name: String?,
    
    @JsonProperty("picture")
    @field:Schema(description = "Tautan URL foto profil dari akun eksternal", example = "https://lh3.googleusercontent.com/a/AATXAJ...", nullable = true)
    val picture: String?
)
