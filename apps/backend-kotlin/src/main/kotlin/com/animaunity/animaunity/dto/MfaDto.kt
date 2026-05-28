package com.animaunity.animaunity.dto

import com.fasterxml.jackson.annotation.JsonProperty
import io.swagger.v3.oas.annotations.media.Schema
import jakarta.validation.constraints.NotBlank

@Schema(description = "Payload inisialisasi MFA (Tidak membutuhkan parameter, diidentifikasi lewat JWT Session)")
class SetupMfaRequest

@Schema(description = "Payload konfirmasi kode TOTP untuk aktivasi perlindungan akun")
data class VerifyMfaRequest(
    @JsonProperty("code")
    @field:Schema(description = "6 digit nomor OTP tertera di Google Authenticator client", example = "483920", requiredMode = Schema.RequiredMode.REQUIRED)
    val code: String
)

@Schema(description = "Payload pengajuan penonaktifkan fitur MFA")
data class DisableMfaRequest(
    @JsonProperty("code")
    @field:Schema(description = "6 digit kode OTP sebagai konfirmasi akhir otorisasi pelepasan MFA", example = "102938", requiredMode = Schema.RequiredMode.REQUIRED)
    val code: String
)

@Schema(description = "Respons sukses pembuatan setup rahasia MFA")
data class MfaSetupResponse(
    @JsonProperty("data")
    @field:Schema(description = "Detail payload data inisialisasi MFA")
    val data: MfaSetupData?,

    @JsonProperty("meta")
    @field:Schema(description = "Metadata informasi API")
    val meta: MetaResponse?
)

@Schema(description = "Payload data detail parameter rahasia TOTP")
data class MfaSetupData(
    @JsonProperty("secret")
    @field:Schema(description = "Secret key format Base32 untuk dimasukkan manual jika kamera bermasalah", example = "ORSXG5BRGIZTINJWG4======")
    val secret: String,

    @JsonProperty("qr_code_url")
    @field:Schema(name = "qr_code_url", description = "Tautan string URL skema QR Code otpauth untuk di-generate menjadi gambar", example = "otpauth://totp/AnimaUnity:akhmad.fauzi@animaunity.id?secret=ORSXG...")
    val qrCodeUrl: String,

    @JsonProperty("enabled")
    @field:Schema(description = "Status aktifasi awal fitur", example = "false")
    val enabled: Boolean = false
)

@Schema(description = "Respons sukses hasil verifikasi kode OTP")
data class MfaVerifyResponse(
    @JsonProperty("data")
    @field:Schema(description = "Payload data hasil verifikasi")
    val data: MfaVerifyData?,

    @JsonProperty("meta")
    @field:Schema(description = "Metadata informasi API")
    val meta: MetaResponse?
)

@Schema(description = "Payload detail verifikasi status MFA")
data class MfaVerifyData(
    @JsonProperty("enabled")
    @field:Schema(description = "Menandakan status perlindungan akun saat ini sudah aktif", example = "true")
    val enabled: Boolean,

    @JsonProperty("verified_at")
    @field:Schema(name = "verified_at", description = "Stempel waktu pemrosesan verifikasi (ISO-8601 format)", example = "2026-05-21T15:20:00Z", nullable = true)
    val verifiedAt: String?
)

@Schema(description = "Respons pemeriksaan status perlindungan MFA milik akun")
data class MfaStatusResponse(
    @JsonProperty("data")
    @field:Schema(description = "Payload informasi pemeriksaan status perlindungan")
    val data: MfaStatusData?,

    @JsonProperty("meta")
    @field:Schema(description = "Metadata informasi API")
    val meta: MetaResponse?
)

@Schema(description = "Payload status pemetaan pengamanan MFA")
data class MfaStatusData(
    @JsonProperty("enabled")
    @field:Schema(description = "Apakah akun ini sudah mewajibkan input OTP saat login", example = "true")
    val enabled: Boolean,

    @JsonProperty("verified")
    @field:Schema(description = "Apakah sesi koneksi saat ini sudah melewati verifikasi OTP", example = "true")
    val verified: Boolean
)

@Schema(description = "Respons sukses penonaktifan fitur perlindungan MFA")
data class MfaDisableResponse(
    @JsonProperty("data")
    @field:Schema(description = "Payload data pasca deaktivasi")
    val data: MfaDisableData?,

    @JsonProperty("meta")
    @field:Schema(description = "Metadata informasi API")
    val meta: MetaResponse?
)

@Schema(description = "Payload detail data penonaktifan MFA")
data class MfaDisableData(
    @JsonProperty("enabled")
    @field:Schema(description = "Menandakan status keaktifan fitur perlindungan terkini", example = "false")
    val enabled: Boolean = false
)

// ==========================================
// 🛡️ DTO JALUR DARURAT (PUBLIK TANPA JWT)
// ==========================================

@Schema(description = "Payload pengajuan request reset MFA")
data class MfaResetRequest(
    @field:NotBlank(message = "Email tidak boleh kosong")
    @JsonProperty("email")
    @field:Schema(description = "Alamat email akun yang terkunci", example = "operator@animaunity.id", requiredMode = Schema.RequiredMode.REQUIRED)
    val email: String
)

@Schema(description = "Payload eksekusi reset MFA via Email OTP")
data class MfaEmailResetRequest(
    @field:NotBlank(message = "Email tidak boleh kosong")
    @JsonProperty("email")
    @field:Schema(description = "Alamat email akun yang terkunci", example = "operator@animaunity.id", requiredMode = Schema.RequiredMode.REQUIRED)
    val email: String,

    @field:NotBlank(message = "Kode OTP tidak boleh kosong")
    @JsonProperty("otp_code")
    @field:Schema(description = "6 digit kode OTP yang dikirim ke email user", example = "829102", requiredMode = Schema.RequiredMode.REQUIRED)
    val otpCode: String
)
