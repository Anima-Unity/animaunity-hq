package com.animaunity.animaunity.controller

import com.animaunity.animaunity.dto.AdminUserUpdateDto
import com.animaunity.animaunity.dto.ErrorDetail
import com.animaunity.animaunity.dto.MetaResponse
import com.animaunity.animaunity.service.AdminUserService
import io.swagger.v3.oas.annotations.Operation
import io.swagger.v3.oas.annotations.media.Content
import io.swagger.v3.oas.annotations.media.Schema
import io.swagger.v3.oas.annotations.responses.ApiResponse
import io.swagger.v3.oas.annotations.responses.ApiResponses
import io.swagger.v3.oas.annotations.security.SecurityRequirement
import io.swagger.v3.oas.annotations.tags.Tag
import org.springframework.data.domain.Pageable
import org.springframework.data.domain.Sort
import org.springframework.data.web.PageableDefault
import org.springframework.http.ResponseEntity
import org.springframework.web.bind.annotation.*
import java.time.Instant
import java.util.UUID

@Tag(name = "👥 Enterprise User Management", description = "Back-office user management and administrative endpoints")
@RestController
@RequestMapping("/api/v1/admin/users")
@SecurityRequirement(name = "bearerAuth")
class AdminUserController(
    private val adminUserService: AdminUserService
) {

    @Operation(summary = "Ambil daftar pengguna", description = "Mendapatkan daftar seluruh pengguna terdaftar dengan kapabilitas filter dan paginasi.")
    @GetMapping
    fun getAllUsers(
        @RequestParam(value = "search", required = false) search: String?,
        @RequestParam(value = "role", required = false) role: String?,
        @RequestParam(value = "isVerified", required = false) isVerified: Boolean?,
        @PageableDefault(size = 10, page = 0, sort = ["createdAt", "id"], direction = Sort.Direction.DESC) pageable: Pageable
    ): ResponseEntity<Any> {
        val paginatedUsers = adminUserService.getAllUsers(pageable, search, role, isVerified)
        
        val baseMeta = MetaResponse(timestamp = Instant.now().toString())
        
        return ResponseEntity.ok(mapOf(
            "data" to paginatedUsers.content,
            "meta" to mapOf(
                "timestamp" to baseMeta.timestamp,
                "version" to baseMeta.version,
                "page" to paginatedUsers.number,
                "size" to paginatedUsers.size,
                "total_elements" to paginatedUsers.totalElements,
                "total_pages" to paginatedUsers.totalPages,
                "last" to paginatedUsers.isLast
            )
        ))
    }

    @Operation(summary = "Update data pengguna", description = "Memperbarui peran (role) pengguna spesifik.")
    @ApiResponses(
        value = [
            ApiResponse(responseCode = "200", description = "Berhasil diperbarui"),
            ApiResponse(responseCode = "404", description = "Pengguna tidak ditemukan", content = [Content(schema = Schema(implementation = ErrorDetail::class))])
        ]
    )
    @PutMapping("/{id}")
    fun updateUser(
        @PathVariable id: UUID,
        @RequestBody request: AdminUserUpdateDto
    ): ResponseEntity<Any> {
        val updatedUser = adminUserService.updateUser(id, request)
        
        val baseMeta = MetaResponse(timestamp = Instant.now().toString())
        
        return ResponseEntity.ok(mapOf(
            "data" to updatedUser,
            "meta" to mapOf(
                "timestamp" to baseMeta.timestamp,
                "version" to baseMeta.version
            )
        ))
    }
}
