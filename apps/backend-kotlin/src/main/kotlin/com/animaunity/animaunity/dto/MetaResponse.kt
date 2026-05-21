package com.animaunity.animaunity.dto

import io.swagger.v3.oas.annotations.media.Schema

@Schema(description = "Struktur standardisasi metadata respons API")
data class MetaResponse(
    @field:Schema(description = "Stempel waktu respons dikirim (ISO-8601)", example = "2026-05-21T15:14:48Z")
    val timestamp: String,
    
    @field:Schema(description = "Versi major API yang aktif", example = "1.0")
    val version: String = "1.0"
)
