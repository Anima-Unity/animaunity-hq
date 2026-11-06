package com.animaunity.animaunity.dto

import io.swagger.v3.oas.annotations.media.Schema

/**
 * ### API Metadata Standard Object (Global Wrapper Envelope)
 *
 * `MetaResponse` digunakan sebagai bagian dari standardisasi amplop respons API global
 * di seluruh ekosistem Anima Unity. Berkas ini memastikan klien (Mobile/Web/Third-Party)
 * mendapatkan informasi mutakhir mengenai status siklus hidup request.
 *
 * **Kepatuhan Integrasi:**
 * * Dipetakan otomatis oleh Redocly ke dalam komponen skema global bersama.
 * * Menggunakan zona waktu terpusat UTC untuk mempermudah sinkronisasi log di sisi klien.
 */
@Schema(
    name = "MetaResponse",
    description = "Objek standardisasi metadata kolektif yang disertakan pada setiap amplop respons API"
)
data class MetaResponse(

    @field:Schema(
        description = "Stempel waktu instan saat respons dibuat oleh server menggunakan format standar ISO-8601 UTC.",
        example = "2026-06-07T00:31:13Z",
        requiredMode = Schema.RequiredMode.REQUIRED
    )
    val timestamp: String,
    
    @field:Schema(
        description = "Versi major API yang aktif berjalan saat ini untuk mendeteksi perubahan besar (Breaking Changes).",
        example = "1.0",
        requiredMode = Schema.RequiredMode.REQUIRED,
        defaultValue = "1.0"
    )
    val version: String = "1.0"
)
