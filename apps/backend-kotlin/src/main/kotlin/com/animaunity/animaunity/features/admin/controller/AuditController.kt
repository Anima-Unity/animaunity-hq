package com.animaunity.animaunity.controller

import com.animaunity.animaunity.dto.AuditLogDto
import com.animaunity.animaunity.dto.ErrorDetail
import com.animaunity.animaunity.model.AuditLog
import com.animaunity.animaunity.service.AuditService
import io.swagger.v3.oas.annotations.Operation
import io.swagger.v3.oas.annotations.tags.Tag
import io.swagger.v3.oas.annotations.responses.ApiResponse
import io.swagger.v3.oas.annotations.responses.ApiResponses
import io.swagger.v3.oas.annotations.security.SecurityRequirement
import io.swagger.v3.oas.annotations.media.Content
import io.swagger.v3.oas.annotations.media.Schema
import org.springframework.data.domain.Page
import org.springframework.data.domain.PageRequest
import org.springframework.data.domain.Sort
import org.springframework.http.ResponseEntity
import org.springframework.security.core.Authentication
import org.springframework.web.bind.annotation.*
import java.util.UUID

@Tag(name = "📋 Enterprise Audit Logs", description = "Audit logging and event tracking endpoints")
@RestController
@RequestMapping("/api/v1/admin/audit")
@SecurityRequirement(name = "bearerAuth")
class AuditController(
    private val auditService: AuditService
) {

    @Operation(
        summary = "Ambil jejak audit berseri (Paged)",
        description = "Mendapatkan log pelacakan peristiwa sensitif dengan kriteria filter opsional. Membutuhkan role Admin perusahaan."
    )
    @ApiResponses(
        value = [
            ApiResponse(responseCode = "200", description = "Jejak audit berhasil ditarik", content = [Content(mediaType = "application/json", schema = Schema(implementation = AuditLogDto::class))]),
            ApiResponse(responseCode = "401", description = "Kredensial JWT salah", content = [Content(mediaType = "application/json", schema = Schema(implementation = ErrorDetail::class))]),
            ApiResponse(responseCode = "403", description = "Akses ditolak, butuh hak khusus admin", content = [Content(mediaType = "application/json", schema = Schema(implementation = ErrorDetail::class))])
        ]
    )
    @GetMapping("")
    fun getAuditLogs(
        @RequestParam(defaultValue = "0") page: Int,
        @RequestParam(defaultValue = "20") size: Int,
        @RequestParam(required = false) action: String?,
        @RequestParam(required = false) userId: String?,
        authentication: Authentication
    ): ResponseEntity<Any> {
        val pageable = PageRequest.of(page, size, Sort.by(Sort.Direction.DESC, "createdAt"))
        
        val auditLogs: Page<AuditLog> = when {
            !userId.isNullOrBlank() -> auditService.getLogsForUser(UUID.fromString(userId), pageable)
            !action.isNullOrBlank() -> auditService.getLogsByAction(action, pageable)
            else -> auditService.getAllLogs(pageable)
        }

        val response = auditLogs.map { log ->
            mapOf(
                "id" to log.id,
                "user_id" to log.userId,
                "action" to log.action,
                "entity_type" to log.entityType,
                "entity_id" to log.entityId,
                "details" to log.details,
                "ip_address" to log.ipAddress,
                "created_at" to log.createdAt.toString()
            )
        }

        return ResponseEntity.ok(mapOf(
            "data" to response.content,
            "meta" to mapOf(
                "page" to page,
                "size" to size,
                "total_elements" to auditLogs.totalElements,
                "total_pages" to auditLogs.totalPages
            )
        ))
    }
}
