package com.animaunity.animaunity.service

import com.animaunity.animaunity.dto.AdminUserResponseDto
import com.animaunity.animaunity.dto.PaginatedResponse
import com.animaunity.animaunity.repository.UserRepository
import org.springframework.data.domain.Pageable
import org.springframework.stereotype.Service
import org.springframework.transaction.annotation.Transactional

@Service
class AdminUserService(
    private val userRepository: UserRepository
) {

    @Transactional(readOnly = true)
    fun getAllUsers(pageable: Pageable): PaginatedResponse<AdminUserResponseDto> {
        // userRepository.findAll(pageable) secara otomatis melakukan query LIMIT/OFFSET
        val usersPage = userRepository.findAll(pageable)

        val content = usersPage.content.map { user ->
            AdminUserResponseDto(
                id = user.id!!,
                name = user.name,
                email = user.email,
                // Sesuaikan 'role' di bawah ini. Jika di User.kt tipe data role adalah Enum/String, gunakan user.role atau user.role.name
                role = user.role.toString(), 
                // Sesuaikan 'emailVerifiedAt'. Jika null, berarti belum verifikasi.
                isEmailVerified = user.emailVerifiedAt != null, 
                createdAt = user.createdAt,
                deletedAt = user.deletedAt
            )
        }

        return PaginatedResponse(
            content = content,
            pageNo = usersPage.number,
            pageSize = usersPage.size,
            totalElements = usersPage.totalElements,
            totalPages = usersPage.totalPages,
            last = usersPage.isLast
        )
    }
}
