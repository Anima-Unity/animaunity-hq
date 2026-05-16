package com.animaunity.animaunity.controller

import io.swagger.v3.oas.annotations.Operation
import io.swagger.v3.oas.annotations.responses.ApiResponse
import io.swagger.v3.oas.annotations.responses.ApiResponses
import io.swagger.v3.oas.annotations.tags.Tag
import io.swagger.v3.oas.annotations.media.Content
import io.swagger.v3.oas.annotations.media.Schema
import org.springframework.http.ResponseEntity
import org.springframework.web.bind.annotation.GetMapping
import org.springframework.web.bind.annotation.RestController
import java.time.Instant
import javax.sql.DataSource

@Tag(name = "System", description = "Health check dan status service")
@RestController
class HealthController(
    private val dataSource: DataSource
) {

    @Operation(
        summary = "Health check",
        description = "Mengecek status service dan koneksi database. Digunakan oleh load balancer dan monitoring."
    )
    @ApiResponses(
        ApiResponse(responseCode = "200", description = "Service berjalan normal, database terhubung",
            content = [Content(mediaType = "application/json", schema = Schema(implementation = Map::class))]),
        ApiResponse(responseCode = "503", description = "Service degraded, database tidak dapat dihubungi",
            content = [Content(mediaType = "application/json", schema = Schema(implementation = Map::class))])
    )
    @GetMapping("/health")
    fun health(): ResponseEntity<Map<String, Any>> {
        return try {
            dataSource.connection.use { conn ->
                val isDbConnected = !conn.isClosed
                val response = mapOf(
                    "status" to if (isDbConnected) "ok" else "degraded",
                    "database" to if (isDbConnected) "connected" else "disconnected",
                    "timestamp" to Instant.now().toString()
                )
                ResponseEntity.ok(response)
            }
        } catch (e: Exception) {
            val response = mapOf(
                "status" to "degraded",
                "database" to "disconnected",
                "timestamp" to Instant.now().toString(),
                "error" to (e.message ?: "Unknown error")
            )
            ResponseEntity.status(503).body(response)
        }
    }
}