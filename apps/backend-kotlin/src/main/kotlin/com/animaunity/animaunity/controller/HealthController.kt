package com.animaunity.animaunity.controller

import org.springframework.http.ResponseEntity
import org.springframework.web.bind.annotation.GetMapping
import org.springframework.web.bind.annotation.RestController
import java.time.Instant
import javax.sql.DataSource

@RestController
class HealthController(
    private val dataSource: DataSource
) {

    @GetMapping("/health")
    fun health(): ResponseEntity<Map<String, Any>> {
        return try {
            // Test database connection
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