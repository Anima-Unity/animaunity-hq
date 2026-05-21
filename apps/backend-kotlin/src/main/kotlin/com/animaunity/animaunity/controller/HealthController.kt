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

@Tag(name = "🖥️ Infrastructure & Health", description = "Pintu indikator pemantau detak liveness/readiness probe aplikasi")
@RestController
class HealthController(
    private val dataSource: DataSource
) {

    @Operation(
        summary = "Detak jantung aplikasi (Health Check)",
        description = "Mengecek status ketersediaan service internal beserta status koneksi database pool. Sering diakses oleh Load Balancer."
    )
    @ApiResponses(
        ApiResponse(responseCode = "200", description = "Sistem sehat dan database terhubung penuh"),
        ApiResponse(responseCode = "503", description = "Layanan terdegradasi akibat database putus ketersediaan",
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
