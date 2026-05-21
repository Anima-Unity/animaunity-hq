package com.animaunity.animaunity.dto

import com.fasterxml.jackson.annotation.JsonProperty
import io.swagger.v3.oas.annotations.media.Schema
import jakarta.validation.constraints.Email
import jakarta.validation.constraints.NotBlank

@Schema(description = "Payload pengajuan aktivasi tautan email akun")
data class VerifyEmailRequest(
    @field:NotBlank(message = "Token is required")
    @field:Schema(description = "Token unik verifikasi akun yang dikirim ke kotak surat pengguna", example = "v-tok-9912", requiredMode = Schema.RequiredMode.REQUIRED)
    val token: String
)

@Schema(description = "Payload pengajuan pemancaran ulang email verifikasi")
data class ResendVerificationRequest(
    @field:NotBlank(message = "Email is required")
    @field:Email(message = "Invalid email format")
    @field:Schema(description = "Alamat email akun terdaftar", example = "akhmad.fauzi@animaunity.id", requiredMode = Schema.RequiredMode.REQUIRED)
    val email: String
)

@Schema(description = "Respons sukses operasi verifikasi akun email")
data class EmailVerificationResponse(
    @field:Schema(description = "Payload data respons (bernilai null untuk operasi ini)", example = "null", nullable = true)
    val data: Any? = null,
    
    @field:Schema(description = "Metadata informasi API")
    val meta: MetaResponse? = null
)

@Schema(description = "Respons sukses pengiriman ulang email verifikasi")
data class ResendVerificationResponse(
    @JsonProperty("data")
    @field:Schema(description = "Payload data limitasi waktu tunggu")
    val data: ResendData?,
    
    @JsonProperty("meta")
    @field:Schema(description = "Metadata informasi API")
    val meta: MetaResponse?
)

@Schema(description = "Detail data limitasi token ulang email")
data class ResendData(
    @JsonProperty("expires_in")
    @field:Schema(name = "expires_in", description = "Masa kedaluwarsa token verifikasi baru dalam hitungan detik", example = "3600")
    val expiresIn: Int = 3600
)

@Schema(description = "Struktur standardisasi respons rincian kesalahan global aplikasi (RFC 7807 Pattern)")
data class ErrorDetail(
    @field:Schema(description = "Tautan URI klasifikasi tipe kesalahan sistem", example = "https://api.animaunity.id/errors/bad-request")
    val type: String,
    
    @field:Schema(description = "Judul kategori kesalahan", example = "Invalid Request Payload")
    val title: String,
    
    @field:Schema(description = "Status kode HTTP kegagalan", example = "400")
    val status: Int,
    
    @field:Schema(description = "Rincian pesan kesalahan", example = "Field 'new_password' must meet the structural complexity rules.")
    val detail: String,
    
    @field:Schema(description = "Jalur endpoint lokasi pemicu kesalahan", example = "/api/v1/auth/password/reset")
    val instance: String
)
