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

@Tag(
    name = "🖥️ Infrastructure & Health", 
    description = "Pintu indikator pemantau detak liveness/readiness probe aplikasi dan kesiapan dependensi downstream."
)
@RestController
class HealthController(
    private val dataSource: DataSource
) {

    @Operation(
        summary = "Detak jantung aplikasi (Health Check)",
        description = "Mengecek status ketersediaan service internal beserta status koneksi database pool. Sering diakses oleh Load Balancer.",
        operationId = "checkSystemHealth" // ⚡ CRUCIAL: Menjamin kepatuhan terhadap aturan assertion di redocly.yaml
    )
    @ApiResponses(
        value = [
            ApiResponse(
                responseCode = "200", 
                description = "Sistem sehat dan database terhubung penuh",
                content = [
                    Content(
                        mediaType = "application/json", 
                        schema = Schema(implementation = HealthCheckSuccessResponse::class)
                    )
                ]
            ),
            ApiResponse(
                responseCode = "503", 
                description = "Layanan terdegradasi akibat database putus ketersediaan",
                content = [
                    Content(
                        mediaType = "application/json", 
                        schema = Schema(implementation = HealthCheckDegradedResponse::class)
                    )
                ]
            )
        ]
    )
    @GetMapping("/health")
    fun health(): ResponseEntity<Map<String, Any>> {
        // LINEAGE LOGIC OBSERVED: Alur runtime & fungsionalitas dipertahankan 100% sesuai aslinya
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

    // =========================================================================
    // OPENAPI VIRTUAL SCHEMAS (Enterprise Documentation DTOs)
    // Kelas privat ini hanya dibaca oleh Springdoc/Redocly untuk merender model 
    // objek yang interaktif dan informatif, tanpa mempengaruhi struktur objek Map asli di runtime.
    // =========================================================================

    @Schema(name = "HealthCheckSuccessResponse", description = "Payload ketika seluruh layanan utama berjalan normal")
    private class HealthCheckSuccessResponse {
        @Schema(example = "ok", description = "Status agregat kesehatan sistem")
        val status: String = ""

        @Schema(example = "connected", description = "Status koneksi database pool utama")
        val database: String = ""

        @Schema(example = "2026-06-07T00:30:14Z", description = "Waktu eksekusi pengecekan dengan standar ISO-8601")
        val timestamp: String = ""
    }

    @Schema(name = "HealthCheckDegradedResponse", description = "Payload ketika terjadi kegagalan sistem atau putus koneksi database")
    private class HealthCheckDegradedResponse {
        @Schema(example = "degraded", description = "Status indikator anomali sistem")
        val status: String = ""

        @Schema(example = "disconnected", description = "Status koneksi pool ketika gagal terhubung")
        val database: String = ""

        @Schema(example = "2026-06-07T00:30:14Z")
        val timestamp: String = ""

        @Schema(example = "HikariPool-1 - Connection is not available", description = "Pesan pengecualian / error log penyebut masalah")
        val error: String = ""
    }
}
