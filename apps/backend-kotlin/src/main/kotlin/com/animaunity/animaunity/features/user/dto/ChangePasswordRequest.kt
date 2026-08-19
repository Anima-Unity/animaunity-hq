package com.animaunity.animaunity.features.user.dto

import com.fasterxml.jackson.annotation.JsonProperty
import io.swagger.v3.oas.annotations.media.Schema
import jakarta.validation.constraints.NotBlank
import jakarta.validation.constraints.Pattern
import jakarta.validation.constraints.Size

@Schema(description = "Payload untuk memperbarui kata sandi akun pengguna")
data class ChangePasswordRequest(
    @field:NotBlank(message = "Password lama tidak boleh kosong")
    @JsonProperty("old_password")
    @field:Schema(description = "Kata sandi saat ini yang sedang aktif", example = "OldPass2025!", requiredMode = Schema.RequiredMode.REQUIRED)
    val oldPassword: String,

    @field:NotBlank(message = "Password baru tidak boleh kosong")
    @field:Size(min = 8, max = 30, message = "Password must be between 8 and 30 characters")
    @field:Pattern(
        regexp = "^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?=.*[@$!%*?&])[A-Za-z\\d@$!%*?&]{8,}$",
        message = "Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character (@$!%*?&)"
    )
    @JsonProperty("new_password")
    @field:Schema(
        description = "Kata sandi akun rahasia yang baru. Wajib menyertakan minimal 1 huruf besar, 1 huruf kecil, 1 angka, dan 1 karakter spesial.",
        example = "ZionyxTech2026!",
        minLength = 8,
        maxLength = 30,
        requiredMode = Schema.RequiredMode.REQUIRED
    )
    val newPassword: String,

    @field:NotBlank(message = "Konfirmasi password tidak boleh kosong")
    @JsonProperty("confirm_password")
    @field:Schema(description = "Konfirmasi kata sandi baru, isinya wajib identik dengan properti new_password.", example = "ZionyxTech2026!", requiredMode = Schema.RequiredMode.REQUIRED)
    val confirmPassword: String
)
