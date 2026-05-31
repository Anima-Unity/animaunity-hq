package com.animaunity.animaunity.controller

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
import org.springframework.web.bind.annotation.GetMapping
import org.springframework.web.bind.annotation.RequestMapping
import org.springframework.web.bind.annotation.RestController
import java.time.Instant
import org.springframework.web.bind.annotation.PutMapping
import org.springframework.web.bind.annotation.PathVariable
import org.springframework.web.bind.annotation.RequestBody


@Tag(name = "👥 Enterprise User Management", description = "Back-office user management and administrative endpoints")
@RestController
@RequestMapping("/api/v1/admin/users")
@SecurityRequirement(name = "bearerAuth")
class AdminUserController(
    private val adminUserService: AdminUserService
) {

    @Operation(
        summary = "Ambil daftar pengguna berseri (Paged)",
        description = "Mendapatkan daftar seluruh pengguna terdaftar dengan kapabilitas paginasi. Membutuhkan role Admin perusahaan."
    )
    @ApiResponses(
        value = [
            ApiResponse(
                responseCode = "200", 
                description = "Daftar pengguna berhasil ditarik"
            ),
            ApiResponse(
                responseCode = "401", 
                description = "Kredensial JWT salah atau kedaluwarsa", 
                content = [Content(mediaType = "application/json", schema = Schema(implementation = ErrorDetail::class))]
            ),
            ApiResponse(
                responseCode = "403", 
                description = "Akses ditolak, butuh hak khusus admin", 
                content = [Content(mediaType = "application/json", schema = Schema(implementation = ErrorDetail::class))]
            )
        ]
    )
    @GetMapping
    fun getAllUsers(
        @PageableDefault(size = 10, page = 0, sort = ["createdAt"], direction = Sort.Direction.DESC) pageable: Pageable
    ): ResponseEntity<Any> {
        val paginatedUsers = adminUserService.getAllUsers(pageable)
        
        // Instansiasi MetaResponse untuk mendapatkan format timestamp dan version standar
        val baseMeta = MetaResponse(
            timestamp = Instant.now().toString()
        )
        
        // Membungkus respons sesuai standar AuditController, digabung dengan baseMeta
        return ResponseEntity.ok(mapOf(
            "data" to paginatedUsers.content,
            "meta" to mapOf(
                "timestamp" to baseMeta.timestamp,
                "version" to baseMeta.version,
                "page" to paginatedUsers.pageNo,
                "size" to paginatedUsers.pageSize,
                "total_elements" to paginatedUsers.totalElements,
                "total_pages" to paginatedUsers.totalPages,
                "last" to paginatedUsers.last
            )
        ))
    }
    
        @Operation(
        summary = "Update data pengguna",
        description = "Memperbarui peran (role) atau status pengguna spesifik. Membutuhkan role Admin perusahaan."
    )
    @ApiResponses(
        value = [
            ApiResponse(responseCode = "200", description = "Data pengguna berhasil diperbarui"),
            ApiResponse(responseCode = "404", description = "Pengguna tidak ditemukan", content = [Content(schema = Schema(implementation = ErrorDetail::class))])
        ]
    )
    @PutMapping("/{id}")
    fun updateUser(
        @PathVariable id: java.util.UUID,
        @RequestBody request: com.animaunity.animaunity.dto.AdminUserUpdateDto
    ): ResponseEntity<Any> {
        val updatedUser = adminUserService.updateUser(id, request)
        
        val baseMeta = MetaResponse(
            timestamp = Instant.now().toString()
        )
        
        return ResponseEntity.ok(mapOf(
            "data" to updatedUser,
            "meta" to mapOf(
                "timestamp" to baseMeta.timestamp,
                "version" to baseMeta.version
            )
        ))
    }
    
}
