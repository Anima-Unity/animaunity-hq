package com.animaunity.animaunity.dto

import com.fasterxml.jackson.annotation.JsonProperty
import io.swagger.v3.oas.annotations.media.Schema
import jakarta.validation.constraints.NotBlank
import jakarta.validation.constraints.Pattern
import jakarta.validation.constraints.Size

@Schema(description = "Payload untuk mendaftarkan akun pengguna baru ke ekosistem Anima Unity")
data class RegisterRequest(
    @field:NotBlank(message = "Name is required")
    @field:Schema(description = "Nama lengkap pengguna baru", example = "Akhmad Fauzi", requiredMode = Schema.RequiredMode.REQUIRED)
    val name: String,

    @field:NotBlank(message = "Email is required")
    @field:Pattern(
        regexp = "^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}\$",
        message = "Invalid email format (e.g., user@example.com)"
    )
    @field:Schema(description = "Alamat email unik pengguna", example = "akhmad.fauzi@animaunity.id", requiredMode = Schema.RequiredMode.REQUIRED)
    val email: String,

    @field:NotBlank(message = "Password is required")
    @field:Size(min = 8, max = 30, message = "Password must be between 8 and 30 characters")
    @field:Pattern(
        regexp = "^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?=.*[@$!%*?&])[A-Za-z\\d@$!%*?&]{8,}$",
        message = "Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character (@$!%*?&)"
    )
    @field:Schema(
        description = "Kata sandi akun rahasia. Wajib menyertakan minimal 1 huruf besar, 1 huruf kecil, 1 angka, dan 1 karakter spesial.",
        example = "ZionyxTech2026!",
        minLength = 8,
        maxLength = 30,
        requiredMode = Schema.RequiredMode.REQUIRED
    )
    val password: String,

    @field:NotBlank(message = "Password confirmation is required")
    @field:JsonProperty("password_confirmation")
    @field:Schema(name = "password_confirmation", description = "Konfirmasi kata sandi, isinya wajib identik dengan properti password.", example = "ZionyxTech2026!", requiredMode = Schema.RequiredMode.REQUIRED)
    val passwordConfirmation: String
)

@Schema(description = "Payload kredensial pengguna untuk masuk ke dalam sistem")
data class LoginRequest(
    @field:NotBlank(message = "Email is required")
    @field:Pattern(
        regexp = "^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}\$",
        message = "Invalid email format (e.g., user@example.com)"
    )
    @field:Schema(description = "Alamat email terdaftar", example = "akhmad.fauzi@animaunity.id", requiredMode = Schema.RequiredMode.REQUIRED)
    val email: String,

    @field:NotBlank(message = "Password is required")
    @field:Schema(description = "Kata sandi pengguna", example = "ZionyxTech2026!", requiredMode = Schema.RequiredMode.REQUIRED)
    val password: String,

    @JsonProperty("mfa_code")
    @field:Schema(name = "mfa_code", description = "Kode angka Multi-Factor Authentication (OTP). Wajib diisi jika akun pengguna telah mengaktifkan fitur 2FA.", example = "123456", requiredMode = Schema.RequiredMode.NOT_REQUIRED)
    val mfaCode: String? = null
)

@Schema(description = "Payload balikan yang membawa data otorisasi token sesi pengguna")
data class AuthResponse(
    @field:Schema(description = "Pesan informasi status operasi login/register", example = "Authentication successful")
    val message: String,
    
    @field:Schema(description = "JWT Access Token untuk mengakses resource terproteksi. Berlaku dalam jangka pendek.", example = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...")
    val token: String?,
    
    @JsonProperty("refresh_token")
    @field:Schema(name = "refresh_token", description = "Token jangka panjang yang aman untuk memperbarui access token yang kedaluwarsa.", example = "d9b0a73b-2831-4a4e-a101-72998a46b38c")
    val refreshToken: String?,
    
    @field:Schema(description = "Detail entitas profil data pengguna")
    val user: UserDto?
)

@Schema(description = "Representasi data ringkas profil pengguna di dalam platform")
data class UserDto(
    @field:Schema(description = "ID Unik Pengguna (UUID)", example = "a6042457-4183-42e1-950c-d49d97274092")
    val id: String,
    
    @field:Schema(description = "Nama lengkap pengguna", example = "Akhmad Fauzi")
    val name: String,
    
    @field:Schema(description = "Alamat email terverifikasi", example = "akhmad.fauzi@animaunity.id")
    val email: String,
    
    @field:Schema(description = "Hak akses / Role pengguna dalam sistem", example = "ROLE_USER")
    val role: String,
    
    @JsonProperty("email_verified_at")
    @field:Schema(name = "email_verified_at", description = "Stempel waktu pemrosesan verifikasi email pengguna (ISO-8601 format)", example = "2026-05-16T08:30:00Z", nullable = true)
    val emailVerifiedAt: String?,
    
    @JsonProperty("created_at")
    @field:Schema(name = "created_at", description = "Tanggal pendaftaran akun (ISO-8601 format)", example = "2026-05-16T07:12:45Z")
    val createdAt: String,

    // 🔥 TAMBAHKAN BARIS INI:
    @JsonProperty("avatar_url")
    @field:Schema(name = "avatar_url", description = "URL publik foto profil pengguna di Supabase S3", example = "https://ounngcz...supabase.co/storage/v1/object/public/media/avatars/...", nullable = true)
    val avatarUrl: String? = null
)


@Schema(description = "Struktur standardisasi respons penanganan kesalahan (RFC 7807 Pattern)")
data class ErrorResponse(
    @field:Schema(description = "Deskripsi pesan kesalahan global", example = "Validation failed for incoming request")
    val message: String,
    
    @field:Schema(description = "Daftar rincian error per field jika terjadi kegagalan validasi anotasi", example = "{\"password\": [\"Password must be between 8 and 30 characters\"]}", nullable = true)
    val errors: Map<String, List<String>>? = null
)
