package com.animaunity.animaunity.dto

import java.time.LocalDateTime
import java.util.UUID

data class AdminUserResponseDto(
    val id: UUID,
    val name: String,
    val email: String,
    val role: String,
    val isEmailVerified: Boolean,
    val createdAt: LocalDateTime,
    val deletedAt: LocalDateTime? // Penting untuk melihat status soft-delete
)

// DTO generic untuk membungkus data paginasi agar bisa di-reuse di modul admin lainnya
data class PaginatedResponse<T>(
    val content: List<T>,
    val pageNo: Int,
    val pageSize: Int,
    val totalElements: Long,
    val totalPages: Int,
    val last: Boolean
)
