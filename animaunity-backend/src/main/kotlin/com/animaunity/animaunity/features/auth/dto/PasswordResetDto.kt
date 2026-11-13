package com.animaunity.animaunity.dto

import com.fasterxml.jackson.annotation.JsonProperty
import io.swagger.v3.oas.annotations.media.Schema
import jakarta.validation.constraints.Email
import jakarta.validation.constraints.NotBlank
import jakarta.validation.constraints.Pattern
import jakarta.validation.constraints.Size

@Schema(description = "Payload permintaan tautan setel ulang kata sandi akibat lupa")
data class ForgotPasswordRequest(
    @field:NotBlank(message = "Email is required")
    @field:Email(message = "Invalid email format")
    @field:Schema(description = "Alamat email terdaftar yang ingin dipulihkan", example = "akhmad.fauzi@animaunity.id", requiredMode = Schema.RequiredMode.REQUIRED)
    val email: String
)

@Schema(description = "Payload eksekusi pergantian kata sandi baru menggunakan token pemulihan")
data class ResetPasswordRequest(
    @field:NotBlank(message = "Token is required")
    @field:Schema(description = "Token valid yang dikirimkan via email pemulihan", example = "p-tok-5544", requiredMode = Schema.RequiredMode.REQUIRED)
    val token: String,

    @field:NotBlank(message = "New password is required")
    @field:Size(min = 8, max = 72, message = "Password must be between 8 and 72 characters")
    @field:Pattern(
        regexp = "^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?=.*[@$!%*?&#^()_+=-]).*$",
        message = "Password must contain at least one uppercase, one lowercase, one number, and one special character"
    )
    @JsonProperty("new_password")
    @field:Schema(
        name = "new_password",
        description = "Kata sandi baru. Wajib mengandung kombinasi huruf besar, kecil, angka, dan karakter spesial.",
        example = "ZionyxTech2026!",
        minLength = 8,
        maxLength = 72,
        requiredMode = Schema.RequiredMode.REQUIRED
    )
    val newPassword: String,

    @field:NotBlank(message = "Password confirmation is required")
    @JsonProperty("new_password_confirmation")
    @field:Schema(name = "new_password_confirmation", description = "Konfirmasi kata sandi baru (wajib cocok dengan field new_password)", example = "ZionyxTech2026!", requiredMode = Schema.RequiredMode.REQUIRED)
    val newPasswordConfirmation: String
)

@Schema(description = "Respons sukses pengajuan email pemulihan kata sandi")
data class ForgotPasswordResponse(
    @JsonProperty("data")
    @field:Schema(description = "Payload data respons (bernilai null untuk operasi ini)", example = "null", nullable = true)
    val data: Any? = null,
    
    @JsonProperty("meta")
    @field:Schema(description = "Metadata informasi API")
    val meta: MetaResponse?
)

@Schema(description = "Respons sukses eksekusi pergantian kata sandi")
data class ResetPasswordResponse(
    @JsonProperty("data")
    @field:Schema(description = "Payload data respons (bernilai null untuk operasi ini)", example = "null", nullable = true)
    val data: Any? = null,
    
    @JsonProperty("meta")
    @field:Schema(description = "Metadata informasi API")
    val meta: MetaResponse?
)

@Schema(description = "Payload verifikasi validitas kode OTP pemulihan kata sandi sebelum input sandi baru")
data class VerifyPasswordResetTokenRequest(
    @field:NotBlank(message = "Token is required")
    @field:Schema(description = "Kode OTP 6 digit yang dikirimkan ke email pengguna", example = "482910", requiredMode = Schema.RequiredMode.REQUIRED)
    val token: String
)
