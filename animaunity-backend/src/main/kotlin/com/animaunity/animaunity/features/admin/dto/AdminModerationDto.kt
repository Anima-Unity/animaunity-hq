package com.animaunity.animaunity.features.admin.dto

import io.swagger.v3.oas.annotations.media.Schema
import jakarta.validation.constraints.NotBlank

@Schema(description = "Payload keputusan moderasi berkas pendaftaran mitra shelter oleh administrator")
data class ShelterVerificationDto(
    @field:Schema(description = "Keputusan verifikasi berkas (true untuk menyetujui, false untuk menolak)", example = "true", requiredMode = Schema.RequiredMode.REQUIRED)
    val approve: Boolean
)

@Schema(description = "Payload keputusan peninjauan dokumen lamaran adopsi oleh administrator/pihak berwenang")
data class AdoptionApprovalDto(
    @field:NotBlank(message = "Status keputusan wajib ditentukan (APPROVED atau REJECTED)")
    @field:Schema(description = "Status mutasi dokumen adopsi", example = "APPROVED", requiredMode = Schema.RequiredMode.REQUIRED)
    val status: String,

    @field:Schema(description = "Catatan transkrip evaluasi kelayakan dari admin", example = "Persyaratan lengkap, kondisi rumah pemohon dinilai sangat layak.", nullable = true)
    val notes: String? = null
)
