package com.animaunity.animaunity.features.supplychain.dto

import io.swagger.v3.oas.annotations.media.Schema
import jakarta.validation.constraints.NotBlank
import java.util.UUID

@Schema(description = "Payload permintaan adopsi hewan oleh calon adopter")
data class AdoptionRequestDto(
    @field:NotBlank(message = "Catatan motivasi adopsi wajib diisi")
    @field:Schema(description = "Alasan atau kelayakan kondisi rumah untuk mengadopsi hewan terkait", example = "Saya memiliki halaman belakang yang luas dan siap merawat Bruno dengan penuh kasih sayang.", requiredMode = Schema.RequiredMode.REQUIRED)
    val notes: String
)

@Schema(description = "Representasi detail berkas dokumen pengajuan adopsi")
data class AdoptionResponseDto(
    @field:Schema(description = "ID Unik Berkas Pengajuan Adopsi (UUID)", example = "e5566778-4183-42e1-950c-d49d97274092")
    val id: UUID,

    @field:Schema(description = "ID Hewan yang diajukan (UUID)", example = "c7890123-4183-42e1-950c-d49d97274092")
    val petId: UUID,

    @field:Schema(description = "Nama hewan peliharaan", example = "Bruno")
    val petName: String,

    @field:Schema(description = "ID Calon Adopter (UUID)", example = "a6042457-4183-42e1-950c-d49d97274092")
    val adopterId: UUID,

    @field:Schema(description = "Nama lengkap calon adopter", example = "Akhmad Fauzi")
    val adopterName: String,

    @field:Schema(description = "Status persetujuan dokumen (PENDING, APPROVED, REJECTED)", example = "PENDING")
    val status: String,

    @field:Schema(description = "Catatan tambahan pengaju", example = "Memiliki halaman belakang luas.")
    val notes: String?,

    @field:Schema(description = "Stempel waktu berkas dibuat (ISO-8601)", example = "2026-06-05T23:45:00Z")
    val createdAt: String
)
