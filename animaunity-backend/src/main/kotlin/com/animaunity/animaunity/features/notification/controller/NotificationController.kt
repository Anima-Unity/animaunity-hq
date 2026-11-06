package com.animaunity.animaunity.features.notification.controller

import com.animaunity.animaunity.features.notification.service.NotificationService
import io.swagger.v3.oas.annotations.Operation
import io.swagger.v3.oas.annotations.tags.Tag
import io.swagger.v3.oas.annotations.responses.ApiResponse
import io.swagger.v3.oas.annotations.responses.ApiResponses
import org.springframework.http.HttpStatus
import org.springframework.http.ResponseEntity
import org.springframework.security.core.Authentication
import org.springframework.web.bind.annotation.*
import java.util.UUID

@Tag(name = "Notifications", description = "User notification endpoints")
@RestController
@RequestMapping("/api/v1/notifications")
class NotificationController(
    private val notificationService: NotificationService
) {

    @Operation(summary = "Get my notifications", description = "Retrieve the authenticated user's notifications, newest first")
    @ApiResponses(
        value = [
            ApiResponse(responseCode = "200", description = "Notifications retrieved successfully"),
            ApiResponse(responseCode = "401", description = "Unauthorized - valid JWT token required")
        ]
    )
    @GetMapping
    fun getMyNotifications(authentication: Authentication): ResponseEntity<Any> {
        val userId = UUID.fromString(authentication.principal.toString())
        val notifications = notificationService.getNotificationsForUser(userId)

        return ResponseEntity.ok(mapOf(
            "data" to notifications,
            "meta" to mapOf(
                "timestamp" to notificationService.getCurrentTimestamp(),
                "version" to "1.0"
            )
        ))
    }

    @Operation(summary = "Mark notification as read")
    @PatchMapping("/{id}/read")
    fun markAsRead(authentication: Authentication, @PathVariable id: UUID): ResponseEntity<Any> {
        val userId = UUID.fromString(authentication.principal.toString())

        return try {
            notificationService.markAsRead(id, userId)
            ResponseEntity.ok(mapOf(
                "data" to mapOf("message" to "Notifikasi ditandai sudah dibaca"),
                "meta" to mapOf(
                    "timestamp" to notificationService.getCurrentTimestamp(),
                    "version" to "1.0"
                )
            ))
        } catch (e: NoSuchElementException) {
            ResponseEntity.status(HttpStatus.NOT_FOUND)
                .body(createErrorResponse(
                    "https://animaunity.com/errors/notification-not-found",
                    "Notification Not Found",
                    404,
                    e.message ?: "Notifikasi tidak ditemukan",
                    "/api/v1/notifications/$id/read"
                ))
        } catch (e: IllegalAccessException) {
            ResponseEntity.status(HttpStatus.FORBIDDEN)
                .body(createErrorResponse(
                    "https://animaunity.com/errors/notification-forbidden",
                    "Forbidden",
                    403,
                    e.message ?: "Bukan milik user ini",
                    "/api/v1/notifications/$id/read"
                ))
        }
    }

    @Operation(summary = "Mark all notifications as read")
    @PatchMapping("/read-all")
    fun markAllAsRead(authentication: Authentication): ResponseEntity<Any> {
        val userId = UUID.fromString(authentication.principal.toString())
        notificationService.markAllAsRead(userId)

        return ResponseEntity.ok(mapOf(
            "data" to mapOf("message" to "Semua notifikasi ditandai sudah dibaca"),
            "meta" to mapOf(
                "timestamp" to notificationService.getCurrentTimestamp(),
                "version" to "1.0"
            )
        ))
    }

    // ✅ FITUR BARU: Endpoint untuk menghapus notifikasi
    @Operation(summary = "Delete a notification")
    @DeleteMapping("/{id}")
    fun deleteNotification(authentication: Authentication, @PathVariable id: UUID): ResponseEntity<Any> {
        val userId = UUID.fromString(authentication.principal.toString())

        return try {
            notificationService.deleteNotification(id, userId)
            ResponseEntity.ok(mapOf(
                "data" to mapOf("message" to "Notifikasi berhasil dihapus"),
                "meta" to mapOf(
                    "timestamp" to notificationService.getCurrentTimestamp(),
                    "version" to "1.0"
                )
            ))
        } catch (e: NoSuchElementException) {
            ResponseEntity.status(HttpStatus.NOT_FOUND)
                .body(createErrorResponse(
                    "https://animaunity.com/errors/notification-not-found",
                    "Notification Not Found",
                    404,
                    e.message ?: "Notifikasi tidak ditemukan",
                    "/api/v1/notifications/$id"
                ))
        } catch (e: IllegalAccessException) {
            ResponseEntity.status(HttpStatus.FORBIDDEN)
                .body(createErrorResponse(
                    "https://animaunity.com/errors/notification-forbidden",
                    "Forbidden",
                    403,
                    e.message ?: "Bukan milik user ini",
                    "/api/v1/notifications/$id"
                ))
        }
    }

    private fun createErrorResponse(
        type: String,
        title: String,
        status: Int,
        detail: String,
        instance: String
    ): Map<String, Any> {
        return mapOf(
            "type" to type,
            "title" to title,
            "status" to status,
            "detail" to detail,
            "instance" to instance
        )
    }
}
