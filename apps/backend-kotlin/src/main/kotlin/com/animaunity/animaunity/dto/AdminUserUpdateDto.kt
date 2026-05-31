package com.animaunity.animaunity.dto

import io.swagger.v3.oas.annotations.media.Schema
import jakarta.validation.constraints.Pattern

@Schema(description = "Payload untuk update data pengguna oleh Admin")
data class AdminUserUpdateDto(
    @field:Schema(
        description = "Role baru untuk pengguna (opsional)", 
        example = "ADMIN",
        allowableValues = ["user", "ADMIN"]
    )
    @field:Pattern(regexp = "^(user|ADMIN)$", message = "Role hanya boleh bernilai 'user' atau 'ADMIN'")
    val role: String? = null
    
    // Kedepannya Anda bisa menambahkan field lain di sini, 
    // misalnya `isLocked` untuk fitur suspend/banned user.
)
