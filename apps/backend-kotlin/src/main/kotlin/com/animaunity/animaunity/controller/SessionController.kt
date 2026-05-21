package com.animaunity.animaunity.controller

import com.animaunity.animaunity.dto.ErrorDetail
import com.animaunity.animaunity.service.SessionManagementService
import io.swagger.v3.oas.annotations.Operation
import io.swagger.v3.oas.annotations.media.Content
import io.swagger.v3.oas.annotations.media.Schema
import io.swagger.v3.oas.annotations.responses.ApiResponse
import io.swagger.v3.oas.annotations.responses.ApiResponses
import io.swagger.v3.oas.annotations.security.SecurityRequirement
import io.swagger.v3.oas.annotations.tags.Tag
import org.springframework.http.ResponseEntity
import org.springframework.security.core.Authentication
import org.springframework.web.bind.annotation.*
import java.util.UUID

@Tag(name = "💻 Session Management", description = "Mengelola siklus hidup sesi perangkat aktif dan pembatasan login bersamaan")
@RestController
@RequestMapping("/api/v1/auth/sessions")
@SecurityRequirement(name = "bearerAuth")
class SessionController(
    private val sessionManagementService: SessionManagementService
) {

    @Operation(
        summary = "Ambil daftar sesi aktif",
        description = "Mendapatkan semua daftar sesi perangkat terotentikasi yang sedang aktif menggunakan akun pengguna saat ini."
    )
    @ApiResponses(
        value = [
            ApiResponse(responseCode = "200", description = "Daftar sesi aktif berhasil diambil"),
            ApiResponse(responseCode = "401", description = "Otorisasi gagal, token JWT tidak valid", content = [Content(schema = Schema(implementation = ErrorDetail::class))])
        ]
    )
    @GetMapping("")
    fun getActiveSessions(authentication: Authentication): ResponseEntity<Any> {
        val userId = UUID.fromString(authentication.principal.toString())
        val sessions = sessionManagementService.getActiveSessions(userId)
        
        return ResponseEntity.ok(mapOf(
            "data" to sessions,
            "meta" to mapOf(
                "active_count" to sessions.size,
                "max_sessions" to 3
            )
        ))
    }

    @Operation(
        summary = "Hapus sesi perangkat spesifik",
        description = "Memutus koneksi otorisasi sesi gawai tertentu berdasarkan parameter UUID ID Sesi."
    )
    @ApiResponses(
        value = [
            ApiResponse(responseCode = "200", description = "Sesi gawai berhasil dihapus paksa"),
            ApiResponse(responseCode = "401", description = "Otorisasi gagal", content = [Content(schema = Schema(implementation = ErrorDetail::class))]),
            ApiResponse(responseCode = "404", description = "ID Sesi tidak ditemukan dalam sistem", content = [Content(schema = Schema(implementation = ErrorDetail::class))])
        ]
    )
    @DeleteMapping("/{sessionId}")
    fun revokeSession(
        @PathVariable sessionId: String,
        authentication: Authentication
    ): ResponseEntity<Any> {
        val userId = UUID.fromString(authentication.principal.toString())
        val success = sessionManagementService.revokeSession(UUID.fromString(sessionId), userId)
        
        return if (success) {
            ResponseEntity.ok(mapOf("message" to "Session revoked successfully"))
        } else {
            ResponseEntity.status(404).body(mapOf("error" to "Session not found"))
        }
    }

    @Operation(
        summary = "Hapus semua sesi perangkat lain",
        description = "Melakukan logout massal pada seluruh perangkat lain yang terhubung, menyisakan gawai yang sedang digunakan saat ini."
    )
    @ApiResponses(
        value = [
            ApiResponse(responseCode = "200", description = "Seluruh sesi perangkat lain berhasil dicabut"),
            ApiResponse(responseCode = "401", description = "Otorisasi gagal", content = [Content(schema = Schema(implementation = ErrorDetail::class))])
        ]
    )
    @DeleteMapping("/others")
    fun revokeOtherSessions(authentication: Authentication): ResponseEntity<Any> {
        val userId = UUID.fromString(authentication.principal.toString())
        sessionManagementService.revokeOtherSessions(userId, UUID.randomUUID())
        
        return ResponseEntity.ok(mapOf("message" to "Other sessions revoked successfully"))
    }

    @Operation(
        summary = "Hapus total seluruh sesi (Logout Everywhere)",
        description = "Mencabut seluruh hak akses otorisasi sesi di semua perangkat tanpa terkecuali."
    )
    @ApiResponses(
        value = [
            ApiResponse(responseCode = "200", description = "Seluruh sesi berhasil dihapus dari sistem"),
            ApiResponse(responseCode = "401", description = "Otorisasi gagal", content = [Content(schema = Schema(implementation = ErrorDetail::class))])
        ]
    )
    @DeleteMapping("")
    fun revokeAllSessions(authentication: Authentication): ResponseEntity<Any> {
        val userId = UUID.fromString(authentication.principal.toString())
        sessionManagementService.revokeAllSessions(userId)
        
        return ResponseEntity.ok(mapOf("message" to "All sessions revoked successfully"))
    }
}
