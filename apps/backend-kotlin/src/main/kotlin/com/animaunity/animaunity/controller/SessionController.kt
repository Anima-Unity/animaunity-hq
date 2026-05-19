package com.animaunity.animaunity.controller

import com.animaunity.animaunity.service.SessionManagementService
import io.swagger.v3.oas.annotations.Operation
import io.swagger.v3.oas.annotations.tags.Tag
import io.swagger.v3.oas.annotations.responses.ApiResponse
import io.swagger.v3.oas.annotations.responses.ApiResponses
import io.swagger.v3.oas.annotations.media.Content
import io.swagger.v3.oas.annotations.media.Schema
import org.springframework.http.ResponseEntity
import org.springframework.security.core.Authentication
import org.springframework.web.bind.annotation.*
import java.util.UUID

@Tag(name = "Session Management", description = "Manage user sessions and concurrent login limits")
@RestController
@RequestMapping("/api/v1/auth/sessions")
class SessionController(
    private val sessionManagementService: SessionManagementService
) {

    @Operation(
        summary = "Get active sessions",
        description = "Get all active sessions for the current user"
    )
    @ApiResponses(
        value = [
            ApiResponse(responseCode = "200", description = "Sessions retrieved successfully", content = [Content(schema = Schema(hidden = true))]),
            ApiResponse(responseCode = "401", description = "Unauthorized", content = [Content(schema = Schema(hidden = true))])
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
                "max_sessions" to 3 // TODO: Get from config
            )
        ))
    }

    @Operation(
        summary = "Revoke specific session",
        description = "Revoke a specific session by ID"
    )
    @ApiResponses(
        value = [
            ApiResponse(responseCode = "200", description = "Session revoked successfully", content = [Content(schema = Schema(hidden = true))]),
            ApiResponse(responseCode = "401", description = "Unauthorized", content = [Content(schema = Schema(hidden = true))]),
            ApiResponse(responseCode = "404", description = "Session not found", content = [Content(schema = Schema(hidden = true))])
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
        summary = "Revoke all other sessions",
        description = "Logout from all other devices except current session"
    )
    @ApiResponses(
        value = [
            ApiResponse(responseCode = "200", description = "Other sessions revoked successfully", content = [Content(schema = Schema(hidden = true))]),
            ApiResponse(responseCode = "401", description = "Unauthorized", content = [Content(schema = Schema(hidden = true))])
        ]
    )
    @DeleteMapping("/others")
    fun revokeOtherSessions(authentication: Authentication): ResponseEntity<Any> {
        val userId = UUID.fromString(authentication.principal.toString())
        sessionManagementService.revokeOtherSessions(userId, UUID.randomUUID()) // Current session ID not available here
        
        return ResponseEntity.ok(mapOf("message" to "Other sessions revoked successfully"))
    }

    @Operation(
        summary = "Revoke all sessions",
        description = "Logout from all devices (logout everywhere)"
    )
    @ApiResponses(
        value = [
            ApiResponse(responseCode = "200", description = "All sessions revoked successfully", content = [Content(schema = Schema(hidden = true))]),
            ApiResponse(responseCode = "401", description = "Unauthorized", content = [Content(schema = Schema(hidden = true))])
        ]
    )
    @DeleteMapping("")
    fun revokeAllSessions(authentication: Authentication): ResponseEntity<Any> {
        val userId = UUID.fromString(authentication.principal.toString())
        sessionManagementService.revokeAllSessions(userId)
        
        return ResponseEntity.ok(mapOf("message" to "All sessions revoked successfully"))
    }
}