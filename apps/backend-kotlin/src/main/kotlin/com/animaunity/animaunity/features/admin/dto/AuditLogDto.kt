package com.animaunity.animaunity.dto

import io.swagger.v3.oas.annotations.media.Schema
import com.fasterxml.jackson.annotation.JsonProperty

@Schema(description = "Struktur representasi baris log audit keamanan sistem")
data class AuditLogDto(
    @field:Schema(description = "ID unik entitas log", example = "e3b0c442-98fc-11ee-b9d1-0242ac120002")
    val id: String,
    
    @field:Schema(description = "ID User pelaku aksi", example = "a6042457-4183-42e1-950c-d49d97274092")
    @JsonProperty("user_id")
    val userId: String,
    
    @field:Schema(description = "Aksi sensitif yang dilakukan", example = "UPDATE_PASSWORD")
    val action: String,
    
    @field:Schema(description = "Detail atau payload kontekstual riwayat aksi", example = "User changed password via web panel")
    val details: String,
    
    @field:Schema(description = "Alamat IP asal pelaku", example = "182.253.45.11")
    @JsonProperty("ip_address")
    val ipAddress: String,
    
    @field:Schema(description = "Stempel waktu eksekusi (ISO-8601)", example = "2026-05-21T07:11:00Z")
    @JsonProperty("created_at")
    val createdAt: String
)
