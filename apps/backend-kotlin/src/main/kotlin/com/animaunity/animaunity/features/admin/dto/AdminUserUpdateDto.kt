package com.animaunity.animaunity.dto

import io.swagger.v3.oas.annotations.media.Schema
import jakarta.validation.constraints.NotNull
import jakarta.validation.constraints.Pattern

@Schema(description = "Payload untuk update data pengguna oleh Admin")
data class AdminUserUpdateDto(
    @field:Schema(
        description = "Role baru untuk pengguna (opsional)", 
        example = "ADMIN",
        allowableValues = ["user", "ADMIN"]
    )
    @field:Pattern(regexp = "^(user|ADMIN)$", message = "Role hanya boleh bernilai 'user' atau 'ADMIN'")
    val role: String? = null,

    @field:Schema(
        description = "Versi data saat ini untuk mencegah conflict/timpa data (Wajib)", 
        example = "1"
    )
    @field:NotNull(message = "Versi data wajib disertakan")
    val version: Long
)
