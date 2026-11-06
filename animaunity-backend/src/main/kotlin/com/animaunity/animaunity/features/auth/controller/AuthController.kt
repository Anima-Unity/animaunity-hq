package com.animaunity.animaunity.controller

import com.animaunity.animaunity.dto.*
import com.animaunity.animaunity.service.AuthService
import com.animaunity.animaunity.service.StorageService
import com.animaunity.animaunity.service.RefreshTokenService
import com.animaunity.animaunity.repository.UserRepository
import io.swagger.v3.oas.annotations.Operation
import io.swagger.v3.oas.annotations.responses.ApiResponse
import io.swagger.v3.oas.annotations.responses.ApiResponses
import io.swagger.v3.oas.annotations.tags.Tag
import io.swagger.v3.oas.annotations.security.SecurityRequirement
import io.swagger.v3.oas.annotations.media.Content
import io.swagger.v3.oas.annotations.media.Schema
import jakarta.servlet.http.HttpServletRequest
import jakarta.validation.Valid
import org.springframework.http.HttpStatus
import org.springframework.http.MediaType
import org.springframework.http.ResponseEntity
import org.springframework.security.core.Authentication
import org.springframework.web.bind.annotation.*
import org.springframework.web.multipart.MultipartFile
import java.util.UUID

@Tag(name = "🔐 Core Auth", description = "Kumpulan API Endpoint untuk mengelola daur hidup autentikasi pengguna (Registrasi, Sesi Login, Logout, dan Profil Sesi)")
@RestController
@RequestMapping("/api/v1/auth")
class AuthController(
    private val authService: AuthService,
    private val storageService: StorageService,
    private val userRepository: UserRepository,
    private val refreshTokenService: RefreshTokenService
) {

    @Operation(
        summary = "Mendaftarkan pendaftaran pengguna baru (Register)",
        description = "Menerima payload user baru dan mendaftarkannya ke dalam database. Alamat email yang dikirimkan wajib bersifat unik (belum pernah terdaftar)."
    )
    @ApiResponses(
        ApiResponse(
            responseCode = "200",
            description = "Akun pengguna berhasil dibuat",
            content = [Content(mediaType = "application/json", schema = Schema(implementation = AuthResponse::class))]
        ),
        ApiResponse(
            responseCode = "422",
            description = "Validasi data gagal atau email konflik karena telah digunakan",
            content = [Content(mediaType = "application/json", schema = Schema(implementation = ErrorResponse::class))]
        )
    )
    @PostMapping("/register")
    fun register(
        @Valid @RequestBody request: RegisterRequest,
        httpRequest: HttpServletRequest                  // ← TAMBAH: inject request context
    ): ResponseEntity<Any> {
        return try {
            val result = authService.register(request, httpRequest)   // ← PASS ke service
            result.fold(
                onSuccess = { ResponseEntity.ok(it) },
                onFailure = {
                    ResponseEntity.status(HttpStatus.UNPROCESSABLE_ENTITY)
                        .body(ErrorResponse(it.message ?: "Registration failed"))
                }
            )
        } catch (e: Exception) {
            ResponseEntity.status(HttpStatus.UNPROCESSABLE_ENTITY)
                .body(ErrorResponse(e.message ?: "Registration failed"))
        }
    }

    @Operation(
        summary = "Melakukan autentikasi kredensial (Login)",
        description = "Memasukkan pasangan email dan password. Jika akun telah dilindungi Multi-Factor Authentication (MFA), Anda wajib mengirimkan parameter mfa_code."
    )
    @ApiResponses(
        ApiResponse(
            responseCode = "200",
            description = "Proses otentikasi berhasil, token keamanan diterbitkan",
            content = [Content(mediaType = "application/json", schema = Schema(implementation = AuthResponse::class))]
        ),
        ApiResponse(
            responseCode = "401",
            description = "Kredensial login tidak sah (Email atau password keliru)",
            content = [Content(mediaType = "application/json", schema = Schema(implementation = ErrorResponse::class))]
        )
    )
    @PostMapping("/login")
    fun login(
        @Valid @RequestBody request: LoginRequest,
        httpRequest: HttpServletRequest                  // ← TAMBAH: inject request context
    ): ResponseEntity<Any> {
        return try {
            val result = authService.login(request, request.mfaCode, httpRequest)  // ← PASS ke service
            result.fold(
                onSuccess = { ResponseEntity.ok(it) },
                onFailure = {
                    ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                        .body(ErrorResponse(it.message ?: "Invalid credentials"))
                }
            )
        } catch (e: Exception) {
            ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                .body(ErrorResponse(e.message ?: "Login failed"))
        }
    }

    @Operation(
        summary = "Mendapatkan detail profil pengguna saat ini (Me)",
        description = "Mengambil data detail identitas user berdasarkan kredensial token JWT yang disisipkan dalam otorisasi header.",
        security = [SecurityRequirement(name = "bearerAuth")]
    )
    @ApiResponses(
        ApiResponse(
            responseCode = "200",
            description = "Data profil berhasil ditemukan dan diturunkan",
            content = [Content(mediaType = "application/json", schema = Schema(implementation = AuthResponse::class))]
        ),
        ApiResponse(
            responseCode = "401",
            description = "Token akses kedaluwarsa, tidak valid, atau tidak disertakan",
            content = [Content(mediaType = "application/json", schema = Schema(implementation = ErrorResponse::class))]
        )
    )
    @GetMapping("/me")
    fun getCurrentUser(authentication: Authentication): ResponseEntity<Any> {
        return try {
            val userId = UUID.fromString(authentication.principal.toString())
            val result = authService.getCurrentUser(userId)
            result.fold(
                onSuccess = { ResponseEntity.ok(mapOf("user" to it)) },
                onFailure = {
                    ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                        .body(ErrorResponse(it.message ?: "Unauthorized"))
                }
            )
        } catch (e: Exception) {
            ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                .body(ErrorResponse("Unauthorized"))
        }
    }

    @Operation(
        summary = "Mengakhiri sesi autentikasi (Logout)",
        description = "Melakukan proses penghancuran sesi token di sisi client aplikasi. Sesi JWT akan dianggap tidak sah.",
        security = [SecurityRequirement(name = "bearerAuth")]
    )
    @ApiResponses(
        ApiResponse(
            responseCode = "200",
            description = "Penghapusan token berhasil diproses"
        ),
        ApiResponse(
            responseCode = "401",
            description = "Operasi ditolak karena token tidak teridentifikasi",
            content = [Content(mediaType = "application/json", schema = Schema(implementation = ErrorResponse::class))]
        )
    )
    @PostMapping("/logout")
    fun logout(authentication: Authentication): ResponseEntity<Any> {
        return try {
            val userId = UUID.fromString(authentication.principal.toString())
            refreshTokenService.revokeAllUserTokens(userId)
            ResponseEntity.ok(mapOf("message" to "Logged out successfully"))
        } catch (e: Exception) {
            ResponseEntity.ok(mapOf("message" to "Logged out successfully"))
        }
    }

    @Operation(
        summary = "Mengunggah Foto Profil (Avatar)",
        description = "Menerima file gambar melalui form-data, mengunggahnya ke Object Storage (Supabase S3), dan menyimpan URL publiknya ke dalam database pengguna.",
        security = [SecurityRequirement(name = "bearerAuth")]
    )
    @ApiResponses(
        ApiResponse(
            responseCode = "200",
            description = "Foto profil berhasil diunggah dan disimpan"
        ),
        ApiResponse(
            responseCode = "400",
            description = "Format file tidak didukung atau ukuran melebihi batas",
            content = [Content(mediaType = "application/json", schema = Schema(implementation = ErrorResponse::class))]
        )
    )
    @PostMapping("/me/avatar", consumes = [MediaType.MULTIPART_FORM_DATA_VALUE])
    fun uploadAvatar(
        authentication: Authentication,
        @RequestParam("avatar") file: MultipartFile
    ): ResponseEntity<Any> {
        return try {
            val userId = UUID.fromString(authentication.principal.toString())

            val uploadResult = storageService.uploadPublicFile(file, "avatars", userId.toString())

            uploadResult.fold(
                onSuccess = { publicUrl ->
                    val user = userRepository.findById(userId).orElseThrow { Exception("User tidak ditemukan") }
                    user.profilePhotoPath = publicUrl
                    userRepository.save(user)

                    ResponseEntity.ok(
                        mapOf(
                            "message" to "Foto profil berhasil diperbarui",
                            "avatar_url" to publicUrl
                        )
                    )
                },
                onFailure = { e ->
                    ResponseEntity.status(HttpStatus.BAD_REQUEST)
                        .body(ErrorResponse("Gagal mengunggah foto: ${e.message}"))
                }
            )
        } catch (e: Exception) {
            ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body(ErrorResponse("Kesalahan sistem: ${e.message}"))
        }
    }
}
