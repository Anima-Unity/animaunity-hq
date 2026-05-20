package com.animaunity.animaunity.controller

import com.animaunity.animaunity.dto.*
import com.animaunity.animaunity.service.AuthService
import io.swagger.v3.oas.annotations.Operation
import io.swagger.v3.oas.annotations.responses.ApiResponse
import io.swagger.v3.oas.annotations.responses.ApiResponses
import io.swagger.v3.oas.annotations.tags.Tag
import io.swagger.v3.oas.annotations.security.SecurityRequirement
import io.swagger.v3.oas.annotations.media.Content
import io.swagger.v3.oas.annotations.media.Schema
import io.swagger.v3.oas.annotations.parameters.RequestBody as ApiRequestBody
import jakarta.validation.Valid
import org.springframework.http.HttpStatus
import org.springframework.http.ResponseEntity
import org.springframework.security.core.Authentication
import org.springframework.web.bind.annotation.*
import java.util.UUID

@Tag(name = "Authentication", description = "Register, login, logout, dan profil user")
@RestController
@RequestMapping("/api/v1/auth")
class AuthController(
    private val authService: AuthService
) {

    @Operation(
        summary = "Register user baru",
        description = "Mendaftarkan user baru ke sistem. Email harus unik dan belum terdaftar sebelumnya."
    )
    @ApiResponses(
        ApiResponse(responseCode = "200", description = "Registrasi berhasil",
            content = [Content(mediaType = "application/json", schema = Schema(implementation = Any::class))]),
        ApiResponse(responseCode = "422", description = "Validasi gagal atau email sudah terdaftar",
            content = [Content(mediaType = "application/json", schema = Schema(implementation = ErrorResponse::class))])
    )
    @PostMapping("/register")
    fun register(@Valid @RequestBody request: RegisterRequest): ResponseEntity<Any> {
        return try {
            val result = authService.register(request)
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
        summary = "Login user",
        description = "Login menggunakan email dan password. Mengembalikan access token dan refresh token."
    )
    @ApiResponses(
        ApiResponse(responseCode = "200", description = "Login berhasil, token dikembalikan",
            content = [Content(mediaType = "application/json", schema = Schema(implementation = Any::class))]),
        ApiResponse(responseCode = "401", description = "Email atau password salah",
            content = [Content(mediaType = "application/json", schema = Schema(implementation = ErrorResponse::class))])
    )
    @PostMapping("/login")
    fun login(@Valid @RequestBody request: LoginRequest): ResponseEntity<Any> {
        return try {
            val result = authService.login(request, request.mfaCode)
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
        summary = "Ambil data user yang sedang login",
        description = "Mengembalikan data profil user berdasarkan JWT token yang dikirim.",
        security = [SecurityRequirement(name = "bearerAuth")]
    )
    @ApiResponses(
        ApiResponse(responseCode = "200", description = "Data user berhasil diambil",
            content = [Content(mediaType = "application/json", schema = Schema(implementation = Any::class))]),
        ApiResponse(responseCode = "401", description = "Token tidak valid atau expired",
            content = [Content(mediaType = "application/json", schema = Schema(implementation = ErrorResponse::class))])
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
        summary = "Logout user",
        description = "Stateless logout. JWT dihandle di sisi client dengan menghapus token.",
        security = [SecurityRequirement(name = "bearerAuth")]
    )
    @ApiResponse(responseCode = "200", description = "Logout berhasil")
    @PostMapping("/logout")
    fun logout(): ResponseEntity<Map<String, String>> {
        return ResponseEntity.ok(mapOf("message" to "Logged out successfully"))
    }
}
